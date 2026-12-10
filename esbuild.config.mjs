import builtins from "builtin-modules";
import esbuild from "esbuild";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const prod = process.argv[2] === "production";

const coreDir = fs.existsSync(path.resolve(__dirname, "core"))
	? path.resolve(__dirname, "core")
	: path.resolve(__dirname, "../core");

const { buildCombinedStylesCss, createVirtualEnginePlugin } = await import(
	pathToFileURL(path.join(coreDir, "build/esbuild-support.mjs")).href
);

const banner = `/*
 * Obsidian TikZJax — GPL-3.0-or-later (see LICENSE & NOTICE).
 * Source: https://github.com/EchoJustus/obsidian-tikzjax
 */
`;

function emitAssets(outDir) {
	fs.mkdirSync(outDir, { recursive: true });
	const combinedCss = buildCombinedStylesCss(coreDir, banner);

	fs.writeFileSync(path.join(outDir, "styles.css"), combinedCss, "utf8");
	fs.copyFileSync(path.join(__dirname, "manifest.json"), path.join(outDir, "manifest.json"));

	if (process.env.RELEASE_ROOT === "1") {
		fs.copyFileSync(path.join(outDir, "main.js"), path.join(__dirname, "main.js"));
		fs.writeFileSync(path.join(__dirname, "styles.css"), combinedCss, "utf8");
	}
}

const outDir = path.join(__dirname, "dist");

const buildOptions = {
	banner: { js: banner },
	entryPoints: [path.join(__dirname, "src/main.ts")],
	bundle: true,
	external: [
		"obsidian",
		"electron",
		"@codemirror/autocomplete",
		"@codemirror/collab",
		"@codemirror/commands",
		"@codemirror/language",
		"@codemirror/lint",
		"@codemirror/search",
		"@codemirror/state",
		"@codemirror/view",
		"@lezer/common",
		"@lezer/highlight",
		"@lezer/lr",
		...builtins,
	],
	format: "cjs",
	platform: "browser",
	target: "es2022",
	minify: prod,
	logLevel: "info",
	sourcemap: prod ? false : "inline",
	legalComments: "none",
	treeShaking: true,
	outfile: path.join(outDir, "main.js"),
	plugins: [createVirtualEnginePlugin(coreDir, { minify: prod })],
};

if (prod) {
	await esbuild.build(buildOptions);
	emitAssets(outDir);
} else {
	emitAssets(outDir);
	const ctx = await esbuild.context(buildOptions);
	await ctx.watch();
	console.log("Watching Obsidian TikZJax changes -> dist/");
}
