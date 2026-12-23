# 虹桥烟雨 (Misty Rainbow Bridge)

[English](#english) | [中文](#中文)

---

<a id="english"></a>
## English

A lightweight, standalone Antigravity chat-input widget inspired by Northern Song dynasty meticulous ink-and-wash painting (*Misty Rainbow Bridge* / 虹桥烟雨), featuring weeping willows, an arched rainbow bridge, a canal boat, a strolling lady, a kite-flying child, and misty rain ripples. Compatible with **AGY Beautify**.

### Installation

> **Important Notes**
> - **Do NOT** drag the plugin folder into the Antigravity chat box and ask the AI to install it (Antigravity blocks AI from configuring local plugins for security reasons).
> - Place the **entire repository folder** (must include root `plugin.json` and `src/`, not just `sidecars/`) into your Antigravity plugins directory, then restart Antigravity.
> - Compatible with **Antigravity v2.40.0+** and earlier versions (**v2.43.0+** natively enables the debug port—no manual `--remote-debugging-port=9222` needed); works seamlessly alongside **AGY Beautify**.

#### Option 1: Git Clone (Recommended)

**macOS / Linux:**
```bash
git clone --depth 1 https://github.com/xuanx991/agy-qingming.git ~/.gemini/config/plugins/agy-qingming
```

**Windows (PowerShell):**
```powershell
git clone --depth 1 https://github.com/xuanx991/agy-qingming.git "$env:USERPROFILE\.gemini\config\plugins\agy-qingming"
```

#### Option 2: Manual ZIP Download

1. Click **Code → Download ZIP** at the top right, extract it, and rename the folder to `agy-qingming`.
2. Move `agy-qingming` into your Antigravity plugins directory:
   - macOS / Linux: `~/.gemini/config/plugins/`
   - Windows: `%USERPROFILE%\.gemini\config\plugins\`
3. **Fully quit and restart** Antigravity, confirm **虹桥烟雨** is enabled under **Customizations / Plugins**, and return to the chat home screen.

### Changelog

* **Persistent Widget Selection**: Added local preference persistence (`~/.gemini/config/agy-widget-active.json`) so restarting Antigravity always stays on your last selected widget instead of resetting.
* **Smart Popup Avoidance**: Optimized stacking order so the widget automatically fades out when wide `/` or `@` menus appear, while keeping animations running for compact menus like `+`.
* Renamed widget display name to **虹桥烟雨**.
* **Auto Widget Capsule Registration**: Added `window.__AGY_WIDGET_REGISTRY__` support to automatically register/unregister the widget in the input bar switcher capsule.

---

<a id="中文"></a>
## 中文

北宋工笔淡设色《虹桥烟雨》输入框动态挂件（垂柳、虹桥、漕船、仕女、放风筝小童与烟雨涟漪），轻量独立插件，支持搭配 **AGY Beautify** 使用。

### 安装

> **安装避坑提示**
> - **不要**把插件文件夹拖进聊天框让 Antigravity AI 帮你安装（AI 会按安全策略拒绝配置本地插件）。
> - 请将**完整仓库目录**（必须包含根目录的 `plugin.json` 和 `src/`，不要只拷贝 `sidecars` 子目录）放到插件目录后重启 Antigravity。
> - 已兼容 **Antigravity v2.40.0+** 及旧版（**v2.43.0+ 已原生自带调试端口，无需手动配置 `--remote-debugging-port=9222`**）；支持搭配 **AGY Beautify** 使用。

#### 方式一：终端一键克隆（推荐）

**macOS / Linux：**
```bash
git clone --depth 1 https://github.com/xuanx991/agy-qingming.git ~/.gemini/config/plugins/agy-qingming
```

**Windows（PowerShell）：**
```powershell
git clone --depth 1 https://github.com/xuanx991/agy-qingming.git "$env:USERPROFILE\.gemini\config\plugins\agy-qingming"
```

#### 方式二：手动下载 ZIP 安装

1. 点击右上角 **Code → Download ZIP** 下载并解压，将解压后的完整文件夹重命名为 `agy-qingming`。
2. 将 `agy-qingming` 放入 Antigravity 插件目录：
   - macOS / Linux：`~/.gemini/config/plugins/`
   - Windows：`%USERPROFILE%\.gemini\config\plugins\`
3. **完全退出并重启** Antigravity，在「自定义 / 插件」中确认 **虹桥烟雨** 已启用，返回对话主页即可看到效果。

### 更新日志

* **新增重启记忆上次挂件**：新增本地持久化记忆（`~/.gemini/config/agy-widget-active.json`），多挂件共存时退出重启 Antigravity 稳稳停留在上次选中的挂件，不再重置。
* **修复提示横幅遮挡与闪烁竖线**：新增输入框同级独立提示横幅（如 `Invalid Media` 警告条）精准避让（不误伤正常对话滚动视图）；改用 CSS `mask-image` 渐变修复水波层边缘偶发 1px 黑色竖线闪烁问题。
* **二级弹窗智能避让**：优化层叠顺序，输入 `/` 或 `@` 弹出宽幅菜单时挂件自动淡出让位不遮挡；点击 `+` 号等小菜单时动画保持正常播放。
* 修改名字为虹桥烟雨
* **挂件胶囊自动注册/注销**：新增全局挂件注册表（`window.__AGY_WIDGET_REGISTRY__`）支持，插件挂载或卸载时会自动在输入栏切换胶囊中添加或移除「虹桥烟雨」选项，无需手动维护列表。
