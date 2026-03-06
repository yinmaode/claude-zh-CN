#!/bin/bash
# ============================================================
# Claude Desktop 中文翻译注入器
# ============================================================

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
JS_FILE="$SCRIPT_DIR/translate-claude-ui.js"

echo ""
echo "========================================="
echo "   Claude Desktop 中文翻译注入器"
echo "========================================="
echo ""

# 检查翻译脚本是否存在
if [ ! -f "$JS_FILE" ]; then
    echo "错误：找不到 translate-claude-ui.js"
    read -p "按回车键退出..."
    exit 1
fi

# 确保 DevTools 已启用
DEV_SETTINGS="$HOME/Library/Application Support/Claude/developer_settings.json"
mkdir -p "$(dirname "$DEV_SETTINGS")"
if [ ! -f "$DEV_SETTINGS" ] || ! grep -q '"allowDevTools"' "$DEV_SETTINGS"; then
    echo '{"allowDevTools": true}' > "$DEV_SETTINGS"
fi

# 确保 self-xss 警告已关闭
PREFS_FILE="$HOME/Library/Application Support/Claude/Preferences"
if [ -f "$PREFS_FILE" ]; then
    python3 -c "
import json
with open('$PREFS_FILE', 'r') as f:
    d = json.load(f)
prefs = d.setdefault('electron', {}).setdefault('devtools', {}).setdefault('preferences', {})
changed = False
if prefs.get('disable-self-xss-warning') != 'true':
    prefs['disable-self-xss-warning'] = 'true'
    changed = True
if prefs.get('panel-selected-tab') != '\"console\"':
    prefs['panel-selected-tab'] = '\"console\"'
    changed = True
if changed:
    with open('$PREFS_FILE', 'w') as f:
        json.dump(d, f, indent=2)
" 2>/dev/null
fi

# 将翻译脚本复制到剪贴板
cat "$JS_FILE" | pbcopy

# 检查 Claude 是否在运行
if ! pgrep -x "Claude" > /dev/null 2>&1; then
    echo "请先打开 Claude，然后重新运行此脚本"
    echo ""
    exit 1
fi

# 打开 DevTools
osascript <<'APPLESCRIPT'
tell application "Claude" to activate
delay 1
tell application "System Events"
    tell process "Claude"
        set frontmost to true
        delay 0.3
        keystroke "i" using {command down, option down}
    end tell
end tell
APPLESCRIPT

echo ""
echo "翻译脚本已复制到剪贴板，DevTools 已打开。"
echo ""
echo "请在 DevTools 的 Console 中操作："
echo "  1. 按 Command+V  粘贴脚本"
echo "  2. 按 回车        执行脚本"
echo "  3. 按 Command+Option+I 关闭 DevTools"
echo ""
