// CLAW Agent System Data

export const AVATARS = {
  Jack: (() => {
    const O = "#c85a00", B = "#7a3800", W = "#e8c080", S = "#1a1a20", E = "#d4a050";
    return [
      null, null, O, O, O, O, null, null,
      null, O, W, W, W, W, O, null,
      O, W, E, S, S, E, W, O,
      O, W, S, W, W, S, W, O,
      null, O, W, O, O, W, O, null,
      null, B, O, B, B, O, B, null,
      null, B, B, null, null, B, B, null,
      null, null, B, null, null, B, null, null,
    ];
  })(),
  Claire: (() => {
    const O = "#ff6200", G = "#8a8a6a", W = "#e0d8c0", S = "#1a1a20", Y = "#d4a050";
    return [
      null, G, O, G, G, O, G, null,
      G, G, G, G, G, G, G, G,
      null, G, W, W, W, W, G, null,
      null, W, S, Y, Y, S, W, null,
      null, W, Y, S, S, Y, W, null,
      null, W, W, O, O, W, W, null,
      null, G, W, W, W, W, G, null,
      null, null, G, null, null, G, null, null,
    ];
  })(),
  Summer: (() => {
    const T = "#c8783c", D = "#7a4820", W = "#e8cfa0", S = "#1a1a20", N = "#d4a068";
    return [
      T, null, null, T, T, null, null, T,
      T, T, T, T, T, T, T, T,
      null, T, W, W, W, W, T, null,
      null, W, S, W, W, S, W, null,
      null, W, W, N, N, W, W, null,
      null, W, W, W, W, W, W, null,
      null, T, W, T, T, W, T, null,
      null, null, D, null, null, D, null, null,
    ];
  })(),
  Arthur: (() => {
    const P = "#5a3878", L = "#3a2050", W = "#c0a8d8", S = "#1a1a20", E = "#d0b8e8";
    return [
      P, null, null, L, L, null, null, P,
      null, P, L, null, null, L, P, null,
      null, L, P, W, W, P, L, null,
      L, null, W, E, E, W, null, L,
      L, null, W, E, E, W, null, L,
      null, L, P, W, W, P, L, null,
      null, P, L, null, null, L, P, null,
      P, null, null, L, L, null, null, P,
    ];
  })(),
  Mason: (() => {
    const R = "#c84020", O = "#e06030", W = "#e8d0b0", S = "#1a1a20", D = "#8a2810";
    return [
      R, null, null, null, null, null, null, R,
      R, R, null, null, null, null, R, R,
      null, R, O, O, O, O, R, null,
      null, O, W, S, S, W, O, null,
      null, O, W, W, W, W, O, null,
      null, O, W, O, O, W, O, null,
      null, D, O, D, D, O, D, null,
      null, null, D, null, null, D, null, null,
    ];
  })(),
  Carter: (() => {
    const G = "#787880", D = "#3a3a45", W = "#c0c0b8", S = "#1a1a20", L = "#a0a0a8";
    return [
      G, G, null, null, null, null, G, G,
      G, G, G, G, G, G, G, G,
      null, G, W, W, W, W, G, null,
      null, W, S, L, L, S, W, null,
      null, W, L, S, S, L, W, null,
      null, W, W, W, W, W, W, null,
      null, G, W, G, G, W, G, null,
      null, G, G, null, null, G, G, null,
    ];
  })(),
};

export type AgentStatus = "run" | "idle";

export interface AgentLog {
  ts: string;
  txt: string;
}

export interface Agent {
  id: keyof typeof AVATARS;
  code: string;
  perm: string;
  layer: string;
  perms: string[];
  status: AgentStatus;
  statusTxt: string;
  role: string;
  desc: string;
  tokPct: number;
  logs: AgentLog[];
}

export const LAYER_COLORS: Record<string, string> = {
  "获取层": "#ff6200",
  "分析层": "#2a8cff",
  "决策层": "#d94040",
};

