import type { Dict } from "@/lib/i18n/en";

export const zh: Dict = {
  nav: { home: "首页", games: "我们的游戏", guides: "指南", tv: "YouTube", about: "关于我们", contact: "联系" },
  ui: {
    language: "语言", start: "开始", play: "玩", surprise: "给我惊喜", off: "关闭系统",
    off1: "现在可以安全地", off2: "关闭计算机了。", off3: "或者点击继续玩",
    minimize: "最小化到桌面", maximize: "最大化窗口", restore: "还原窗口", close: "关闭窗口",
    full: "全屏", pause: "暂停背景视频", resume: "播放背景视频", command: "命令",
    instagram: "在 Instagram 关注我们", youtube: "订阅 YouTube 频道",
  },
  land: {
    tagline: "从九十年代初玩到现在。游戏还在继续，也乐意分享我们知道的一切。",
    enter: "进入 Society", help: "输入名称并按回车：", bad: "错误的命令或文件名。请输入 help。",
    opening: "正在打开", welcome: "欢迎回来。", popup: "这可是你要的。",
  },
  home: { title: "我们知道的事", intro: "故事、窍门和老把戏，写下来才不会遗失。", recent: "最近的文章", count: "文章" },
  games: {
    title: "我们的游戏", now: "立即开玩", itch: "itch.io 页面", soon: "即将推出", loading: "正在加载", launch: "启动游戏",
    count: "游戏", enlarge: "放大图片", size: "下载大小", controls: "操作", genre: "类型", characters: "角色", languages: "语言",
  },
  tv: {
    title: "Pixeleet TV", intro: "老游戏，安静地玩。从架子上挑一盒吧。", ident: "从架子上选一款游戏",
    shelf: "架子上的游戏", watch: "在 YouTube 观看", prev: "上一个频道", next: "下一个频道", play: "播放", count: "视频",
  },
  about: {
    title: "我们是玩家，从九十年代初开始就是",
    p1: "The Pixeleet Society 是一群爱好者组成的团体。我们在卡带、软盘和街机的陪伴下长大，从未停下。主机换了一代又一代，屏幕越来越薄，我们一直在玩。",
    p2: "一路上我们攒下了不少东西：故事、捷径、修理经验，还有鲜明的看法。我们在这里分享它们。",
    p3: "我们不是程序员。做游戏时，我们也是以玩家的身份，做自己想玩的东西。",
    link: "试玩我们的游戏",
    props: [["类型", "玩家团体"], ["活跃始于", "九十年代初"], ["动力来源", "热情"], ["程序员", "0"]],
    beliefs: [
      ["先玩再说", "我们聊游戏，是因为我们在玩。这里的一切都从一个手柄、一只鼠标或一枚硬币开始。"],
      ["传下去", "窍门有人一起知道才更有价值。我们弄明白了什么，就写下来。"],
      ["不设门槛", "没赶上那个年代也没关系。尽管问最基本的问题，我们当年也问过。"],
      ["新旧皆爱", "过去并不更好，只是更远。架子的两头我们都在乎。"],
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
    marquee: "*** 恭喜 *** 你点击了互联网 *** 恭喜 ***", visitor: "第 1337 位访客！",
    prize: "其他人也都是。奖品就是我们都在这里。", claim: "领取空气",
    warning: "警告", virus: "已在此计算机上发现，无法删除。", keep: "保留",
    ram: "这台计算机的内存不太够用，要下载一点吗？", ramGo: "下载更多内存", ramDone: "已安装 0 MB。不过感觉快多了。",
    call: "> 欢迎回来\n> 3 位好友在线\n> 轮到你了，player 2",
    links: "我们的网络角落", best: "和朋友一起观看效果最佳", made: "玩家制作",
  },
  lost: { window: "错误", title: "找不到文件", text: "这个地址没有页面。请检查是否输错，或从首页重新开始。", go: "返回首页" },
};
