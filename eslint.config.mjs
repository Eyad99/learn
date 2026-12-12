import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';

const eslintConfig = [
	...nextCoreWebVitals,
	{
		ignores: ['node_modules/**', '.next/**', 'out/**', 'build/**', 'next-env.d.ts', 'cypress/**'],
	},
	{
		rules: {
			'react/no-unescaped-entities': 0,
		},
	},
];

export default eslintConfig;
