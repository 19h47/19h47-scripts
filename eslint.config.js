const path = require("node:path");

const globals = require("globals");
const importX = require("eslint-plugin-import-x");
const prettier = require("eslint-config-prettier");

const airbnb = path.dirname(require.resolve("eslint-config-airbnb-base/package.json"));

// Removed from ESLint, and off in Airbnb anyway
const removedRules = ["valid-jsdoc", "require-jsdoc"];

const airbnbRules = Object.fromEntries(
	["best-practices", "errors", "node", "style", "variables", "es6", "imports", "strict"]
		.flatMap(file => Object.entries(require(path.join(airbnb, "rules", file)).rules))
		.filter(([name]) => !removedRules.includes(name))
		.map(([name, value]) => [name.replace(/^import\//, "import-x/"), value])
);

const rules = {
	"arrow-parens": ["error", "as-needed"],
	"no-console": "off",
	"no-debugger": "production" === process.env.NODE_ENV ? "error" : "off",
	"no-tabs": 0,
	indent: ["error", "tab", { SwitchCase: 1, ignoredNodes: ["TemplateLiteral"] }],
	"template-curly-spacing": ["off"],
	"no-param-reassign": ["error", { props: false }],
	yoda: [2, "always"],
	"import-x/no-named-as-default": 0,
	"import-x/no-anonymous-default-export": [
		"error",
		{
			allowArray: false,
			allowArrowFunction: false,
			allowAnonymousClass: false,
			allowAnonymousFunction: false,
			allowCallExpression: true, // The true value here is for backward compatibility
			allowLiteral: false,
			allowObject: false,
		},
	],
};

module.exports = [
	{
		languageOptions: {
			ecmaVersion: "latest",
			sourceType: "module",
			globals: { ...globals.browser, ...globals.node },
		},
		plugins: { "import-x": importX },
		settings: {
			"import-x/resolver": {
				node: { extensions: [".mjs", ".js", ".json"] },
				webpack: { config: require.resolve("./config/webpack.config.common.js") },
			},
			"import-x/extensions": [".js", ".mjs"],
			"import-x/ignore": ["node_modules", "\\.(coffee|scss|css|less|hbs|svg|json)$"],
		},
		rules: airbnbRules,
	},
	prettier,
	{ rules },
];
