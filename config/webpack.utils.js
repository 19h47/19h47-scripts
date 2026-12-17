/**
 * Webpack
 *
 * @file webpack.utils.js
 * @author Jérémy Levron <jeremylevron@19h47.fr> (https://19h47.fr)
 */

const fs = require("fs");
const path = require("path");

const cwd = path.resolve(process.cwd());

// Webpack Plugins
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

const packagePath = path.join(cwd, "package.json");
const { dependencies = {}, devDependencies = {} } = fs.existsSync(packagePath) ? require(packagePath) : {};
const dependsOn = name => name in dependencies || name in devDependencies;

const useTailwind = dependsOn("tailwindcss");
const useVue = dependsOn("vue");

const resolve = (dir) => path.join(cwd, dir);

const getStyleLoader = (sourceMap = true) => {
	const loaders = {
		test: !useTailwind ? /\.scss$/ : /\.css$/,
		exclude: /node_modules/,
		use: [
			{
				loader: MiniCssExtractPlugin.loader,
				options: {
					publicPath: "../",
				},
			},
			{
				loader: require.resolve("css-loader"),
				options: {
					sourceMap,
					importLoaders: 1,
				},
			},
			{
				loader: require.resolve("postcss-loader"),
				options: {
					sourceMap,
					postcssOptions: {
						plugins: useTailwind
							? [require.resolve("@tailwindcss/postcss"), require.resolve("cssnano")]
							: [require.resolve("autoprefixer"), require.resolve("cssnano")],
					},
				},
			},
		],
	};

	if (!useTailwind) {
		loaders.use.push({
			loader: "sass-loader",
			options: {
				sassOptions: {
					sourceMap,
					precision: 10,
				},
			},
		});
	}

	return loaders;
};

module.exports = { useTailwind, useVue, resolve, getStyleLoader };
