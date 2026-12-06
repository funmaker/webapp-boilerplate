import { merge } from "webpack-merge";
import commons from "./server.commons.babel";

// noinspection JSUnusedGlobalSymbols
export default merge(commons, {
  mode: 'production',
  devtool: 'nosources-source-map',
  entry: './server/index.ts',
});