export const AGENTS: Agent[] = [
  {
    id: "Jack", code: "AGENT-A", perm: "L2.READ", layer: "获取层",
    perms: ["L2.READ", "NET.EXEC", "RSS.SUB"],
    status: "run", statusTxt: "采集中",
    role: "信息采集员",
    desc: "根据当前命题、知识缺口和待验证线索，主动寻找最值得关注的信息源，并找到对应的 API、RSS、网页入口或数据库接口，把原始内容持续抓取回来写入状态库。",
    tokPct: 42,
    logs: [
      { ts: "T+00:00", txt: "初始化 · 识别为二手信源 (特朗普推文)" },
      { ts: "T+00:12", txt: "白名单扩充 50 → 150 条目" },
      { ts: "T+00:28", txt: "并行抓取: X / 白宫 / DoD / IRNA / 原油盘面" },
      { ts: "T+00:45", txt: "推送 17 条原始内容至 Claire 核查队列" },
    ],
  },
  {
    id: "Claire", code: "AGENT-C", perm: "L3.VERIFY", layer: "获取层",
    perms: ["L3.READ", "VERIFY.WRITE", "XCHECK.EXEC"],
    status: "run", statusTxt: "核查中",
    role: "审核专员",
    desc: "对来源做可信度评估，检查同一事实是否有独立的第二来源支持，并区分哪些内容是真正的新信息、哪些只是重复传播或噪音。低置信内容会退回给 Jack 补抓，无法确认的内容则被标记为待核实。",
    tokPct: 38,
    logs: [
      { ts: "T+01:02", txt: "接收 17 条原始内容" },
      { ts: "T+01:15", txt: "推文视频 → 高可信 (0.91)" },
      { ts: "T+01:20", txt: "\"重创领导层\" → 无 DoD 战报，低可信 (0.32)" },
      { ts: "T+01:22", txt: "退回 Jack 核实 · 发起补充抓取请求" },
    ],
  },
  {
    id: "Summer", code: "AGENT-B", perm: "L3.RESEARCH", layer: "分析层",
    perms: ["L3.READ", "NARR.WRITE", "QUERY.EXEC"],
    status: "run", statusTxt: "叙事构建中",
    role: "研究助理",
    desc: "把已经通过核查的事实组织成一个可以被理解和推理的事件框架。把零散的信息点连成逻辑链条，补上必要的背景。说明当前缺失的信息。",
    tokPct: 55,
    logs: [
      { ts: "T+02:00", txt: "事实集接收 · 12 条高可信事实" },
      { ts: "T+02:14", txt: "背景: 美国选举周期 · 口头干预油价规律" },
      { ts: "T+02:28", txt: "缺口: 具体伤亡 / IRGC 官方回应" },
      { ts: "T+02:35", txt: "结构化背景文档已发送至 Arthur & Mason" },
    ],
  },
  {
    id: "Arthur", code: "AGENT-D", perm: "L3.HISTORY", layer: "分析层",
    perms: ["HISTORY.READ", "MKT.READ", "VEC.SEARCH"],
    status: "idle", statusTxt: "待命",
    role: "数据研究员",
    desc: "负责把当前事件放回历史里看。根据提供的结构化事件背景，在离线维护的历史事件库中搜索最相似的历史案例，再结合数据库、交易所和行情平台的价格接口，提取这些案例在不同时间窗口内的市场响应规律。",
    tokPct: 28,
    logs: [
      { ts: "T+03:00", txt: "接收叙事摘要 · 向量化完成" },
      { ts: "T+03:08", txt: "检索命中 6 个相似事件" },
      { ts: "T+03:12", txt: "最近匹配: 2020 苏莱曼尼 (87%)" },
      { ts: "T+03:18", txt: "历史基准与概率分布已推送至 Carter" },
    ],
  },
  {
    id: "Mason", code: "AGENT-E", perm: "L4.QUANT", layer: "分析层",
    perms: ["MKT.READ", "SCENARIO.WRITE", "RECALC.EXEC"],
    status: "run", statusTxt: "情景推演中",
    role: "市场分析师",
    desc: "建立从事件到资产的传导链条，分析哪些影响是一阶的、哪些会继续扩散成二阶和三阶影响，并进一步评估哪些行业、风格和资产可能受益或受损。",
    tokPct: 71,
    logs: [
      { ts: "T+04:00", txt: "情景树初始化 · 基于 6 个历史案例" },
      { ts: "T+04:10", txt: "基准(60%) / 升级(30%) / 极端(10%)" },
      { ts: "T+04:20", txt: "跨资产映射: WTI / VIX / 黄金 / 美元" },
      { ts: "T+04:28", txt: "三级情景地图已推送至 Carter" },
    ],
  },
  {
    id: "Carter", code: "AGENT-F", perm: "L5.ROOT", layer: "决策层",
    perms: ["ROOT.ALL", "REPORT.WRITE", "SCHED.EXEC"],
    status: "run", statusTxt: "集成报告中",
    role: "项目主管",
    desc: "整个系统的整合和调度中枢。整合完整的情报报告；生成下一轮研究议程，发回给其他 Agent 继续推进。同时负责系统运行层面的管理，包括跟踪 Token 用量、Agent 权限、接口缺失、数据库覆盖不足以及某个 Agent 卡住等问题。",
    tokPct: 83,
    logs: [
      { ts: "T+05:00", txt: "五路 Agent 输出集成" },
      { ts: "T+05:10", txt: "最终报告 #23 生成完毕" },
      { ts: "T+05:15", txt: "P1/P2/P3 优先级议程下发 → Jack" },
      { ts: "T+05:18", txt: "认知骨架更新指令 → Summer" },
    ],
  },
];

