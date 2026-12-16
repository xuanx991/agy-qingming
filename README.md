# 清明上河图 · 虹桥烟雨

北宋工笔淡设色《清明上河图·虹桥烟雨》输入框动态挂件（垂柳、虹桥、漕船、仕女、放风筝小童与烟雨涟漪），轻量独立插件，支持搭配 **AGY Beautify** 使用。

## 安装

> **安装避坑提示**
> - **不要**把插件文件夹拖进聊天框让 Antigravity AI 帮你安装（AI 会按安全策略拒绝配置本地插件）。
> - 请将**完整仓库目录**（必须包含根目录的 `plugin.json` 和 `src/`，不要只拷贝 `sidecars` 子目录）放到插件目录后重启 Antigravity。
> - 已兼容 **Antigravity v2.40.0+** 及旧版；支持搭配 **AGY Beautify** 使用。

### 方式一：终端一键克隆（推荐）

**macOS / Linux：**
```bash
git clone --depth 1 https://github.com/xuanx991/agy-qingming.git ~/.gemini/config/plugins/agy-qingming
```

**Windows（PowerShell）：**
```powershell
git clone --depth 1 https://github.com/xuanx991/agy-qingming.git "$env:USERPROFILE\.gemini\config\plugins\agy-qingming"
```

### 方式二：手动下载 ZIP 安装

1. 点击右上角 **Code → Download ZIP** 下载并解压，将解压后的完整文件夹重命名为 `agy-qingming`。
2. 将 `agy-qingming` 放入 Antigravity 插件目录：
   - macOS / Linux：`~/.gemini/config/plugins/`
   - Windows：`%USERPROFILE%\.gemini\config\plugins\`
3. **完全退出并重启** Antigravity，在「自定义 / 插件」中确认 **清明上河图 · 虹桥烟雨** 已启用，返回对话主页即可看到效果。


## 更新日志

* **挂件胶囊自动注册/注销**：新增全局挂件注册表（`window.__AGY_WIDGET_REGISTRY__`）支持，插件挂载或卸载时会自动在输入栏切换胶囊中添加或移除「清明上河图」选项，无需手动维护列表。
