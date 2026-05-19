export type LessonSection = {
  id: string;
  title: string;
  eyebrow: string;
  summary: string;
  illustration: string;
  checkpoints: string[];
};

export type ScreenshotGuide = {
  title: string;
  image: string;
  note: string;
};

export type RiskCard = {
  level: string;
  title: string;
  description: string;
  prompt: string;
};

export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

export const memoryHooks = [
  "左边找入口，中间说需求，右边看结果。",
  "插件是能力包，连接器是接账号，Skill 是工作流说明书，MCP 是接工具的通道。",
  "看不懂权限，就先问清楚风险，不要机械地点允许。",
];

export const lessonSections: LessonSection[] = [
  {
    id: "workbench",
    title: "Codex App 是一个 AI 工作台",
    eyebrow: "第 1 步",
    summary:
      "它不是只会聊天的窗口，而是能把对话、文件、工具、预览和结果放在同一个工作现场里。",
    illustration: "assets/illustrations/01-workbench-overview.png",
    checkpoints: [
      "普通 ChatGPT 更像问答助手，Codex App 更像能做事的工作台。",
      "你要先分清：它是在聊天、读本地文件、调用工具，还是准备交付产物。",
      "第一次使用只需要记住：先低风险熟悉，再逐步开放能力。",
    ],
  },
  {
    id: "layout",
    title: "先看懂三块区域",
    eyebrow: "第 2 步",
    summary:
      "左侧负责找入口，中间负责下任务，右侧负责看结果。先理解布局，再研究按钮。",
    illustration: "assets/illustrations/02-three-panel-model.png",
    checkpoints: [
      "左侧：新对话、搜索、项目、插件、自动化。",
      "中间：用自然语言说目标、补充约束、追问过程。",
      "右侧：检查网页、图片、文档、文件变化和来源。",
    ],
  },
  {
    id: "tools",
    title: "别被插件、Skill、MCP 吓到",
    eyebrow: "第 3 步",
    summary:
      "这些名词本质上都是给 Codex 扩展能力。小白先知道它们分别解决什么问题。",
    illustration: "assets/illustrations/03-plugins-connectors-skills-mcp.png",
    checkpoints: [
      "Plugin：给 Codex 增加一个能力包。",
      "Connector：连接外部账号或服务。",
      "Skill：固定工作流说明书。",
      "MCP：让外部工具接入 Codex 的通道。",
    ],
  },
  {
    id: "automation",
    title: "自动化是定时做事，不是随便托管",
    eyebrow: "第 4 步",
    summary:
      "自动化适合日报、周报、稍后提醒和定期检查，但要写清执行对象、输出格式和禁止动作。",
    illustration: "assets/illustrations/04-automation-calendar.png",
    checkpoints: [
      "说清楚什么时候执行。",
      "说清楚读取哪里、输出到哪里。",
      "说清楚不要删除、不要发布、不要改账号设置。",
    ],
  },
  {
    id: "permissions",
    title: "权限确认是最重要的安全课",
    eyebrow: "第 5 步",
    summary:
      "Codex 能做事，所以权限越大，越要慢一点。看不懂权限时，先让它解释作用和风险。",
    illustration: "assets/illustrations/05-permission-ladder.png",
    checkpoints: [
      "聊天通常最低风险。",
      "文件访问要核对路径是不是当前项目。",
      "Git、浏览器、电脑操控、第三方账号都要明确边界。",
    ],
  },
  {
    id: "roadmap",
    title: "第一次上手按低风险路线走",
    eyebrow: "第 6 步",
    summary:
      "不要第一天就改真实项目。先普通对话，再看设置，再建一个干净演示文件夹。",
    illustration: "assets/illustrations/06-beginner-roadmap.png",
    checkpoints: [
      "新建普通对话，问一个低风险问题。",
      "设置页先看懂，不急着改。",
      "用空文件夹练习只读总结，再尝试生成 Markdown。",
    ],
  },
  {
    id: "git",
    title: "Git 是项目的时间机器",
    eyebrow: "第 7 步",
    summary:
      "非程序员不用一开始掌握所有 Git 命令，但要会看它改了什么、能否回退、是否需要提交。",
    illustration: "assets/illustrations/07-git-time-machine.png",
    checkpoints: [
      "先让 Codex 按文件解释 diff。",
      "不要把看不懂的改动直接提交。",
      "提交、推送、开 PR 都属于需要明确确认的动作。",
    ],
  },
  {
    id: "practice",
    title: "完成一个干净演示项目",
    eyebrow: "第 8 步",
    summary:
      "最好的入门不是背按钮，而是在低风险文件夹里完成一个可检查的小任务。",
    illustration: "assets/illustrations/08-clean-demo-project.png",
    checkpoints: [
      "准备一个空文件夹和一个 test.md。",
      "先要求只读总结，不修改任何文件。",
      "再让它生成一个小文档，并要求说明修改了什么。",
    ],
  },
];

