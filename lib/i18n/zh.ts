import type { Dict } from "@/lib/i18n/en";

export const zh: Dict = {
  nav: { home: "首页", games: "我们的游戏", guides: "指南", tv: "YouTube", about: "关于我们", contact: "联系" },
  ui: {
    dark: "深色模式", light: "浅色模式",
    language: "语言", start: "开始", play: "玩", surprise: "给我惊喜", off: "关闭系统",
    off1: "现在可以安全地", off2: "关闭计算机了。", off3: "或者点击继续玩",
    minimize: "最小化到桌面", maximize: "最大化窗口", restore: "还原窗口", close: "关闭窗口",
    full: "全屏", pause: "暂停背景视频", resume: "播放背景视频", command: "命令",
    instagram: "在 Instagram 关注我们", youtube: "订阅 YouTube 频道",
  },
  gate: { choose: "请选择要浏览的网站版本", institutional: "官方版", pixeleet: "pixeleet 版", change: "切换版本", more: "继续阅读" },
  land: {
    tagline: "从九十年代初走来的玩家俱乐部。献给还记得那个更有活力的互联网、那些没有战斗通行证的游戏的人。",
    enter: "进入 Society", help: "输入名称并按回车：", bad: "错误的命令或文件名。请输入 help。",
    opening: "正在打开", welcome: "欢迎回来。", popup: "这可是你要的。",
  },
  home: {
    intro: "这里是 The Pixeleet Society 的首页，一个从九十年代初走来的玩家俱乐部。这里有我们的文章、我们做的游戏，还有让老主机重新开机的指南。慢慢逛。",
    articles: "文章", rest: "还有这些", recent: "最近的文章", count: "文章" },
  games: {
    article: "阅读文章", shots: "游戏截图",
    intro: "选一台街机，投币，开玩。游戏币我们请。", previous: "上一个游戏", next: "下一个游戏",
    beta: "测试版", betaText: "我们的游戏都还处于测试阶段，会持续更新。你的反馈很重要：告诉我们哪里好玩、哪里出错、还缺什么。", feedback: "留下反馈",
    title: "我们的游戏", now: "立即开玩", itch: "itch.io 页面", soon: "即将推出", loading: "正在加载", launch: "启动游戏",
    count: "游戏", enlarge: "放大图片", size: "下载大小", controls: "操作", genre: "类型", characters: "角色", languages: "语言",
  },
  tv: {
    title: "Pixeleet TV", intro: "老游戏，安静地玩。从架子上挑一盒吧。", ident: "从架子上选一款游戏",
    shelf: "架子上的游戏", watch: "在 YouTube 观看", prev: "上一个频道", next: "下一个频道", play: "播放", count: "视频",
  },
  about: {
    title: "在社交平台上找不到位置的俱乐部",
    p1: "The Pixeleet Society 是一个玩家俱乐部，从九十年代初活跃至今。在今天的平台上，我们找不到自己的位置：那里一切都很相似，一划而过，什么也留不下。",
    p2: "我们记忆中的互联网是另一个地方：更美好、更有活力、充满新点子。每个网站都是一个独立的世界，由某个想试一试的人亲手做成。它与今天的千篇一律毫无关系。",
    p3: "我们眷恋一种几乎已经消失的游戏方式。如今到处都是战斗通行证和付费 DLC，玩的精神却在半路丢失了。我们把它留在这里。",
    link: "试玩我们的游戏",
    props: [["类型", "玩家俱乐部"], ["活跃始于", "九十年代初"], ["动力来源", "热情"], ["程序员", "0"], ["战斗通行证", "0"]],
    beliefs: [
      ["互联网曾是一个地方", "你走进去，迷了路，然后发现并没有在找的东西。这个网站仍想这样运作。"],
      ["只有游戏", "点一下就能玩。没有赛季，没有商店，也没有拆开单卖的内容。"],
      ["玩家制作", "我们不是程序员。做游戏时，我们做的是自己想玩的东西。"],
      ["大门敞开", "没赶上那个年代也没关系。如果你怀念那时的互联网，或者希望自己见过它，你来对地方了。"],
    ],
  },
  contact: {
    window: "新邮件", title: "写信给我们", intro: "一个问题、一段回忆、一款大家都该玩的游戏。来打个招呼吧。",
    name: "姓名", email: "邮箱", message: "留言", send: "发送消息", sending: "正在发送",
    noName: "请输入姓名或昵称。", noEmail: "请输入可以回复的邮箱，例如 you@example.com。", noMessage: "请先写下留言再发送。",
    sent: "消息已发送，我们会回复你。", handed: "你的邮件应用里应该已经准备好了这封邮件。如果没有打开，请写信至", failed: "消息没有发送成功。请重试，或写信至",
    find: "在这里找到我们", notes: { itch: "我们的游戏", instagram: "图片与短片", youtube: "无解说实况", discord: "来聊天" },
  },
  post: { all: "所有文章", next: "下一篇" },
  lang: { window: "语言设置", title: "选择语言", busy: "正在翻译" },
  pop: {
    off: "关闭弹窗", on: "重新开启弹窗",
    marquee: "*** 恭喜 *** 你点击了互联网 *** 恭喜 ***", visitor: "第 1337 位访客！",
    prize: "其他人也都是。奖品就是我们都在这里。", claim: "领取空气",
    warning: "警告", virus: "已在此计算机上发现，无法删除。", keep: "保留",
    ram: "这台计算机的内存不太够用，要下载一点吗？", ramGo: "下载更多内存", ramDone: "已安装 0 MB。不过感觉快多了。",
    call: "> 欢迎回来\n> 3 位好友在线\n> 轮到你了，player 2",
    links: "我们的网络角落", best: "和朋友一起观看效果最佳", made: "玩家制作",
  },
  lost: { window: "错误", title: "找不到文件", text: "这个地址没有页面。请检查是否输错，或从首页重新开始。", go: "返回首页" },
};
