/* eslint-disable @typescript-eslint/naming-convention */
import path from 'path';
import webpack from "webpack";
import nodeExternals from 'webpack-node-externals';
import ForkTsCheckerWebpackPlugin from 'fork-ts-checker-webpack-plugin';
import packageJSON from '../package.json';

const root = process.cwd();
const APP_VERSION = JSON.stringify(packageJSON.version);

export const pureESM = [
  "wouter",
  "chalk",
];

export const reactPresetOptions = {
  runtime: "automatic",
  development: false,
};

export const reactCompilerOptions = {
  panicThreshold: 'none',
};

export const babelOptions = {
  presets: [
    "@babel/preset-typescript",
    ["@babel/preset-react", reactPresetOptions],
    ["@babel/preset-env", {
      loose: true,
      targets: {
        node: "current",
      },
    }],
  ] as Array<string | [string, ...any[]]>,
  plugins: [
    "babel-plugin-transform-typescript-metadata",
    ['@babel/plugin-proposal-decorators', { legacy: true }],
    ['@babel/plugin-transform-class-properties', { loose: true }],
  ] as Array<string | [string, ...any[]]>,
};

// noinspection JSUnusedGlobalSymbols
export default {
  target: 'async-node',
  context: root,
  externals: [nodeExternals({
    allowlist: pureESM,
  })],
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx'],
    modules: [root, 'node_modules'],
  },
  output: {
    path: path.join(root, 'dist'),
    filename: 'server.cjs',
    chunkFilename: '[contenthash].server.js',
    devtoolModuleFilenameTemplate: "[absolute-resource-path]",
  },
  node: {
    __filename: true,
    __dirname: true,
  },
  module: {
    rules: [
      {
        test: /\.ts$|\.tsx$|\.js$|\.jsx$/,
        exclude: /(node_modules)/,
        use: [
          {
            loader: 'babel-loader',
            options: babelOptions,
          },
        ],
      }, {
        test: /\.handlebars$/,
        loader: 'handlebars-loader',
      }, {
        test: /\.css$/,
        use: 'ignore-loader',
      }, {
        test: /\.sql$/i,
        use: 'raw-loader',
      },
    ],
  },
  plugins: [
    new ForkTsCheckerWebpackPlugin(),
    new webpack.DefinePlugin({ APP_VERSION }),
  ],
} satisfies webpack.Configuration as webpack.Configuration;
