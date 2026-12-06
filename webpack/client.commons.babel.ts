import path from 'path';
import webpack from "webpack";
import packageJSON from '../package.json';

const root = process.cwd();
const APP_VERSION = JSON.stringify(packageJSON.version);

export const reactPresetOptions = {
  runtime: "automatic",
  development: false,
};

export const reactCompilerOptions = {
  panicThreshold: 'none',
};

export const babelOptions = {
  presets: [
    // Presets run last to first. TypeScript must go before preset-env, which rewrites classes and leaves parameter properties (`public status`) unparsable
    ["@babel/preset-env", {
      loose: true,
      targets: {
        browsers: "last 2 versions",
      },
    }],
    ["@babel/preset-react", reactPresetOptions],
    "@babel/preset-typescript",
  ] as Array<string | [string, ...any[]]>,
  plugins: [
    "babel-plugin-transform-typescript-metadata",
    ['@babel/plugin-proposal-decorators', { legacy: true }],
    ['@babel/plugin-transform-class-properties', { loose: true }],
  ] as Array<string | [string, ...any[]]>,
};

// noinspection JSUnusedGlobalSymbols
export default {
  target: 'web',
  context: root,
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.css'],
    modules: [root, 'node_modules'],
  },
  output: {
    path: path.join(root, 'dist', 'public'),
    filename: 'client.js',
    chunkFilename: '[contenthash].client.js',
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
        test: /\.css$/,
        use: [
          "style-loader",
          {
            loader: "css-loader",
            options: {
              url: false,
            },
          },
        ],
      },
    ],
  },
  plugins: [
    new webpack.DefinePlugin({ APP_VERSION }), // eslint-disable-line @typescript-eslint/naming-convention
  ],
} satisfies webpack.Configuration as webpack.Configuration;
