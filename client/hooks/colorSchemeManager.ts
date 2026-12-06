import type { StorageManager } from '@mui/material/styles';
import { COLOR_SCHEME_KEY } from "../../types/api/commons";
import { parseColorScheme } from "../theme";
import { getCookie, setCookie } from "../helpers/cookies";

interface StorageManagerParams {
  key: string;
}

export default function colorSchemeManager({ key }: StorageManagerParams): ReturnType<StorageManager> {
  return {
    get: defaultValue => {
      if(typeof window === 'undefined') return defaultValue;
      
      const value = getCookie(key);
      if(value === null) return defaultValue;
      else if(key === COLOR_SCHEME_KEY) return parseColorScheme(value);
      else return value;
    },
    set: value => {
      if(typeof window === 'undefined') return;
      setCookie(key, value);
      try {
        window.localStorage.setItem(key, value);
      } catch(e) {
        void e;
      }
    },
    subscribe: handler => {
      if(typeof window === 'undefined') return () => {};
      
      const listener = (event: StorageEvent) => {
        if(event.key === key) {
          handler(event.newValue);
        }
      };
      
      window.addEventListener('storage', listener);
      return () => window.removeEventListener('storage', listener);
    },
  };
}
