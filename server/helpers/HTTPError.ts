import { ErrorCode, errorCodeMessages } from "../../types/api/errors";

export default class HTTPError<T extends ErrorCode = ErrorCode> extends Error {
  public headers: Dict<string | number> = {};
  
  constructor(public status: number, public code: T, ...params: Parameters<typeof errorCodeMessages[T]>) {
    const message = (errorCodeMessages[code] as any)(...params);
    super(message);
    Error.captureStackTrace(this, HTTPError);
  }
  
  header(header: string, value: string | number) {
    this.headers[header] = value;
    return this;
  }
}
