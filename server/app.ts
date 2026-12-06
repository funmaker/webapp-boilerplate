import * as http from "http";
import express from "express";
import expressCore from "express-serve-static-core";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import compression from "compression";
import morgan from "morgan";
import csrf from "csurf";
import session from "express-session";
import pgConnect from "connect-pg-simple";
import { ErrorCode } from "../types/api/errors";
import { ErrorResponse } from "../types/api/commons";
import { qsParse } from "../types/api/utils";
import reactMiddleware from "./middlewares/reactMiddleware";
import HTTPError from "./helpers/HTTPError";
import configs from "./helpers/configs";
import { pool } from "./helpers/db";
import { router as apiRouter } from "./api";
import { router as pagesRouter } from "./pages";

const app = express();

app.set("query parser", (str: string) => qsParse(str));

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(cookieParser());
app.use(compression());
app.use('/static', express.static('static'));
if(process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
  app.use(require('./middlewares/webpackMiddleware').mount());
  
  app.use('/assets', express.static("assets"));
} else {
  app.use(express.static('public'));
}

const pgSession = pgConnect(session);
app.use(session({
  store: new pgSession({ pool }),
  secret: configs.session.secret,
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 30 * 24 * 60 * 60 * 1000 }, // 30 days
}));

app.use(csrf());
app.use(reactMiddleware);

app.use('/api', apiRouter);
app.use('/', pagesRouter);

app.use((req, res, next) => {
  next(new HTTPError(404, ErrorCode.ROUTE_NOT_FOUND));
});

app.use((err: Partial<HTTPError>, req: expressCore.RequestEx<any, any, any>, res: expressCore.ResponseEx<ErrorResponse>, _next: expressCore.NextFunction) => {
  if((err as any).code === 'EBADCSRFTOKEN') err = new HTTPError(401, ErrorCode.VALIDATION_ERROR, "Bad CSRF token");
  if(err.code !== ErrorCode.ROUTE_NOT_FOUND) console.error(err);
  
  const knownError = err instanceof HTTPError;
  const headers = knownError && err.headers || {};
  const status = knownError && err.status || 500;
  const error: ErrorResponse = {
    status,
    code: knownError && err.code || ErrorCode.INTERNAL_SERVER_ERROR,
    message: knownError && err.message || http.STATUS_CODES[status] || "Something Happened",
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  };
  
  if("react" in (res as any)) res.set(headers).status(status).react({}, error);
  else res.set(headers).status(status).json(error);
});

export default app;
