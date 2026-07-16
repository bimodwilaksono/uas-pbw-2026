import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import franken from "franken-ui/plugin-vite";

export default defineConfig({
	plugins: [
		franken({
			preflight: false,
			layer: true,
		}),
		tailwindcss(),
	],
});
