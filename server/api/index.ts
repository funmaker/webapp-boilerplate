import http from "http";
import express from "express";
import { MulterError } from "multer";
import expressCore from "express-serve-static-core";
import HTTPError from "../helpers/HTTPError";
import { ErrorResponse } from "../../types/api/commons";
import { ErrorCode } from "../../types/api/errors";

export const router = express.Router();

router.use((req, res, next) => {
  res.setHeader('Cache-Control', 'max-age=0, no-store');
  
  next();
});


// API Routes go here


router.use((req, res, next) => {
  next(new HTTPError(404, ErrorCode.ROUTE_NOT_FOUND));
});

router.use((err: Partial<HTTPError> | MulterError, req: expressCore.RequestEx<any, any, any>, res: expressCore.ResponseEx<ErrorResponse>, _next: expressCore.NextFunction) => {
  if(err instanceof MulterError) {
    err = new HTTPError(err.code === "LIMIT_FILE_SIZE" ? 413 : 400, ErrorCode.VALIDATION_ERROR, err.message);
  }
  
  if(err.code !== ErrorCode.ROUTE_NOT_FOUND) console.error(err);
  
  const knownError = err instanceof HTTPError;
  const headers = knownError && err.headers || {};
  const status = knownError && err.status || 500;
  const result: ErrorResponse = {
    status,
    code: knownError && err.code || ErrorCode.INTERNAL_SERVER_ERROR,
    message: knownError && err.message || http.STATUS_CODES[status] || "Something Happened",
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  };
  res.set(headers).status(status).json(result);
});
