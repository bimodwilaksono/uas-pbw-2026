import { defineConfig, loadEnv } from "vite";
import tailwindcss from "@tailwindcss/vite";
import franken from "franken-ui/plugin-vite";

export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, "../", "");
	const backendUrl = env.BACKEND_URL || env.VITE_API_BASE_URL || "http://localhost:3000";

	return {
		envDir: '../',
		plugins: [
			franken({
				preflight: false,
				layer: true,
			}),
			tailwindcss(),
		],
		server: {
			proxy: {
				"/auth": {
					target: backendUrl,
					changeOrigin: true,
				},
				"/todos": {
					target: backendUrl,
					changeOrigin: true,
				},
			},
		},
	};
});