export interface TimelineTag {
  t: string;
  c: "up" | "dn" | "warn" | "";
}

export interface TimelineStat {
  label: string;
  val: string;
  color: string;
}

export interface TimelineScenario {
  pct: number;
  label: string;
  color: string;
  txt: string;
}

export interface TimelineItem {
  ts: string;
  hot: boolean;
  agent: string | null;
  label: string;
  txt?: string;
  src?: string;
  tags?: TimelineTag[];
  stats?: TimelineStat[];
  scenarios?: TimelineScenario[];
  next?: string[];
}

export const TIMELINE: TimelineItem[] = [
  {
    ts: "T=0", hot: true, agent: null, label: "事件触发",
    txt: "伊朗外长发表声明，威胁在美国制裁升级的情况下关闭霍尔木兹海峡。",
    src: "伊朗官方媒体",
    tags: [],
  },
  {
    ts: "T+2m", hot: true, agent: "Jack", label: "启动采集",
    txt: "识别相关源头——伊朗官方媒体、美国国防部推特、能源分析师账号、AIS 船舶追踪数据源、油轮保险市场数据、OPEC 官网。开始抓取原始内容流，同时把相关 KOL 的关注图谱展开，白名单从 40 个源扩展到 180 个。",
    tags: [{ t: "WHITE_LIST 40→180", c: "warn" }, { t: "6 类数据源", c: "warn" }],
  },
  {
    ts: "T+5m", hot: false, agent: "Claire", label: "可信度核查",
    txt: "伊朗官方媒体的声明——高可信度，一手来源；某推特账号称「航母已进入波斯湾」——低可信度，无第二来源，标记为待核实，退回 Jack 追加抓取。AIS 数据显示过境船只数量下降 8%——中可信度，数据源可靠但变化幅度尚在正常波动范围内。",
    tags: [{ t: "官媒 高可信", c: "up" }, { t: "航母 待核实", c: "dn" }, { t: "AIS 中可信", c: "warn" }],
  },
  {
    ts: "T+10m", hot: false, agent: "Summer", label: "背景构建",
    txt: "霍尔木兹日均过境量约 2100 万桶，占全球海运石油的 21%。当前美伊关系处于制裁升级周期第三阶段，历史上伊朗在此阶段的声明有 60% 是谈判筹码而非实际军事意图。关键缺口：美军航母实际位置未核实（退回 Jack / Claire），伊朗革命卫队内部立场不明。",
    tags: [{ t: "日均 2100 万桶", c: "" }, { t: "缺口: 航母位置", c: "warn" }, { t: "缺口: IRGC 立场", c: "warn" }],
  },
  {
    ts: "T+15m", hot: false, agent: "Arthur", label: "历史检索",
    txt: "找到 7 个高相似度事件——1973 年石油危机、1980 年两伊战争开始、1984 年「油轮战争」、1987 年科威特油轮再挂旗、2019 年油轮袭击事件等。",
    tags: [{ t: "7 个高相似事件", c: "" }],
    stats: [
      { label: "T+5 原油涨幅", val: "+12.3%", color: "#d94040" },
      { label: "美债避险触发", val: "5/7 次", color: "#2fc076" },
      { label: "航运险溢价", val: "2周翻倍", color: "#ff6200" },
    ],
  },
  {
    ts: "T+20m", hot: false, agent: "Mason", label: "情景推演",
    scenarios: [
      { pct: 55, label: "基准：谈判筹码", color: "#2fc076", txt: "原油短期上涨 5-8% 后回落，VIX 小幅抬升，伊朗资产短暂波动。" },
      { pct: 30, label: "升级：部分骚扰", color: "#ff6200", txt: "原油上涨 15-25%，通胀预期重新定价，美债长端收益率上行，航运股和能源股分化。" },
      { pct: 15, label: "极端：实际封锁", color: "#d94040", txt: "原油冲击 +40% 以上，全球权益市场急跌，比特币作为非主权资产可能出现避险买入，黄金强势。当前期权市场隐含波动率的定价对应约 20% 的升级情景概率，市场比基准情景更悲观。" },
    ],
  },
  {
    ts: "T+25m", hot: true, agent: "Carter", label: "综合输出",
    txt: "产出完整情报报告，同时生成下一轮研究议程——发回给 Jack，进入下一个循环。",
    next: [
      "优先级一：核实美军航母位置，货船状态",
      "优先级二：追踪油轮保险市场实时报价",
      "优先级三：监控美国总统相关账号动态",
    ],
  },
];
