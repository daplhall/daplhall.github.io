
import babel from "@rolldown/plugin-babel";
import react from "@vitejs/plugin-react";
import { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
	plugins: [
		tailwindcss(),
		react(),
		babel({ presets: [reactCompilerPreset()] }),
	],

	resolve: {
		tsconfigPaths: true,
	},

	build: {
		commonjsOptions: {
			transformMixedEsModules: true,
		},
		rolldownOptions: {
			output: {
				codeSplitting: {
				  groups: [
				    {
				      // Isolate React & React-DOM into a cacheable vendor chunk
				      name: 'react-vendor',
				      test: /node_modules[\\/](react|react-dom)[\\/]/,
				      priority: 20,
				    },
				    {
				      // Isolate your Markdown & Math libraries into a separate chunk
				      name: 'math-markdown',
				      test: /node_modules[\\/](react-markdown|remark-.*|rehype-.*|@daiji256|temml|mathjax.*|unified|mdast-.*|hast-.*)[\\/]/,
				      priority: 15,
				    },
				    {
				      // Group remaining node_modules into a general vendor chunk
				      name: 'vendor',
				      test: /node_modules/,
				      priority: 10,
				    },
				  ],
				},
			}
		},
	}
});
