const presets = [
	[
		'@babel/preset-env',
		{
			useBuiltIns: 'entry',
			corejs: '3.51',
		},
	],
];

const plugins = [require.resolve('@babel/plugin-transform-runtime')];

module.exports = { presets, plugins };
