import { ErrorCode } from "./errors";
import { User } from "./users";

export interface ErrorResponse {
  status: number;
  code: ErrorCode;
  message: string;
  stack?: string;
}

export interface Config {
  csrf: string;
}

export const COLOR_SCHEME_KEY = "mui-mode";

export interface InitialData {
  _config: Config;
  _localUser: User | null;
  _error?: ErrorResponse;
  _colorScheme: "light" | "dark";
  [key: string]: any;
}
