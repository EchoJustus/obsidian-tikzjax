<img width="275" align="right" src="./imgs/screenshot.png">

# Obsidian TikZJax (`obsidian-tikzjax`)

Render LaTeX and **TikZ** diagrams locally inside Obsidian — powered by a second-generation WebAssembly e-TeX Worker with **native CJK (Chinese / Japanese / Korean) layout**, **44 bundled LaTeX packages**, **persistent preamble snapshots**, and **one-click 3x HD PNG export**.

> Cross-platform siblings: [`logseq-tikzjax`](https://github.com/EchoJustus/logseq-tikzjax) · [`remnote-tikzjax`](https://github.com/EchoJustus/remnote-tikzjax) · [`clogem-plugin.tikz`](https://github.com/Cloyez/clogem-press-plugins/tree/main/tikz)

---

## Key Features

- **Fine-Grained Native CJK & Unicode Layout**:
  - Uses LaTeX `\DeclareUnicodeCharacter` + `\ifincsname` engine support instead of source-modifying regexes — **Chinese TikZ node IDs** (e.g. `\node (输入) {输入}; \draw (输入) -- (输出);`) work out of the box!
  - Character-level `1em` TeX boxes with breakable glue and CJK punctuation kinsoku rules support **automatic Chinese line wrapping** inside `text width=...` nodes and `\parbox`, while keeping native Computer Modern glyphs for 250 accented Latin/math symbols.
- **One-Click Copy as 3x HD PNG**:
  - Hover over any rendered diagram and click the top-left button to copy a crisp 3x high-DPI PNG to your clipboard, with referenced WOFF2 Computer Modern math `@font-face` rules and active dark/light theme colors frozen inline.
- **Fast WebAssembly Worker & Preamble Snapshots**:
  - Non-asyncify WebAssembly build (~35% faster cold compiles) with IndexedDB-persisted `\begin{document}` snapshots so subsequent diagrams sharing packages compile in milliseconds.
  - Per-diagram timeout isolation and actionable error cards pointing to the exact offending line number.
- **44 Bundled Packages & 2 MB WOFF2 Fonts**:
  - Includes `forest`, `siunitx`, `mathtools`, `xparse`/`expl3`, `circuitikz`, `pgfplots`, `pgfplotstable`, `chemfig`, `tikz-cd`, `tikz-3dplot`, `tikz-feynhand`, `mathrsfs`, `amsmath`, `amssymb`, 84 TikZ libraries, and 16 PGFPlots libraries.
- **Zero-Recompile Theme Adaptation & `%!tikz` Directives**:
  - Seamless light/dark theme switching via CSS colour tokens, plus optional `%!tikz scale=1.2 | packages=forest | libraries=arrows.meta | twopass` directives.

---

## Usage

Both concise blocks (without `\begin{document}`) and full standalone documents are supported inside ```` ```tikz ```` code fences:

````latex
```tikz
\begin{tikzpicture}[>=stealth, node distance=3.2cm]
  \node[draw, rounded corners, minimum height=0.8cm] (输入) {输入信号 $x(t)$};
  \node[draw, rounded corners, right of=输入, text width=2.4cm, align=center] (滤波) {低通滤波器（自动换行）};
  \node[draw, rounded corners, right of=滤波, minimum height=0.8cm] (输出) {输出响应 $y(t)$};
  \draw[->] (输入) -- (滤波);
  \draw[->] (滤波) -- (输出);
\end{tikzpicture}
```
````

### Circuits, Plots & Syntax Trees (`circuitikz`, `pgfplots`, `forest`, `siunitx`)

<img width="300" align="right" src="./imgs/img1.png">

````latex
```tikz
\begin{tikzpicture}[domain=0:4]
  \draw[very thin,color=gray] (-0.1,-1.1) grid (3.9,3.9);
  \draw[->] (-0.2,0) -- (4.2,0) node[right] {$x$};
  \draw[->] (0,-1.2) -- (0,4.2) node[above] {$f(x)$};
  \draw[color=red]    plot (\x,\x)             node[right] {$f(x) =x$};
  \draw[color=blue]   plot (\x,{sin(\x r)})    node[right] {$f(x) = \sin x$};
  \draw[color=orange] plot (\x,{0.05*exp(\x)}) node[right] {$f(x) = \frac{1}{20} \mathrm e^x$};
\end{tikzpicture}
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

---

## Building from Source

```bash
npm install
npm run build
```

Copy `dist/main.js`, `dist/manifest.json`, and `dist/styles.css` into `<YourVault>/.obsidian/plugins/tikzjax/`.

## Acknowledgements & License

- [TikZJax](https://github.com/kisonecat/tikzjax) by [@kisonecat](https://github.com/kisonecat) & [@drgrice1](https://github.com/drgrice1/tikzjax)
- [tikzjax-next](https://github.com/JackVinati/tikzjax-next) by [@JackVinati](https://github.com/JackVinati) (v2 WebAssembly e-TeX engine, preamble snapshots, Unicode bridge, WOFF2 fonts & SVG pipeline)
- [obsidian-tikzjax](https://github.com/artisticat1/obsidian-tikzjax) by [@artisticat1](https://github.com/artisticat1)
- Licensed under [GPL-3.0-or-later](./LICENSE) (see [NOTICE](./NOTICE) for third-party package and font attributions).
