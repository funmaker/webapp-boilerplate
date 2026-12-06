import { useCallback, useRef } from "react";

export type DebounceOptions = number | {
  delay: number;
  leading?: boolean;
  trailing?: boolean;
  throttle?: boolean;
};

interface DebounceContext<Args extends any[], Ret> {
  lastRet?: Awaited<Ret>;
  nextFunc: (...args: Args) => Ret;
  nextArgs: Args | null;
  nextPromise: Promise<Awaited<Ret>> | null;
  delayPromise: ImperativePromise<void> | null;
  delayTimer: ReturnType<typeof setTimeout> | null;
  executing: boolean;
}

export default function useDebounce<Args extends any[], Ret>(func: (...args: Args) => Ret, deps: any[], options: DebounceOptions) {
  "use no memo";
  
  const { delay, leading = true, trailing = true, throttle = false } = typeof options === "number" ? { delay: options } : options;
  if(!leading && !trailing) throw new Error("useDebounce requires leading or trailing to be enabled.");
  
  const context = useRef<DebounceContext<Args, Ret>>({
    nextFunc: func,
    nextArgs: null,
    nextPromise: null,
    delayPromise: null,
    delayTimer: null,
    executing: false,
  });
  
  return useCallback((...args: Args) => {
    const ctx = context.current;
    ctx.nextFunc = func;
    ctx.nextArgs = args;
    
    const resetDelay = () => {
      if(!ctx.delayTimer || !ctx.delayPromise) ctx.delayPromise = new ImperativePromise();
      else clearTimeout(ctx.delayTimer);
      
      ctx.delayTimer = setTimeout(() => {
        const promise = ctx.delayPromise;
        ctx.delayPromise = null;
        ctx.delayTimer = null;
        promise?.resolve();
      }, delay);
    };
    
    // Non-leading mode starts with a timer
    // Bumping delay timer in debouncing/non-throttle mode
    if((ctx.delayTimer === null && !leading)
    || (ctx.delayTimer !== null && !throttle)) {
      resetDelay();
    }
    
    if(!ctx.nextPromise || (ctx.executing && trailing)) {
      const prevPromise = ctx.nextPromise;
      ctx.executing = false;
      
      ctx.nextPromise = (async (): Promise<Awaited<Ret>> => {
        const willCall = trailing || (!prevPromise && !ctx.delayPromise);
        
        await prevPromise?.catch(() => {});
        await ctx.delayPromise;
        
        ctx.executing = true;
        try {
          if(willCall) ctx.lastRet = await ctx.nextFunc(...ctx.nextArgs as Args);
        } finally {
          if(ctx.executing) {
            ctx.executing = false;
            ctx.nextPromise = null;
          }
          if(willCall) resetDelay();
        }
        
        // With trailing: false, a dropped call gets the last returned value
        return ctx.lastRet as Awaited<Ret>;
      })();
    }
    
    return ctx.nextPromise;
    // eslint-disable-next-line react-hooks/exhaustive-deps,react-hooks/use-memo
  }, [...deps, delay, leading, trailing, throttle]);
}

type Resolve<T> = (value: (T | PromiseLike<T>)) => void;
type Reject = (reason?: any) => void;
class ImperativePromise<T> extends Promise<T> {
  resolve!: Resolve<T>;
  reject!: Reject;
  
  constructor(callback?: (res: Resolve<T>, rej: Reject) => void) {
    let resolve: Resolve<T>;
    let reject: Reject;
    
    super((res, rej) => {
      [resolve, reject] = [res, rej];
      return callback?.(res, rej);
    });
    
    this.resolve = resolve!;
    this.reject = reject!;
  }
}
