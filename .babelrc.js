const presets = ['@babel/preset-env'];

const plugins = [
	require.resolve('@babel/plugin-transform-runtime'),
	[require.resolve('babel-plugin-polyfill-corejs3'), { method: 'entry-global', version: '3.51' }],
];

module.exports = { presets, plugins };
