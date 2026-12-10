<img width="275" align="right" src="./imgs/screenshot.png">

# Obsidian TikZJax CJK (`obsidian-tikzjax-cjk`)

An Obsidian plugin that renders LaTeX and **TikZ** diagrams locally in your notes — **with out-of-the-box CJK (Chinese / Japanese / Korean) text compatibility** and **one-click HD PNG export**.

## Why This Repository Exists

This project builds upon the original [TikZJax](https://github.com/kisonecat/tikzjax) engine (by [@kisonecat](https://github.com/kisonecat) and [@drgrice1's fork](https://github.com/drgrice1/tikzjax/tree/ww-modifications)) and [obsidian-tikzjax](https://github.com/artisticat1/obsidian-tikzjax) (by [@artisticat1](https://github.com/artisticat1)).

Although TikZJax plugins already exist across several note-taking platforms, **almost none of them support Chinese / CJK characters**: native TikZJax bundles a stripped-down Web2C LaTeX + Computer Modern font environment, so putting Chinese labels inside `tikzpicture` nodes either fails compilation or silently drops every CJK glyph.

**`obsidian-tikzjax-cjk` solves this directly without requiring a local TeX Live installation:**
- **Out-of-the-box CJK & Mixed-Script Layout**: Automatically measures mixed Chinese/ASCII character widths, reserves exact bounding boxes via `\makebox` during WebAssembly TeX layout, and restores crisp native CJK glyphs in the rendered SVG.
- **One-Click Copy as HD PNG**: Hover over any rendered diagram and click the top-left button to copy a 3x high-DPI PNG to your clipboard — with used Computer Modern math `@font-face` rules inlined and dark/light theme colors accurately resolved so neither math symbols nor Chinese text ever go missing.
- **Dark Mode Adaptation & IndexedDB Caching**: Automatically adapts black/white strokes for dark themes and caches compiled SVGs locally for instant note opening.

> Cross-platform siblings: [`logseq-tikzjax-cjk`](https://github.com/EchoJustus/logseq-tikzjax-cjk) · [`remnote-tikzjax-cjk`](https://github.com/EchoJustus/remnote-tikzjax-cjk)

---

## Supported LaTeX Packages

The following packages are available via `\usepackage{}` inside `tikz` blocks (`\documentclass{standalone}` is used automatically):
- `chemfig`, `tikz-cd`, `circuitikz`, `pgfplots`, `tikz-3dplot`
- `array`, `amsmath`, `amstext`, `amsfonts`, `amssymb`

## Usage

Wrap your diagram in a ```` ```tikz ```` fenced code block and include `\begin{document} ... \end{document}`:

````latex
```tikz
\begin{document}
  \begin{tikzpicture}[>=stealth, node distance=2.6cm]
    \node[draw, rounded corners, minimum height=0.8cm] (a) {输入信号 $x(t)$};
    \node[draw, rounded corners, right of=a, minimum height=0.8cm] (b) {低通滤波器};
    \node[draw, rounded corners, right of=b, minimum height=0.8cm] (c) {输出响应 $y(t)$};
    \draw[->] (a) -- (b);
    \draw[->] (b) -- (c);
  \end{tikzpicture}
\end{document}
```
````

### More Examples

<img width="300" align="right" src="./imgs/img1.png">

````latex
```tikz
\begin{document}
  \begin{tikzpicture}[domain=0:4]
    \draw[very thin,color=gray] (-0.1,-1.1) grid (3.9,3.9);
    \draw[->] (-0.2,0) -- (4.2,0) node[right] {$x$};
    \draw[->] (0,-1.2) -- (0,4.2) node[above] {$f(x)$};
    \draw[color=red]    plot (\x,\x)             node[right] {$f(x) =x$};
    \draw[color=blue]   plot (\x,{sin(\x r)})    node[right] {$f(x) = \sin x$};
    \draw[color=orange] plot (\x,{0.05*exp(\x)}) node[right] {$f(x) = \frac{1}{20} \mathrm e^x$};
  \end{tikzpicture}
\end{document}
```
````

<img width="325" align="right" src="./imgs/img2.png">

````latex
```tikz
\usepackage{circuitikz}
\begin{document}
\begin{circuitikz}[american, voltage shift=0.5]
\draw (0,0)
to[isource, l=$I_0$, v=$V_0$] (0,3)
to[short, -*, i=$I_0$] (2,3)
to[R=$R_1$, i>_=$i_1$] (2,0) -- (0,0);
\draw (2,3) -- (4,3)
to[R=$R_2$, i>_=$i_2$]
(4,0) to[short, -*] (2,0);
\end{circuitikz}
\end{document}
```
````

## Building from Source

```bash
npm install
npm run build
```

Copy `dist/main.js`, `dist/manifest.json`, and `dist/styles.css` into `<YourVault>/.obsidian/plugins/tikzjax-cjk/`.

## Acknowledgements & License

- [TikZJax](https://github.com/kisonecat/tikzjax) by [@kisonecat](https://github.com/kisonecat) & [@drgrice1's fork](https://github.com/drgrice1/tikzjax/tree/ww-modifications)
- [obsidian-tikzjax](https://github.com/artisticat1/obsidian-tikzjax) by [@artisticat1](https://github.com/artisticat1)
- Licensed under the [MIT License](./LICENSE).
