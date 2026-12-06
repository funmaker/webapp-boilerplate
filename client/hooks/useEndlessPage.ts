import React, { Dispatch, useCallback, useEffect, useReducer, useRef } from "react";
import { Canceler } from "axios";
import { ClientError } from "../helpers/clientError";
import requestJSON from "../helpers/requestJSON";
import useDebounce from "./useDebounce";

interface EndlessPageBaseOptions<Req, I> {
  pathname: string;
  search?: Omit<Req, 'page'>;
  initialPage?: I[];
  context?: React.RefObject<HTMLElement | null>;
  fetchOverride?: boolean;
  resetDebounce?: number;
}

export type EndlessPageOptions<Res, Req, I> = EndlessPageBaseOptions<Req, I> & (
  [Res] extends [I[]]
    ? { responseMap?: (response: Res) => I[] }
    : { responseMap: (response: Res) => I[] }
);

interface EndlessPageState<I> {
  items: I[];
  page: number;
  end: boolean;
  fetching: boolean;
}

type EndlessPageAction<I> = { kind: "fetchStart" | "fetchFail" | "fetchEnd" | "reset" }
  | { kind: "fetchSuccess"; items: I[] }
  | { kind: "setItems"; items: I[] };

function endlessPageReducer<I>(state: EndlessPageState<I>, action: EndlessPageAction<I>): EndlessPageState<I> {
  switch(action.kind) {
    case "fetchStart":
      return {
        ...state,
        fetching: true,
      };
    
    case "fetchSuccess":
      return {
        ...state,
        items: [...state.items, ...action.items],
        page: state.page + 1,
        fetching: false,
      };
    
    case "setItems":
      return {
        ...state,
        items: action.items,
      };
    
    case "fetchEnd":
    case "fetchFail":
      return {
        ...state,
        fetching: false,
        end: true,
      };
    
    case "reset":
      return {
        ...state,
        items: [],
        page: 0,
        end: false,
        fetching: false,
      };
    
    default:
      return state;
  }
}

export interface Pageable {
  page?: number;
}

export default function useEndlessPage<Res, Req extends Pageable, I>(options: EndlessPageOptions<Res, Req, I>, deps: any[]) {
  const cancelRef = useRef<Canceler | null>(null);
  const fetchingRef = useRef(false);
  const optionsRef = useRef(options);
  const mountedRef = useRef(false);
  const context = options.context;
  
  useEffect(() => { optionsRef.current = options; }, [options]);
  
  const [state, dispatch] = useReducer(endlessPageReducer, {
    items: options.initialPage || [],
    page: options.initialPage ? 1 : 0,
    end: !!options.initialPage && options.initialPage.length === 0,
    fetching: false,
  }) as [EndlessPageState<I>, Dispatch<EndlessPageAction<I>>];
  const stateRef = useRef(state);
  stateRef.current = state;
  
  const requestNext = useCallback(async () => {
    if(fetchingRef.current || stateRef.current.end || stateRef.current.fetching) return;
    
    fetchingRef.current = true;
    dispatch({ kind: "fetchStart" });
    
    try {
      const response = await requestJSON<Res, Req>({
        url: optionsRef.current.pathname,
        search: { // eslint-disable-line @typescript-eslint/consistent-type-assertions
          ...optionsRef.current.search,
          page: stateRef.current.page,
        } as Req,
        cancelCb: cancel => cancelRef.current = cancel,
      });
      
      const { responseMap } = optionsRef.current;
      const items = responseMap ? responseMap(response) : response as I[];
      
      if(items.length > 0) {
        dispatch({ kind: "fetchSuccess", items });
      } else {
        dispatch({ kind: "fetchEnd" });
      }
    } catch(e) {
      if(!(e instanceof ClientError && e.isCancel)) {
        dispatch({ kind: "fetchFail" });
      } else {
        dispatch({ kind: "reset" });
      }
    } finally {
      cancelRef.current = null;
      fetchingRef.current = false;
    }
  }, [optionsRef]);
  
  const reset = useDebounce(() => {
    if(cancelRef.current) {
      cancelRef.current(); // The cancelled request dispatches the reset
    } else {
      stateRef.current = { ...stateRef.current, page: 0 }; // A request can start before the next render
      dispatch({ kind: "reset" });
    }
  }, [], options.resetDebounce || 0);
  
  const setItems = useCallback((items: I[]) => dispatch({ kind: "setItems", items }), []);
  
  const checkScroll = useCallback((ev?: Event) => {
    if(ev && ev.type === "scroll") {
      if(ev.target !== document && ev.target !== optionsRef.current.context?.current) return;
    }
    
    if(optionsRef.current.fetchOverride !== undefined) {
      if(optionsRef.current.fetchOverride) void requestNext();
      
      return;
    }
    
    let bottomPosition: number;
    let scrollHeight: number;
    let innerHeight: number;
    
    if(context?.current) {
      bottomPosition = context.current.scrollTop + context.current.offsetHeight;
      scrollHeight = context.current.scrollHeight;
      innerHeight = context.current.clientHeight;
    } else {
      const body = document.body;
      const html = document.documentElement;
      bottomPosition = window.scrollY + window.innerHeight;
      scrollHeight = Math.max(body.scrollHeight, body.offsetHeight, html.clientHeight, html.scrollHeight, html.offsetHeight);
      innerHeight = window.innerHeight;
    }
    
    if(scrollHeight - bottomPosition <= innerHeight * 0.5) void requestNext();
  }, [context, optionsRef, requestNext]);
  
  useEffect(() => {
    if(mountedRef.current) void reset();
  }, [...deps, reset]); // eslint-disable-line react-hooks/exhaustive-deps
  
  useEffect(() => checkScroll(), [checkScroll, state.items, options.fetchOverride]); // remember to trigger checkScroll also whenever new page is fetched(state.items changed) or fetchOverride changed
  
  useEffect(() => {
    document.addEventListener("scroll", checkScroll, true);
    window.addEventListener("resize", checkScroll);
    
    return () => {
      document.removeEventListener("scroll", checkScroll, true);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);
  
  useEffect(() => {
    mountedRef.current = true;
    return () => void (mountedRef.current = false);
  }, []);
  
  return { ...state, requestNext, reset, setItems };
}
