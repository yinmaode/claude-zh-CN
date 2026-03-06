# Claude Desktop 中文注释插件 (claude-zh-CN)

在 Claude Desktop macOS 客户端的英文界面旁边显示中文注释，帮助中文用户理解每个按钮和功能的含义。

**不修改 Claude 应用本身**，不替换英文原文，不影响任何功能。

## 效果预览

英文原文保留，中文小字标注在旁边，类似给汉字标拼音：

> Chat `聊天`　Cowork `协作`　Code `代码`
>
> Settings `设置` → Privacy `隐私` → Memory `记忆`

覆盖 **700+** 条翻译，包括导航、设置全部子页面、对话、Cowork、账单、用量等几乎所有界面。

## 系统要求

- macOS 12+
- Claude Desktop（从 [claude.ai/download](https://claude.ai/download) 下载）

---

## 使用方法

### 1. 下载本项目

```bash
git clone https://github.com/yinmaode/claude-zh-CN.git ~/claude-zh-CN
```

### 2. 打开 Claude Desktop

正常打开 Claude，等界面完全加载。

### 3. 运行注入脚本

打开 **终端**（Terminal.app），粘贴运行：

```bash
bash ~/claude-zh-CN/launch-claude-cn.command
```

脚本会自动将翻译代码复制到剪贴板，并打开 DevTools 开发者工具。

### 4. 粘贴执行（3 个按键搞定）

在弹出的 DevTools 窗口的 Console（控制台）中：

| 步骤 | 按键 | 作用 |
|------|------|------|
| 1 | `Command + V` | 粘贴翻译脚本 |
| 2 | `回车` | 执行脚本 |
| 3 | `Command + Option + I` | 关闭 DevTools |

看到界面出现中文注释即成功！

### 5. 每次重启 Claude 后

重复第 2 ~ 4 步即可。脚本注入一次，在 Claude 关闭前一直有效。

> **提示**：如果注入不生效，请完全退出 Claude（Command+Q）后重新打开，再运行脚本。

---

## 纯手动操作（不用脚本）

如果你不想用终端命令，也可以完全手动操作：

1. 创建文件 `~/Library/Application Support/Claude/developer_settings.json`，内容为：
   ```json
   {"allowDevTools": true}
   ```

2. 打开 Claude Desktop

3. 按 `Command + Option + I` 打开开发者工具

4. 在 Console（控制台）中首次使用需输入 `allow pasting` 并按回车

5. 将 `translate-claude-ui.js` 的全部内容复制粘贴到控制台，按回车执行

6. 按 `Command + Option + I` 关闭开发者工具

---

## 翻译覆盖范围

| 区域 | 示例 |
|------|------|
| 顶部导航 | Chat、Cowork、Code |
| 侧边栏 | New chat、Search、Projects、Artifacts、Starred、Recents |
| 主界面 | How can I help you today?、Learn、Create、Write |
| 输入框菜单 | Add files or photos、Include project、Add plugins |
| 设置 - 通用 | Profile、Appearance、Theme |
| 设置 - 账户 | Active sessions、Organization ID、Delete account |
| 设置 - 隐私 | Memory、Search and reference chats、Data controls |
| 设置 - 账单 | Payment、Current balance、Auto-reload |
| 设置 - 用量 | Plan usage limits、Weekly limits、Extra usage |
| 设置 - 能力 | Tool access、Web search、Code execution、Visuals |
| 设置 - 连接器 | Google Drive、GitHub、Add custom connector |
| 设置 - Claude Code | Allow bypass permissions mode、Worktree location、Preview |
| 设置 - 扩展 | Installed extensions、Browse extensions |
| 设置 - 开发者 | MCP Servers、Edit Config、Manage authorization tokens |
| 设置 - 桌面应用 | Run on startup、Quick access shortcut、Menu bar |
| Cowork 页面 | New task、Scheduled、Running、Completed、Plugins |
| 对话界面 | Copy、Retry、Edit、Thinking、Extended thinking |
| 通用按钮 | Cancel、Save、Delete、Confirm、Close、Back、Next |
| 错误/状态 | Something went wrong、Loading、Rate limited |

---

## 文件说明

```
claude-zh-CN/
  README.md                 — 本文档
  launch-claude-cn.command  — 注入辅助脚本（终端运行）
  translate-claude-ui.js    — 翻译词典 + 注释逻辑（核心文件）
  inject.py                 — CDP 注入工具（备用方案）
```

## 添加/修改翻译

编辑 `translate-claude-ui.js` 中的 `dict` 对象即可：

```javascript
const dict = {
  'English text': '中文注释',
  // ...
};
```

保存后重新注入即可生效。欢迎提交 PR 补充词条！

## 原理

Claude Desktop 基于 Electron，加载 claude.ai 的 Web 界面。本项目通过 DevTools Console 注入 JavaScript，利用 `MutationObserver` 监听页面变化，在匹配的英文元素上添加 `data-zh` 属性，通过 CSS `::after` 伪元素显示中文注释。**不替换英文原文**，避免 React 渲染冲突。

## 已知限制

- 每次重启 Claude 需要重新注入
- macOS 原生菜单栏（屏幕最顶部）仍为英文
- Claude 界面更新后可能需要更新词典

## 免责声明

本项目为非官方社区工具，与 Anthropic 无关。仅供学习参考。

## License

MIT
