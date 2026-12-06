import 'source-map-support/register';
import 'reflect-metadata';
import http from 'http';
import chalk from 'chalk';

import app from './app';
import configs from "./helpers/configs";

let port = configs.port || 3939;
if(process.env.PORT) port = parseInt(process.env.PORT) || port;

let host = configs.host || "0.0.0.0";
if(process.env.HOST) host = process.env.HOST;

const server = http.createServer(app);
const origApp = app;
let currentApp = app;
server.listen({ port, host });

console.log(`\n${chalk.bold("Boilerplate")} started on ${chalk.yellow.bold(`http://${host === "0.0.0.0" ? "127.0.0.1" : host}:${port}`)}`);
console.log(`Environment: ${chalk.yellow.bold("" + process.env.NODE_ENV)}.`);
console.log(chalk.dim.white(`Press Ctrl-C to terminate.\n`));

if(module.hot) {
  module.hot.accept('./app', () => {
    let newApp = app;
    if(origApp === newApp) newApp = require("./app").default;
    server.removeListener('request', currentApp);
    server.on('request', newApp);
    currentApp = newApp;
  });
}

process.on('unhandledRejection', (reason, p) => {
  console.log('Unhandled Rejection at: Promise', p, 'reason:', reason);
});
