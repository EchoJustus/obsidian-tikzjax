import { App, Notice, PluginSettingTab, Setting } from "obsidian";
import { clearCachedTikzSvgs, restartTikzEngine } from "@tikzjax/core";
import type TikzjaxPlugin from "./main";

export interface TikzjaxPluginSettings {
	invertColorsInDarkMode: boolean;
}

export const DEFAULT_SETTINGS: TikzjaxPluginSettings = {
	invertColorsInDarkMode: true,
};

export class TikzjaxSettingTab extends PluginSettingTab {
	plugin: TikzjaxPlugin;

	constructor(app: App, plugin: TikzjaxPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;
		containerEl.empty();

		new Setting(containerEl)
			.setName("Adapt diagram colors in dark mode")
			.setDesc(
				"Automatically adapt default black ink and white fills to follow your active Obsidian theme without recompiling."
			)
			.addToggle((toggle) =>
				toggle
					.setValue(this.plugin.settings.invertColorsInDarkMode)
					.onChange(async (value) => {
						this.plugin.settings.invertColorsInDarkMode = value;
						await this.plugin.saveSettings();
					})
			);

		new Setting(containerEl)
			.setName("Restart TeX engine")
			.setDesc(
				"Terminate and respawn the background WebAssembly TeX worker immediately."
			)
			.addButton((button) =>
				button
					.setButtonText("Restart")
					.onClick(() => {
						restartTikzEngine();
						new Notice("TikZJax: TeX engine restarted.", 2500);
					})
			);

		new Setting(containerEl)
			.setName("Clear cached SVGs & preamble snapshots")
			.setDesc(
				"Compiled SVGs and precompiled LaTeX preamble snapshots are cached in IndexedDB for instant rendering. Clear them to force a fresh compile."
			)
			.addButton((button) =>
				button
					.setIcon("trash")
					.setTooltip("Clear cached SVGs")
					.onClick(async () => {
						try {
							await clearCachedTikzSvgs();
							new Notice("TikZJax: Cleared cached SVGs and preamble snapshots.", 3000);
						} catch (err) {
							console.error(err);
							new Notice(
								"TikZJax: Failed to clear cache — " +
									(err instanceof Error ? err.message : String(err)),
								3000
							);
						}
					})
			);
	}
}
