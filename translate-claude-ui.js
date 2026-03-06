// Claude Desktop 中文注释脚本 v3.5
// 不修改原文，在英文旁边显示中文注释（类似拼音标注）
(function() {
  'use strict';

  // 防止重复加载
  if (window.__claudeZhCN) return;
  window.__claudeZhCN = true;

  const dict = {
    // ==================== 顶部导航 ====================
    'Chat': '聊天',
    'Cowork': '协作',
    'Code': '代码',

    // ==================== 侧边栏 ====================
    'New chat': '新对话',
    'Search': '搜索',
    'Customize': '自定义',
    'Chats': '对话记录',
    'Projects': '项目',
    'Artifacts': '工件',
    'Starred': '已收藏',
    'Recents': '最近',
    'Untitled': '无标题',

    // ==================== 主界面/欢迎 ====================
    'How can I help you today?': '今天我能帮您什么？',
    'How can I help you?': '我能帮您什么？',
    'Good morning': '早上好',
    'Good afternoon': '下午好',
    'Good evening': '晚上好',
    'Learn': '学习',
    'Create': '创作',
    'Write': '写作',
    'Analyze': '分析',
    'Brainstorm': '头脑风暴',
    'From Drive': '从云盘',

    // ==================== 输入框弹出菜单 ====================
    'Add files or photos': '添加文件或图片',
    'Include project': '包含项目',
    'Add plugins...': '添加插件...',
    'Drive search': '云盘搜索',
    'Manage connectors': '管理连接器',

    // ==================== 设置菜单（弹出） ====================
    'Settings': '设置',
    'Language': '语言',
    'Get help': '获取帮助',
    'View all plans': '查看所有方案',
    'Get apps and extensions': '获取应用和扩展',
    'Gift Claude': '赠送 Claude',
    'Learn more': '了解更多',
    'Log out': '退出登录',

    // ==================== 设置 - 左侧导航 ====================
    'General': '通用',
    'Account': '账户',
    'Privacy': '隐私',
    'Billing': '账单',
    'Usage': '用量',
    'Capabilities': '能力',
    'Connectors': '连接器',
    'Extensions': '扩展',
    'Developer': '开发者',
    'Desktop app': '桌面应用',
    'Cowork settings': '协作设置',

    // ==================== 设置 - General 通用 ====================
    'Profile': '个人资料',
    'Full name': '姓名',
    'What best describes you?': '哪个最符合你？',
    'Select your work function': '选择你的工作职能',
    'Appearance': '外观',
    'Theme': '主题',
    'System': '跟随系统',
    'Light': '浅色',
    'Dark': '深色',

    // ==================== 设置 - Account 账户 ====================
    'Email': '邮箱',
    'Password': '密码',
    'Change password': '修改密码',
    'Delete account': '删除账户',
    'Log out of all devices': '退出所有设备',
    'To delete your account, please cancel your Claude Pro subscription first.': '要删除账户，请先取消你的 Claude Pro 订阅。',
    'Organization ID': '组织 ID',
    'Active sessions': '活跃会话',
    'Device': '设备',
    'Location': '位置',
    'Created': '已创建',
    'Current': '当前',
    'Current plan': '当前方案',
    'Max plan': 'Max 方案',
    'Pro plan': 'Pro 方案',
    'Free plan': '免费方案',
    'Upgrade': '升级',
    'Manage subscription': '管理订阅',
    'Adjust plan': '调整方案',
    '20x more usage than Pro': '用量是 Pro 的 20 倍',

    // ==================== 设置 - Privacy 隐私 ====================
    'Memory': '记忆',
    'Search and reference chats': '搜索和引用对话',
    'Allow Claude to search for relevant details in past chats.': '允许 Claude 在过去的对话中搜索相关细节。',
    'Generate memory from chat history': '从对话历史生成记忆',
    'Allow Claude to remember relevant context from your chats. Memory includes your entire chat history with Claude.': '允许 Claude 记住对话中的相关内容。记忆包含你与 Claude 的所有对话历史。',
    'Import memory from other AI providers': '从其他 AI 提供商导入记忆',
    'Start import': '开始导入',
    'Bring relevant context and data from another AI provider to Claude. We\'ll provide a prompt you can use to fetch the memory from your other account.': '将其他 AI 的上下文和数据导入 Claude。我们会提供一个提示词帮你获取其他账户的记忆。',
    'Clear memory': '清除记忆',
    'Manage memory': '管理记忆',
    'Data controls': '数据控制',
    'Chat history': '对话历史',
    'Training': '训练',
    'Improve Claude for everyone': '帮助改善 Claude',
    'Allow Anthropic to use your conversations to improve Claude. Your data will be anonymized and aggregated.': '允许 Anthropic 使用你的对话来改进 Claude。数据将匿名化和聚合处理。',

    // ==================== 设置 - Capabilities 能力 ====================
    'Tool access': '工具访问',
    'Tool access mode': '工具访问模式',
    'Controls how connector tools are loaded in new conversations.': '控制连接器工具在新对话中的加载方式。',
    'Auto': '自动',
    'Claude chooses for you.': 'Claude 为你自动选择。',
    'On demand': '按需',
    'Load when needed. More messages, lower accuracy': '需要时加载。消息更多，准确度较低',
    'Always available': '始终可用',
    'Ready from start. Fewer messages, better accuracy': '启动即就绪。消息更少，准确度更高',
    'Web search': '网页搜索',
    'Allow Claude to search the web for current information.': '允许 Claude 搜索网页获取最新信息。',
    'Computer use': '电脑操作',
    'Allow Claude to control your computer to complete tasks.': '允许 Claude 控制你的电脑来完成任务。',
    'Code execution': '代码执行',
    'Allow Claude to write and run code.': '允许 Claude 编写和运行代码。',
    'LaTeX rendering': 'LaTeX 渲染',
    'Render LaTeX math expressions in responses.': '在回复中渲染 LaTeX 数学表达式。',

    // Capabilities - Visuals 视觉
    'Visuals': '视觉',
    'Ask Claude to generate content like code snippets, text documents, or website designs, and Claude will create an Artifact that appears in a dedicated window alongside your conversation.': '让 Claude 生成代码片段、文本文档或网站设计等内容，Claude 会在对话旁的专用窗口中创建工件。',
    'AI-powered artifacts': 'AI 驱动的工件',
    'Create apps, prototypes, and interactive documents that use Claude inside the artifact.': '在工件中创建使用 Claude 的应用、原型和交互式文档。',

    // Capabilities - Code execution 代码执行
    'Code execution and file creation': '代码执行和文件创建',
    'Cloud code execution and file creation': '云端代码执行和文件创建',
    'Claude can execute code on a server and create and edit docs, spreadsheets, presentations, PDFs, and data reports.': 'Claude 可以在服务器上执行代码，创建和编辑文档、电子表格、演示文稿、PDF 和数据报告。',
    'Allow network egress': '允许网络出站',
    'Give Claude network access to install packages and libraries in order to perform advanced data analysis, custom visualizations, and specialized file processing.': '授予 Claude 网络访问权限以安装包和库，用于执行高级数据分析、自定义可视化和专业文件处理。',
    'Domain allowlist': '域名白名单',
    'Choose which domains the sandbox can access': '选择沙盒可以访问哪些域名',
    'Package managers only': '仅包管理器',
    'All domains': '所有域名',
    'Custom': '自定义',
    'View package manager domains': '查看包管理器域名',
    'Claude can access common package managers plus any additional domains you specify below.': 'Claude 可以访问常见的包管理器以及你在下方指定的额外域名。',
    'security risks': '安全风险',
    'Monitor chats closely as this comes with': '请密切关注对话，因为这会带来',

    // ==================== 设置 - Connectors 连接器 ====================
    'Connected': '已连接',
    'Not connected': '未连接',
    'Connect': '连接',
    'Disconnect': '断开',
    'Google Drive': 'Google 云端硬盘',
    'GitHub': 'GitHub 代码托管',
    'Claude in Chrome': 'Chrome 中的 Claude',
    'INCLUDED': '已包含',
    'Available connectors': '可用连接器',
    'Browse connectors': '浏览连接器',
    'Add custom connector': '添加自定义连接器',
    'Allow Claude to reference other apps and services for more context.': '允许 Claude 引用其他应用和服务以获取更多上下文。',
    'Connectors have moved to Customize. Head to the new Customize page to manage your skills and connectors.': '连接器已移至自定义页面。前往新的自定义页面管理你的技能和连接器。',
    'Go to Customize': '前往自定义',
    'Manage your integrations and connected services.': '管理你的集成和连接服务。',

    // ==================== 设置 - Extensions 扩展 ====================
    'Installed extensions': '已安装扩展',
    'Browse extensions': '浏览扩展',
    'No extensions installed': '未安装扩展',
    'Enable': '启用',
    'Disable': '禁用',

    // ==================== 设置 - Developer 开发者 ====================
    'API keys': 'API 密钥',
    'MCP Servers': 'MCP 服务器',
    'Edit Config': '编辑配置',
    'Manage your authorization tokens': '管理你的授权令牌',
    'Sharing settings': '分享设置',

    // ==================== 设置 - Claude Code ====================
    'Claude code desktop settings': 'Claude Code 桌面设置',
    'Allow bypass permissions mode': '允许跳过权限模式',
    'Bypass all permission checks and let Claude work uninterrupted. This works well for workflows like fixing lint errors or generating boilerplate code.': '跳过所有权限检查，让 Claude 不间断工作。适用于修复 lint 错误或生成样板代码等工作流。',
    'Letting Claude run arbitrary commands is risky and can result in data loss, system corruption, or data exfiltration (e.g., via prompt injection attacks).': '让 Claude 运行任意命令有风险，可能导致数据丢失、系统损坏或数据泄露（如通过提示注入攻击）。',
    'See best practices for safe usage': '查看安全使用的最佳实践',
    'Draw attention on notifications': '通知时吸引注意',
    'Bounce the dock icon or flash the taskbar when Claude needs your attention and the app is not focused.': '当 Claude 需要你注意且应用不在前台时，弹跳 Dock 图标或闪烁任务栏。',
    'Worktree location': '工作树位置',
    'Where to store git worktrees for isolated coding sessions': '存储 git 工作树（用于隔离编码会话）的位置',
    'Inside project': '项目内部',
    'Branch prefix': '分支前缀',
    'Prefix added to the beginning of every worktree branch name': '添加到每个工作树分支名称开头的前缀',
    'Claude can start dev servers, open a live preview, and verify code changes with screenshots, snapshots, and DOM inspection.': 'Claude 可以启动开发服务器、打开实时预览，并通过截图、快照和 DOM 检查来验证代码更改。',
    'Persist Preview sessions': '保留预览会话',
    'Save cookies, local storage, and login sessions for dev server previews.': '保存开发服务器预览的 Cookie、本地存储和登录会话。',
    'Data is stored per workspace and persists across app restarts. Turning this off clears all saved session data.': '数据按工作区存储并在应用重启后保留。关闭此项将清除所有已保存的会话数据。',

    // ==================== 设置 - Desktop app 桌面应用 ====================
    'General desktop settings': '通用桌面设置',
    'Run on startup': '开机自启',
    'Automatically start Claude when you log in to your computer': '登录电脑时自动启动 Claude',
    'Quick access shortcut': '快捷访问',
    'Message Claude from anywhere on your desktop': '在桌面任何位置向 Claude 发消息',
    'Voice shortcut': '语音快捷键',
    'Speak to Claude from anywhere on your desktop': '在桌面任何位置与 Claude 语音对话',
    'Menu bar': '菜单栏',
    'Show Claude in the menu bar': '在菜单栏显示 Claude',
    'Keep computer awake': '保持电脑唤醒',
    'Prevent your computer from sleeping while Claude is working': '当 Claude 工作时阻止电脑休眠',

    // ==================== 设置 - Billing 账单 ====================
    'Payment': '支付',
    'Payment method': '支付方式',
    'Add payment method': '添加支付方式',
    'Update': '更新',
    'Billing history': '账单历史',
    'Invoice': '发票',
    'Next billing date': '下次计费日期',
    'Current balance': '当前余额',
    'Auto-reload': '自动充值',
    'Automatically buy more extra usage when your balance is low': '余额不足时自动购买更多额外用量',
    'Buy more': '购买更多',
    'Turn on': '开启',
    'Turn off': '关闭',
    'Buy extra usage so people in your organization can keep using Claude if they hit a limit.': '购买额外用量，让组织中的人在达到限额后可以继续使用 Claude。',

    // ==================== 设置 - Usage 用量 ====================
    'Plan usage limits': '方案用量限制',
    'Current session': '当前会话',
    'Weekly limits': '每周限制',
    'Learn more about usage limits': '了解更多用量限制',
    'All models': '所有模型',
    'Sonnet only': '仅 Sonnet',
    'Extra usage': '额外用量',
    'Turn on extra usage to keep using Claude if you hit a limit.': '开启额外用量，在达到限额后继续使用 Claude。',
    'Messages sent': '已发送消息',
    'Messages remaining': '剩余消息',
    'Resets at': '重置时间',
    'Daily limit': '每日限额',
    'used': '已使用',
    'spent': '已花费',
    'Last updated': '上次更新',

    // ==================== Cowork 页面 ====================
    'New task': '新任务',
    'Scheduled': '已计划',
    'Work in a folder': '在文件夹中工作',
    "Let's knock something off your list": '让我们完成清单上的事',
    'Pick a task, any task': '选一个任务，随便哪个',
    'Optimize my week': '优化我的一周',
    'Organize my screenshots': '整理我的截图',
    'Find insights in files': '从文件中发现洞察',
    'Customize with plugins': '使用插件自定义',
    "Let's go": '开始',
    "These tasks run locally and aren't synced across devices": '这些任务在本地运行，不会跨设备同步',
    'Running': '运行中',
    'Completed': '已完成',
    'Failed': '失败',
    'Paused': '已暂停',
    'Queued': '排队中',
    'Stop': '停止',
    'Pause': '暂停',
    'Resume': '恢复',
    'View details': '查看详情',
    'Task completed': '任务完成',
    'Task failed': '任务失败',

    // ==================== 对话界面 ====================
    'Stop response': '停止回复',
    'Copy': '复制',
    'Retry': '重试',
    'Edit': '编辑',
    'Good response': '好的回复',
    'Bad response': '差的回复',
    'New conversation': '新对话',
    'Share': '分享',
    'Continue': '继续',
    'Thinking...': '思考中...',
    'Thinking': '思考中',
    'Responding': '回复中',
    'Analyzing': '分析中',
    'Searching': '搜索中',
    'Generating': '生成中',
    'Extended thinking': '深度思考',
    'View thinking': '查看思考过程',
    'Hide thinking': '隐藏思考过程',

    // ==================== 对话操作 ====================
    'Start new chat': '开始新对话',
    'Delete chat': '删除对话',
    'Rename': '重命名',
    'Rename chat': '重命名对话',
    'Archive': '归档',
    'Pin': '置顶',
    'Unpin': '取消置顶',
    'Star': '收藏',
    'Unstar': '取消收藏',
    'Share chat': '分享对话',
    'Copy link': '复制链接',

    // ==================== 模型选择 ====================
    'Sonnet 4.6': 'Sonnet 4.6',
    'Opus 4.6': 'Opus 4.6',
    'Haiku 4.5': 'Haiku 4.5',
    'Model': '模型',
    'Choose model': '选择模型',
    'Best for complex tasks': '适合复杂任务',
    'Best balance of speed and quality': '速度与质量的最佳平衡',
    'Fastest responses': '最快回复',

    // ==================== 通用按钮 ====================
    'Cancel': '取消',
    'Save': '保存',
    'Delete': '删除',
    'Confirm': '确认',
    'Close': '关闭',
    'Back': '返回',
    'Next': '下一步',
    'Done': '完成',
    'OK': '确定',
    'Yes': '是',
    'No': '否',
    'Submit': '提交',
    'Send': '发送',
    'Try again': '重试',
    'Reload': '重新加载',
    'Refresh': '刷新',
    'Apply': '应用',
    'Reset': '重置',
    'Clear': '清除',
    'Select': '选择',
    'Select all': '全选',
    'Remove': '移除',
    'Add': '添加',
    'On': '开',
    'Off': '关',
    'Enabled': '已启用',
    'Disabled': '已禁用',
    'Show more': '显示更多',
    'Show less': '显示更少',
    'See all': '查看全部',
    'View all': '查看全部',
    'Collapse': '收起',
    'Expand': '展开',

    // ==================== 文件相关 ====================
    'Attach a file': '附加文件',
    'Pasted Image': '粘贴的图片',
    'Upload': '上传',
    'Upload file': '上传文件',
    'Download': '下载',
    'Open file': '打开文件',
    'File': '文件',
    'Files': '文件',
    'Image': '图片',
    'Images': '图片',
    'Document': '文档',
    'Drag and drop': '拖放',
    'Browse files': '浏览文件',
    'Choose a file': '选择文件',

    // ==================== 错误/状态 ====================
    'Something went wrong': '出了点问题',
    'Network error': '网络错误',
    'Loading': '加载中',
    'Loading...': '加载中...',
    'Sending': '发送中',
    'Sending...': '发送中...',
    'Reconnecting': '重新连接中',
    'Reconnecting...': '重新连接中...',
    'Connection lost': '连接断开',
    'Please try again': '请重试',
    'An error occurred': '发生了错误',
    'Rate limited': '请求过于频繁',
    'Usage limit reached': '用量已达上限',
    'You\'ve reached your usage limit': '你已达到用量上限',
    'Upgrade to continue': '升级以继续使用',
    'Wait and try again': '等待后重试',

    // ==================== 项目相关 ====================
    'Create project': '创建项目',
    'Project name': '项目名称',
    'Description': '描述',
    'Add files': '添加文件',
    'Project instructions': '项目指令',
    'Add instructions': '添加指令',
    'Members': '成员',
    'Add members': '添加成员',
    'Owner': '所有者',
    'Shared with me': '与我共享',
    'My projects': '我的项目',

    // ==================== 对话输入框 ====================
    'Type a message': '输入消息',
    'Message Claude': '给 Claude 发消息',
    'Type your message here...': '在此输入消息...',
    'Attach': '附件',
    'Use a project': '使用项目',

    // ==================== 工件/Artifacts ====================
    'Preview': '预览',
    'Copy code': '复制代码',
    'Run': '运行',
    'Open in new tab': '在新标签页打开',
    'Download artifact': '下载工件',
    'Publish': '发布',
    'Published': '已发布',
    'Remix': '再创作',

    // ==================== 其他常见 ====================
    'Copied!': '已复制！',
    'Copied to clipboard': '已复制到剪贴板',
    'Feedback': '反馈',
    'Report': '举报',
    'Report a problem': '报告问题',
    'Help': '帮助',
    'About': '关于',
    'Version': '版本',
    'What\'s new': '新功能',
    'Terms of Service': '服务条款',
    'Privacy Policy': '隐私政策',
    'Sign in': '登录',
    'Sign up': '注册',
    'Sign out': '退出',
    'or': '或',
    'and': '和',
    'with': '使用',
    'for': '用于',
    'Manage': '管理',
    'Preferences': '偏好设置',
    'Notifications': '通知',
    'Updates': '更新',
    'Check for updates': '检查更新',
    'Up to date': '已是最新版',
    'Update available': '有可用更新',
    'Restart to update': '重启以更新',
    'Today': '今天',
    'Yesterday': '昨天',
    'Last 7 days': '最近 7 天',
    'Last 30 days': '最近 30 天',
    'Older': '更早',

    // ==================== 设置 - General 通用（补充） ====================
    'Claude can respond using': 'Claude 可以使用以下方式回复',
    'All tools': '所有工具',
    'Default tools only': '仅默认工具',
    'No tools': '无工具',
    'Language preference': '语言偏好',
    'Response language': '回复语言',
    'Match the language I write in': '匹配我的书写语言',
    'Always respond in English': '始终用英文回复',
    'Key bindings': '快捷键',
    'Enter to send': '回车发送',
    'Cmd+Enter to send': 'Cmd+回车发送',
    'Show keyboard shortcuts': '显示快捷键',

    // ==================== 设置 - Account 账户（补充）====================
    'Plan': '方案',
    'Your plan': '你的方案',
    'Plan details': '方案详情',
    'Manage plan': '管理方案',
    'Change plan': '更改方案',
    'Cancel plan': '取消方案',
    'Renew': '续订',
    'Expires': '到期',
    'Active': '生效中',
    'Team': '团队',
    'Team members': '团队成员',
    'Invite': '邀请',
    'Invite members': '邀请成员',
    'Admin': '管理员',
    'Member': '成员',
    'Pending': '待确认',
    'Role': '角色',

    // ==================== 设置 - Privacy 隐私（补充）====================
    'Delete all chats': '删除所有对话',
    'Export data': '导出数据',
    'Request data export': '请求导出数据',
    'Your data': '你的数据',
    'Data retention': '数据保留',
    'Delete my data': '删除我的数据',
    'This action cannot be undone': '此操作无法撤销',
    'Are you sure?': '确定吗？',
    'Enabled for your account': '已为你的账户启用',
    'Disabled for your account': '已为你的账户禁用',

    // ==================== 设置 - Capabilities 能力（补充）====================
    'Analysis tool': '分析工具',
    'Allow Claude to write and run JavaScript code for analysis and math.': '允许 Claude 编写和运行 JavaScript 代码进行分析和计算。',
    'Allow Claude to create and update artifacts.': '允许 Claude 创建和更新工件。',
    'Allow Claude to search the web': '允许 Claude 搜索网页',
    'Allow Claude to create images': '允许 Claude 创建图片',
    'Image generation': '图片生成',
    'Custom instructions': '自定义指令',
    'Set custom instructions for Claude': '为 Claude 设置自定义指令',
    'What would you like Claude to know about you?': '你希望 Claude 了解你什么？',
    'How would you like Claude to respond?': '你希望 Claude 如何回复？',

    // ==================== 设置 - Connectors 连接器（补充）====================
    'Integrations': '集成',
    'Configure': '配置',
    'Authorized': '已授权',
    'Revoke': '撤销授权',
    'Revoke access': '撤销访问权限',
    'Grant access': '授予访问权限',
    'Permissions': '权限',
    'Read access': '读取权限',
    'Write access': '写入权限',
    'Sync': '同步',
    'Last synced': '上次同步',
    'Syncing': '同步中',
    'Sync now': '立即同步',
    'Google Calendar': 'Google 日历',
    'Gmail': 'Gmail 邮箱',
    'Notion': 'Notion 笔记',
    'Slack': 'Slack 消息',
    'Zapier': 'Zapier 自动化',
    'Linear': 'Linear 项目管理',

    // ==================== 设置 - Extensions 扩展（补充）====================
    'Install': '安装',
    'Uninstall': '卸载',
    'Installed': '已安装',
    'Install extension': '安装扩展',
    'Extension settings': '扩展设置',
    'Permissions required': '需要权限',
    'This extension requires the following permissions:': '此扩展需要以下权限：',
    'Allow': '允许',
    'Deny': '拒绝',
    'Allowed': '已允许',
    'Blocked': '已阻止',

    // ==================== 设置 - Developer 开发者（补充）====================
    'Add MCP Server': '添加 MCP 服务器',
    'Server name': '服务器名称',
    'Server URL': '服务器地址',
    'Command': '命令',
    'Arguments': '参数',
    'Environment variables': '环境变量',
    'Test connection': '测试连接',
    'Connected successfully': '连接成功',
    'Connection failed': '连接失败',
    'Restart': '重启',
    'Logs': '日志',
    'View logs': '查看日志',
    'Clear logs': '清除日志',
    'Debug': '调试',
    'Debug mode': '调试模式',

    // ==================== 设置 - Desktop app 桌面应用（补充）====================
    'Keyboard shortcuts': '键盘快捷键',
    'Global shortcut': '全局快捷键',
    'Double-tap Option': '双击 Option 键',
    'Always on top': '窗口置顶',
    'Keep Claude window above other windows': '保持 Claude 窗口在其他窗口上方',
    'Proxy': '代理',
    'Proxy settings': '代理设置',
    'No proxy': '无代理',
    'System proxy': '系统代理',
    'Custom proxy': '自定义代理',
    'Network': '网络',
    'Network settings': '网络设置',

    // ==================== 设置 - Billing 账单（补充）====================
    'Invoices': '发票',
    'View invoice': '查看发票',
    'Download invoice': '下载发票',
    'Amount': '金额',
    'Date': '日期',
    'Status': '状态',
    'Paid': '已支付',
    'Unpaid': '未支付',
    'Overdue': '逾期',
    'Payment failed': '支付失败',
    'Update payment method': '更新支付方式',
    'Credit card': '信用卡',
    'Add card': '添加银行卡',

    // ==================== 设置 - Usage 用量（补充）====================
    'Current period': '当前周期',
    'Period': '周期',
    'Total messages': '总消息数',
    'Remaining': '剩余',
    'Used': '已使用',
    'Limit': '限额',
    'Reset': '重置',
    'Resets': '重置',
    'per day': '每天',
    'per month': '每月',
    'messages': '条消息',
    'tokens': '令牌',

    // ==================== Cowork 页面（补充）====================
    'Active tasks': '活跃任务',
    'All tasks': '所有任务',
    'No tasks yet': '暂无任务',
    'Create a task': '创建任务',
    'Task name': '任务名称',
    'Enter task description': '输入任务描述',
    'Working': '工作中',
    'Idle': '空闲',
    'Processing': '处理中',
    'Waiting': '等待中',
    'Error': '错误',
    'Cancel task': '取消任务',
    'Retry task': '重试任务',
    'Delete task': '删除任务',
    'Schedule': '计划',
    'Schedule task': '计划任务',
    'Run now': '立即运行',
    'Run daily': '每日运行',
    'Run weekly': '每周运行',
    'Plugins': '插件',
    'Browse plugins': '浏览插件',
    'Installed plugins': '已安装插件',
    'Output': '输出',
    'Result': '结果',
    'Results': '结果',
    'Progress': '进度',
    'Duration': '耗时',
    'Started': '已开始',
    'Finished': '已完成',

    // ==================== 对话界面（补充）====================
    'Regenerate': '重新生成',
    'Regenerate response': '重新生成回复',
    'Show original': '显示原文',
    'Translate': '翻译',
    'Summarize': '总结',
    'Explain': '解释',
    'Simplify': '简化',
    'Make shorter': '缩短',
    'Make longer': '加长',
    'Fix grammar': '修正语法',
    'Improve writing': '改进文笔',
    'Change tone': '更改语气',
    'More formal': '更正式',
    'More casual': '更随意',
    'Claude is thinking': 'Claude 正在思考',
    'Claude is responding': 'Claude 正在回复',
    'Claude is searching the web': 'Claude 正在搜索网页',
    'Claude is writing code': 'Claude 正在写代码',
    'Claude is analyzing': 'Claude 正在分析',
    'Claude is creating': 'Claude 正在创建',
    'seconds': '秒',
    'Thinking for': '已思考',
    'Message limit reached': '消息限额已达',
    'Start a new chat to continue': '开始新对话以继续',
    'This conversation is read-only': '此对话为只读',

    // ==================== 对话 - 消息反馈 ====================
    'Why was this bad?': '为什么这个回复不好？',
    'Harmful or unsafe': '有害或不安全',
    'Not helpful': '没有帮助',
    'Incorrect': '不正确',
    'Other': '其他',
    'Tell us more': '告诉我们更多',
    'Submit feedback': '提交反馈',
    'Thanks for your feedback': '感谢你的反馈',
    'Thank you for your feedback!': '感谢你的反馈！',

    // ==================== 对话 - 分享 ====================
    'Share this chat': '分享此对话',
    'Anyone with the link can view': '任何有链接的人都可以查看',
    'Create link': '创建链接',
    'Link created': '链接已创建',
    'Copy link to clipboard': '复制链接到剪贴板',
    'Delete shared link': '删除分享链接',
    'Shared': '已分享',

    // ==================== 项目相关（补充）====================
    'Project settings': '项目设置',
    'Edit project': '编辑项目',
    'Delete project': '删除项目',
    'Leave project': '退出项目',
    'Project files': '项目文件',
    'Add project files': '添加项目文件',
    'Remove file': '移除文件',
    'Custom instructions for this project': '此项目的自定义指令',
    'Set instructions': '设置指令',
    'No files added yet': '尚未添加文件',
    'No instructions set': '未设置指令',
    'Start a chat in this project': '在此项目中开始对话',
    'Recent chats': '最近对话',
    'All chats': '所有对话',
    'No chats yet': '暂无对话',

    // ==================== 工件/Artifacts（补充）====================
    'Create artifact': '创建工件',
    'Edit artifact': '编辑工件',
    'Delete artifact': '删除工件',
    'Artifact': '工件',
    'Text': '文本',
    'Markdown': 'Markdown 文档',
    'HTML': 'HTML 网页',
    'SVG': 'SVG 图形',
    'Mermaid': 'Mermaid 图表',
    'React': 'React 组件',
    'Copy to clipboard': '复制到剪贴板',
    'Open': '打开',
    'Fullscreen': '全屏',
    'Exit fullscreen': '退出全屏',

    // ==================== 搜索 ====================
    'Search chats': '搜索对话',
    'Search projects': '搜索项目',
    'Search results': '搜索结果',
    'No results found': '未找到结果',
    'No results': '无结果',
    'Clear search': '清除搜索',
    'Filter': '筛选',
    'Sort by': '排序',
    'Newest first': '最新优先',
    'Oldest first': '最早优先',
    'Alphabetical': '按字母排序',

    // ==================== 自定义/Customize（补充）====================
    'Custom style': '自定义风格',
    'Communication style': '沟通风格',
    'Preferred name': '首选称呼',
    'What should Claude call you?': 'Claude 应该怎么称呼你？',
    'Context about you': '关于你的信息',
    'Tell Claude about yourself': '告诉 Claude 关于你自己',
    'Response format': '回复格式',
    'Concise': '简洁',
    'Detailed': '详细',
    'Formal': '正式',
    'Casual': '随意',
    'Technical': '技术性',
    'Creative': '创意性',
    'Instructions': '指令',
    'Enabled features': '已启用功能',
    'Disabled features': '已禁用功能',

    // ==================== 对话框/弹窗 ====================
    'Are you sure you want to delete this?': '确定要删除吗？',
    'This action cannot be undone.': '此操作无法撤销。',
    'Discard changes': '放弃更改',
    'Discard': '放弃',
    'Keep editing': '继续编辑',
    'Unsaved changes': '未保存的更改',
    'You have unsaved changes. Do you want to save them?': '你有未保存的更改。要保存吗？',
    "Don't save": '不保存',
    'Save changes': '保存更改',
    'Leave without saving': '不保存离开',

    // ==================== 键盘快捷键提示 ====================
    'Keyboard shortcuts': '键盘快捷键',
    'New Chat': '新对话',
    'Focus chat input': '聚焦输入框',
    'Toggle sidebar': '切换侧边栏',
    'Search chats...': '搜索对话...',
    'Quick actions': '快捷操作',

    // ==================== 网页搜索相关 ====================
    'Searching the web': '正在搜索网页',
    'Search results from the web': '来自网页的搜索结果',
    'Sources': '来源',
    'View source': '查看来源',
    'Web results': '网页结果',
    'Cited sources': '引用来源',

    // ==================== Code 页面 ====================
    'Code editor': '代码编辑器',
    'Terminal': '终端',
    'Console': '控制台',
    'Output': '输出',
    'Run code': '运行代码',
    'Stop execution': '停止执行',
    'Clear output': '清除输出',
    'Copy output': '复制输出',
    'Save file': '保存文件',
    'New file': '新建文件',
    'Open folder': '打开文件夹',
    'File explorer': '文件浏览器',

    // ==================== 常见英文短语 ====================
    'Loading more': '加载更多',
    'Load more': '加载更多',
    'End of list': '列表末尾',
    'No more items': '没有更多了',
    'Scroll to top': '滚动到顶部',
    'Scroll to bottom': '滚动到底部',
    'Copied': '已复制',
    'Saved': '已保存',
    'Deleted': '已删除',
    'Updated': '已更新',
    'Created': '已创建',
    'Modified': '已修改',
    'just now': '刚刚',
    'a moment ago': '片刻前',
    'a minute ago': '一分钟前',
    'an hour ago': '一小时前',
    'a day ago': '一天前',
    'Optional': '可选',
    'Required': '必填',
    'Characters remaining': '剩余字符数',
    'Maximum length reached': '已达最大长度',
    'Invalid input': '输入无效',
    'Please enter a valid email': '请输入有效邮箱',
    'This field is required': '此项必填',

    // ==================== 模型/功能描述 ====================
    'Extended thinking': '深度思考',
    'Extended thinking enabled': '深度思考已启用',
    'Extended thinking disabled': '深度思考已禁用',
    'Recommended': '推荐',
    'Most capable': '最强能力',
    'Fast and efficient': '快速高效',
    'Balance of speed and intelligence': '速度与智能的平衡',
    'Max context': '最大上下文',
    'Tokens per message': '每条消息令牌数',

    // ==================== Max 功能 ====================
    'Research': '研究',
    'Deep research': '深度研究',
    'Scheduled tasks': '定时任务',
    'Priority access': '优先访问',
    'Higher limits': '更高限额',
    'Early access': '抢先体验',
    'New features': '新功能',

    // ==================== 底部/页脚 ====================
    'Pricing': '定价',
    'API': 'API 接口',
    'Documentation': '文档',
    'Support': '支持',
    'Blog': '博客',
    'Careers': '招聘',
    'Company': '公司',
    'Safety': '安全',
    'News': '新闻',
  };

  // ========== 注入 CSS 样式 ==========
  const style = document.createElement('style');
  style.textContent = `
    /* 中文注释样式 - 统一内联显示 */
    [data-zh]::after {
      content: ' ' attr(data-zh);
      font-size: 10px;
      color: #9b8b75;
      font-weight: normal;
      pointer-events: none;
      margin-left: 2px;
      letter-spacing: 0.3px;
    }
  `;
  document.head.appendChild(style);

  // ========== 注释逻辑 ==========

  function annotateElement(el, zhText) {
    // 已注释过则跳过
    if (el.hasAttribute('data-zh')) return;
    el.setAttribute('data-zh', zhText);
  }

  // 扫描并注释
  function annotateAll(root) {
    if (!root || !root.nodeType) return;

    const walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_TEXT,
      null,
      false
    );

    let node;
    while (node = walker.nextNode()) {
      const text = node.textContent;
      if (!text || !text.trim()) continue;

      const trimmed = text.trim();

      // 跳过已经是中文的内容
      if (/^[\u4e00-\u9fff]/.test(trimmed)) continue;

      // 查找翻译
      if (dict[trimmed]) {
        const parent = node.parentElement;
        if (parent) {
          annotateElement(parent, dict[trimmed]);
        }
      }
    }

    // 翻译 placeholder 和 title/aria-label（这些不受 React 管理）
    const elements = root.querySelectorAll ? root.querySelectorAll('[placeholder], [title], [aria-label]') : [];
    elements.forEach(el => {
      ['placeholder', 'title', 'aria-label'].forEach(attr => {
        const val = el.getAttribute(attr);
        if (val && dict[val.trim()]) {
          el.setAttribute(attr, val.trim() + ' (' + dict[val.trim()] + ')');
        }
      });
    });
  }

  // ========== 防抖调度 ==========
  let timer = null;

  function scheduleAnnotation() {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      requestAnimationFrame(() => {
        try {
          annotateAll(document.body);
        } catch(e) {
          // 忽略错误
        }
      });
    }, 500);
  }

  // 初始注释（等 React 完全渲染）
  setTimeout(() => annotateAll(document.body), 2000);

  // 监听 DOM 变化
  const observer = new MutationObserver(() => {
    scheduleAnnotation();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });

  console.log('Claude 中文注释脚本 v3.5 已加载，词条数：' + Object.keys(dict).length);
})();
