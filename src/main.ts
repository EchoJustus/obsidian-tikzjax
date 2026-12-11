import { Notice, Plugin, WorkspaceWindow } from "obsidian";
import {
	loadTikzJaxInDocument,
	renderTikzBlock,
	restartTikzEngine,
	unloadTikzJaxFromDocument,
} from "@tikzjax/core";
import {
	DEFAULT_SETTINGS,
	TikzjaxPluginSettings,
	TikzjaxSettingTab,
} from "./settings";

export default class TikzjaxPlugin extends Plugin {
	settings: TikzjaxPluginSettings = DEFAULT_SETTINGS;

	async onload() {
		await this.loadSettings();
		this.addSettingTab(new TikzjaxSettingTab(this.app, this));

		this.app.workspace.onLayoutReady(() => {
			this.loadTikZJaxAllWindows();
			this.registerEvent(
				this.app.workspace.on("window-open", (_win, win) => {
					loadTikzJaxInDocument(win.document);
				})
			);
		});

		this.addCommand({
			id: "restart-tex-engine",
			name: "Restart TeX engine",
			callback: () => {
				restartTikzEngine();
				new Notice("TikZJax: Restarted TeX WebAssembly worker.");
			},
		});

		this.addSyntaxHighlighting();
		this.registerTikzCodeBlock();
	}

	onunload() {
		this.unloadTikZJaxAllWindows();
		restartTikzEngine();
		this.removeSyntaxHighlighting();
	}

	async loadSettings() {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}

	private getAllWindows(): Window[] {
		const windows: Window[] = [];
		if (this.app.workspace.rootSplit?.win) {
			windows.push(this.app.workspace.rootSplit.win);
		}

		const floatingSplit = (
			this.app.workspace as unknown as {
				floatingSplit?: { children?: unknown[] };
			}
		).floatingSplit;

		floatingSplit?.children?.forEach((child) => {
			if (child instanceof WorkspaceWindow) {
				windows.push(child.win);
			}
		});

		if (windows.length === 0) {
			windows.push(window);
		}
		return windows;
	}

	private loadTikZJaxAllWindows() {
		for (const win of this.getAllWindows()) {
			loadTikzJaxInDocument(win.document);
		}
	}

	private unloadTikZJaxAllWindows() {
		for (const win of this.getAllWindows()) {
			unloadTikzJaxFromDocument(win.document);
		}
	}

	private registerTikzCodeBlock() {
		this.registerMarkdownCodeBlockProcessor("tikz", (source, el) => {
			void renderTikzBlock(el, source, {
				invertColorsInDarkMode: this.settings.invertColorsInDarkMode,
				darkModeBgCss: "var(--background-primary)",
				cjkFontFamily: this.settings.nonWesternFontPreset,
				cjkFontCustom: this.settings.nonWesternFontCustom,
				enableCopyButton: true,
				copyButtonOptions: {
					tooltip: "复制为 PNG 图片 / Copy as PNG",
					onNotice: (message) => {
						new Notice(message);
					},
				},
			});
		});
	}

	private addSyntaxHighlighting() {
		const cm = (window as unknown as { CodeMirror?: { modeInfo?: Array<Record<string, string>> } })
			.CodeMirror;
		if (cm?.modeInfo && !cm.modeInfo.some((m) => m.name === "Tikz")) {
			cm.modeInfo.push({ name: "Tikz", mime: "text/x-latex", mode: "stex" });
		}
	}

	private removeSyntaxHighlighting() {
		const cm = (window as unknown as { CodeMirror?: { modeInfo?: Array<Record<string, string>> } })
			.CodeMirror;
		if (cm?.modeInfo) {
			cm.modeInfo = cm.modeInfo.filter((el) => el.name !== "Tikz");
		}
	}
}
