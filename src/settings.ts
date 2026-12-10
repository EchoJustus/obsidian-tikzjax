import { App, Notice, PluginSettingTab, Setting } from "obsidian";
import { clearCachedTikzSvgs } from "@tikzjax-cjk/core";
import type TikzjaxCjkPlugin from "./main";

export interface TikzjaxPluginSettings {
	invertColorsInDarkMode: boolean;
}

export const DEFAULT_SETTINGS: TikzjaxPluginSettings = {
	invertColorsInDarkMode: true,
};

export class TikzjaxSettingTab extends PluginSettingTab {
	plugin: TikzjaxCjkPlugin;

	constructor(app: App, plugin: TikzjaxCjkPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;
		containerEl.empty();

		new Setting(containerEl)
			.setName("Invert dark colors in dark mode")
			.setDesc(
				"Invert dark colors in diagrams (e.g. axes, arrows) when in dark mode, so that they remain clearly visible."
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
			.setName("Clear cached SVGs")
			.setDesc(
				"SVGs rendered with TikZJax are cached in IndexedDB so diagrams do not have to be re-compiled every time you open a note. Use this to clear the cache and force re-rendering."
			)
			.addButton((button) =>
				button
					.setIcon("trash")
					.setTooltip("Clear cached SVGs")
					.onClick(async () => {
						try {
							await clearCachedTikzSvgs();
							new Notice("TikZJax CJK: Successfully cleared cached SVGs.", 3000);
						} catch (err) {
							console.error(err);
							new Notice(
								"TikZJax CJK: Failed to clear cache — " +
									(err instanceof Error ? err.message : String(err)),
								3000
							);
						}
					})
			);
	}
}
