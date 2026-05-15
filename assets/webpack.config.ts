import CssMinimizerPlugin from "css-minimizer-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import TerserPlugin from "terser-webpack-plugin";
import type { Configuration } from "webpack";

interface WebpackEnv {
	[key: string]: unknown;
}
interface WebpackArgv {
	mode?: "development" | "production" | "none";
	[key: string]: unknown;
}

type WebpackConfigFn = (env: WebpackEnv, argv: WebpackArgv) => Configuration;

const config: WebpackConfigFn = (_env, argv) => {
	const devMode = argv.mode !== "production";

	return {
		ignoreWarnings: [
			(warning) =>
				typeof warning.message === "string" &&
				warning.message.includes(
					"You don't need `webpackExports` if the usage of dynamic import is statically analyse-able",
				),
		],
		mode: devMode ? "development" : "production",
		optimization: {
			minimizer: [
				new TerserPlugin({ parallel: true }),
				new CssMinimizerPlugin({}),
			],
		},
		entry: {
			app: "./js/App.tsx",
		},
		output: {
			filename: "[name].js",
			publicPath: "/js/",
		},
		devtool: devMode ? "eval-cheap-module-source-map" : undefined,
		module: {
			rules: [
				{
					test: /\.(ts|tsx)$/,
					exclude: /node_modules/,
					use: [
						{
							loader: "babel-loader",
						},
					],
				},
				{
					test: /\.[s]?css$/,
					use: [MiniCssExtractPlugin.loader, "css-loader", "sass-loader"],
				},
			],
		},
		resolve: {
			extensions: [".ts", ".tsx", "..."],
			tsconfig: true,
		},
		plugins: [
			new MiniCssExtractPlugin({
				filename: "[name].css",
			}),
		],
	};
};

export default config;
