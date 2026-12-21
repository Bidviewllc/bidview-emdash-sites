import cloudflare from "@astrojs/cloudflare";
import { defineConfig } from "astro/config";

export default defineConfig({
	output: "server",
	adapter: cloudflare(),
	site: "https://duethearing.com",
	devToolbar: { enabled: false },
	trailingSlash: "always",
	build: { format: "directory" },
	redirects: {
		"/team/": "/",
		"/audiologist/": "/",
		"/audiologist/allison-may/": "/",
		"/team/kaylie-fuentes/": "/",
		"/team/rebecca-keller/": { status: 301, destination: "/audiologist/lori-halvorson/" },
	},
});
