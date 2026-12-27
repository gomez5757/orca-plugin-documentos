[English](README.md) · 简体中文

# 文档查看器（`documentos`）

面向 [Orca](https://github.com/stablyai/orca) 右侧边栏的独立、离线优先文档查看器插件。

自 `1.0.0` 起已重构为纯 **`sandboxed-ui`** 插件——**无需 Python、无需 PyMuPDF、无需 `abrir.py`、不调用系统命令行，零外部依赖与 CDN。**

## 预览

![预览](assets/preview.png)

## 主要特性

- **多标签页查看：** 可同时打开多个文档，支持点击或方向键切换标签页、单独关闭（`×`）或点击 **Clear all** 一键清空。
- **便捷加载：** 点击 **Open PDF**、**Open file** 选择文件，或直接将文件拖入面板任意位置。
- **支持格式：**
  - **PDF**（`.pdf`）：通过本地 `blob:` URL 嵌入 `<iframe>` 显示；若 webview 限制内联 PDF 渲染，提供 **Open in new tab** 和 **Download** 备用链接。
  - **图片**（`.png`、`.jpg`、`.jpeg`、`.webp`、`.svg`）：通过 `<img>` 安全渲染，点击可在适配宽度（`Fit width`）与 `200%` 间切换缩放。
  - **纯文本与 Markdown**（`.txt`、`.md`、`.markdown`、`.log`、`.csv`、`.json`）：通过 `textContent` 安全渲染（绝不使用未转义的 `innerHTML`），支持自动换行切换，单文件上限 5 MB。
- **内存安全：** 关闭标签页、清空列表或卸载面板时，都会释放对应的 `URL.createObjectURL` 句柄。
- **原生 Orca 主题适配：** 使用 Orca CSS 变量（`--orca-bg`、`--orca-fg`、`--orca-surface-elevated`、`--orca-border`），自动回退适配浅色与深色模式。
- **零权限：** `capabilities: []`——所有处理严格限制在沙箱视图内部。
- **支持 9 种语言：** 内置多语言界面与自动检测，提供简洁语言切换器（`Auto` 及 `en`、`zh-CN`、`es`、`ja`、`ko`、`pt-BR`、`de`、`fr`、`ru`），偏好保存在本地 `localStorage`。

## 文件说明

| 文件 | 说明 |
| :--- | :--- |
| `orca-plugin.json` | 插件清单 v2（`sandboxed-ui`、`pluginApi: 1`、`capabilities: []`） |
| `panel.html` | 自包含的 HTML/CSS/JS 查看器 |
| `LICENSE` | MIT 许可证 |

## 验证

```bash
orca plugin validate .
```

## 许可证

MIT © 2026 [gomez5757](https://github.com/gomez5757)
