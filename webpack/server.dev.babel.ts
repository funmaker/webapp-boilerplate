import path from "path";
import webpack from 'webpack';
import nodeExternals from 'webpack-node-externals';
import { merge } from "webpack-merge";
import { RunScriptWebpackPlugin } from 'run-script-webpack-plugin';
import commons, { pureESM, reactCompilerOptions, reactPresetOptions } from "./server.commons.babel";

reactCompilerOptions.panicThreshold = "all_errors";
reactPresetOptions.development = true;

const isWin = process.platform === "win32";
const root = process.cwd();

export default merge(commons, {
  mode: 'development',
  devtool: 'eval-source-map',
  optimization: {
    emitOnErrors: false,
  },
  output: {
    ...commons.output,
    path: path.join(root, 'build'),
  },
  entry: [
    isWin ? './node_modules/webpack/hot/poll?1000' : './node_modules/webpack/hot/signal.js',
    './server/index.ts',
  ],
  watch: true,
  externals: [nodeExternals({
    allowlist: [
      isWin ? 'webpack/hot/poll?1000' : 'webpack/hot/signal',
      ...pureESM,
    ],
  })],
  plugins: [
    ...(commons.plugins || []),
    new webpack.HotModuleReplacementPlugin(),
    new RunScriptWebpackPlugin({
      name: commons.output?.filename as (string | undefined) || "server.js",
      signal: !isWin,
      autoRestart: false,
    }),
  ],
});