export const screenshotGuides: ScreenshotGuide[] = [
  {
    title: "主界面",
    image: "assets/screenshots/original-12-2051866415389622273.jpg",
    note: "先看整体布局，不急着记每个按钮。",
  },
  {
    title: "左侧导航",
    image: "assets/screenshots/original-13-2051866722823770113.jpg",
    note: "找入口、找项目、找历史对话，从这里开始。",
  },
  {
    title: "插件页",
    image: "assets/screenshots/original-15-2051867669616631808.jpg",
    note: "等你明确要连接哪个工具，再考虑插件和连接器。",
  },
  {
    title: "自动化",
    image: "assets/screenshots/original-10-2051864871109808128.jpg",
    note: "适合定时检查、日报、稍后继续，但任务描述要非常具体。",
  },
  {
    title: "结果区",
    image: "assets/screenshots/original-16-2051867843969585152.jpg",
    note: "这里是 Codex 交作业的地方，要认真检查产物。",
  },
  {
    title: "Git 设置",
    image: "assets/screenshots/original-04-2051864521661403136.jpg",
    note: "把 Git 先理解为项目时间机器，提交前要看懂改动。",
  },
];

export const riskCards: RiskCard[] = [
  {
    level: "低",
    title: "普通聊天",
    description: "只解释概念、写提纲、做低风险问答。",
    prompt: "请用小白能听懂的话解释这个概念，不要读取或修改任何文件。",
  },
  {
    level: "中",
    title: "文件读取",
    description: "Codex 需要访问某个本地文件夹。",
    prompt: "请只读取这个文件夹并总结文件列表，不要修改任何文件。",
  },
  {
    level: "高",
    title: "文件修改或命令",
    description: "可能改动项目、安装依赖或运行脚本。",
    prompt: "修改前先说明会改哪些文件、为什么需要改、如何验证。",
  },
  {
    level: "很高",
    title: "账号、Git、发布、电脑操控",
    description: "可能连接外部服务、推送代码、发布内容或操作 App。",
    prompt: "这个动作会影响哪里？有没有更低风险做法？请等我确认后再执行。",
  },
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: "layout",
    question: "第一次打开 Codex App 最应该先记住哪句话？",
    options: [
      "左边找入口，中间说需求，右边看结果。",
      "看到按钮就全部点一遍。",
      "先改所有高级设置。",
    ],
    answer: 0,
    explanation:
      "先建立三块区域的心智模型，能明显降低第一次使用的混乱感。",
  },
  {
    id: "plugin",
    question: "“插件”对小白来说最像什么？",
    options: ["能力包", "密码管理器", "删除工具"],
    answer: 0,
    explanation: "插件给 Codex 增加能力；连接器才更接近外部账号连接。",
  },
  {
    id: "skill",
    question: "Skill 更接近下面哪一种东西？",
    options: ["固定工作流说明书", "电脑硬盘", "浏览器收藏夹"],
    answer: 0,
    explanation:
      "Skill 通常描述一套稳定做法，让 Codex 在类似任务里按同样规则工作。",
  },
  {
    id: "permission",
    question: "看不懂权限确认时，最稳的做法是什么？",
    options: [
      "先让 Codex 解释这个权限会做什么和有什么风险。",
      "直接点允许，反正 AI 会判断。",
      "关闭电脑。",
    ],
    answer: 0,
    explanation:
      "权限是 Codex App 的安全核心。看不懂时先问清楚，比盲点更稳。",
  },
  {
    id: "automation",
    question: "写自动化任务时，下面哪项最重要？",
    options: [
      "写清楚执行对象、输出格式和不要做什么。",
      "越短越好，只写“帮我看看”。",
      "让它自动决定是否发布。",
    ],
    answer: 0,
    explanation:
      "自动化需要边界。对象、输出、禁止动作越清楚，跑偏概率越低。",
  },
  {
    id: "git",
    question: "非程序员可以先把 Git 理解成什么？",
    options: ["项目的时间机器", "聊天软件", "图片压缩器"],
    answer: 0,
    explanation:
      "Git 记录项目变化。你至少要知道改了什么、能否回退、是否要提交。",
  },
  {
    id: "first-task",
    question: "第一次做文件任务，应该优先选择什么材料？",
    options: ["干净演示文件夹", "重要工作目录", "包含隐私资料的下载文件夹"],
    answer: 0,
    explanation:
      "新手先在低风险演示文件夹里练习，确认理解流程后再碰真实项目。",
  },
  {
    id: "result",
    question: "右侧结果区主要用来做什么？",
    options: ["检查 Codex 交付的产物、来源或文件变化", "输入账号密码", "替代系统设置"],
    answer: 0,
    explanation:
      "中间对话告诉你过程，右侧结果区让你检查真正生成了什么。",
  },
];
