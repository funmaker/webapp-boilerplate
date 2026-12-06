
export enum ErrorCode {
  INVALID = 0,
  
  VALIDATION_ERROR = 1000,
  OPERATION_COOLDOWN = 1001,
  NOT_FOUND = 1002,
  IN_USE = 1003,
  ROUTE_NOT_FOUND = 1004,
  NOT_ACCEPTABLE = 1005,
  UNAUTHORIZED = 1006,
  INSUFFICIENT_PERMISSIONS = 1007,
  INVALID_TOKEN = 1008,
  INVALID_EMAIL_PASSWORD = 1009,
  EMAIL_NOT_CONFIRMED = 1010,
  
  INTERNAL_SERVER_ERROR = 9001,
}

export const errorCodeMessages = {
  [ErrorCode.INVALID]: () => "Invalid Error",
  [ErrorCode.VALIDATION_ERROR]: (content: string) => content,
  [ErrorCode.OPERATION_COOLDOWN]: (millis: number) => `Please wait ${millis / 1000} seconds before triggering this action again.`,
  [ErrorCode.NOT_FOUND]: (subject: string) => `${subject} not found.`,
  [ErrorCode.IN_USE]: (subject: string) => `${subject} is already in use.`,
  [ErrorCode.ROUTE_NOT_FOUND]: () => `Route not found.`,
  [ErrorCode.NOT_ACCEPTABLE]: () => `Client does not accept html or json response content type.`,
  [ErrorCode.UNAUTHORIZED]: () => `Unable to authorize request. Log in or provide an API key.`,
  [ErrorCode.INSUFFICIENT_PERMISSIONS]: (action: string) => `Insufficient permissions to ${action}.`,
  [ErrorCode.INVALID_TOKEN]: (kind?: string) => `Invalid ${kind} token.`,
  [ErrorCode.INVALID_EMAIL_PASSWORD]: () => "Invalid email or password.",
  [ErrorCode.EMAIL_NOT_CONFIRMED]: () => "Email needs to be confirmed first.",
  [ErrorCode.INTERNAL_SERVER_ERROR]: (content?: string) => content || "There was an unexpected error.",
};
