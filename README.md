# Document Viewer (`documentos`)

[English](README.md) · [简体中文](README.zh-CN.md)

Standalone, offline-first document viewer plugin for [Orca](https://github.com/stablyai/orca)'s right sidebar.

Rebuilt for `1.0.0` as a pure **`sandboxed-ui`** plugin — **no Python, no PyMuPDF, no `abrir.py`, no shell calls, and zero external dependencies or CDNs.**

## Preview

![Document Viewer preview](assets/preview.png)

## Features

- **Multi-tab viewing:** Open multiple documents at once, switch tabs with clicks or arrow keys, close individual tabs (`×`), or clear everything with **Clear all**.
- **Easy file loading:** Use **Open PDF**, **Open file**, or drag and drop files anywhere onto the panel.
- **Supported formats:**
  - **PDF** (`.pdf`) via embedded `<iframe>` using local `blob:` URLs, with **Open in new tab** and **Download** fallback links if a webview restricts inline PDF rendering.
  - **Images** (`.png`, `.jpg`, `.jpeg`, `.webp`, `.svg`) rendered safely via `<img>` with click-to-zoom (`Fit width` / `200%`).
  - **Plain text & Markdown** (`.txt`, `.md`, `.markdown`, `.log`, `.csv`, `.json`) rendered safely via `textContent` (never unescaped `innerHTML`) with word-wrap toggle (5 MB limit).
- **Memory safe:** Every `URL.createObjectURL` handle is revoked when a tab is closed, cleared, or when the panel unloads.
- **Native Orca theming:** Uses Orca CSS variables (`--orca-bg`, `--orca-fg`, `--orca-surface-elevated`, `--orca-border`) with automatic light/dark fallbacks.
- **Zero permissions:** `capabilities: []` — everything stays strictly inside the sandboxed browser view.
- **Multi-language UI (9 languages):** Built-in inline i18n with auto-detection and a compact language selector (`Auto` + `en`, `zh-CN`, `es`, `ja`, `ko`, `pt-BR`, `de`, `fr`, `ru`), saved locally in `localStorage`.

## Files

| File | Description |
| :--- | :--- |
| `orca-plugin.json` | Manifest v2 (`sandboxed-ui`, `pluginApi: 1`, `capabilities: []`) |
| `panel.html` | Self-contained HTML/CSS/JS viewer |
| `LICENSE` | MIT License |

## Validation

```bash
orca plugin validate .
```

## Resumen en español

Visor ligero de documentos para la barra derecha de Orca, reconstruido como plugin **`sandboxed-ui` 100 % cliente**: ya **no requiere Python, PyMuPDF ni `abrir.py`**, no tiene dependencias externas ni llamadas al sistema y funciona offline.

Permite abrir varios archivos PDF, imágenes (`PNG`, `JPEG`, `WebP`, `SVG`) y texto/Markdown plano (`TXT`, `MD`, `JSON`, `CSV`, `LOG`) mediante selector o arrastrando y soltando, alternar entre pestañas, cerrarlas liberando memoria (`URL.revokeObjectURL`), hacer zoom en imágenes, activar/desactivar ajuste de línea en texto y usar enlaces de **Open in new tab** / **Download** si el webview restringe la vista embebida de PDF.

## License

MIT © 2026 [gomez5757](https://github.com/gomez5757)
