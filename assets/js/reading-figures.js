(function () {
  var FIGURES = {
    "juan-1": [
      {
        title: "把学习变成习惯",
        kind: "pillars",
        items: [
          ["敢学", "从一个真实的小任务开始"],
          ["愿意学", "愿意提问，也愿意反复修改"],
          ["会学", "找资料、做验证、带回日常"]
        ],
        note: "先动手，才有下一次进步。"
      },
      {
        title: "AI 辅助客服的效率变化",
        kind: "research"
      },
      {
        title: "从生活场景走到可用作品",
        kind: "steps",
        items: [
          ["取题", "找一个工作或生活里的实际问题"],
          ["试做", "把需求交给工具，做出第一版"],
          ["迭代", "根据效果，给出具体修改"]
        ],
        note: "把一件小事，认真做成。"
      },
      {
        title: "课堂材料怎样留下来",
        kind: "steps",
        items: [
          ["录音与转写", "留住讲解，方便课后检索"],
          ["截图与语音", "记录操作，减少输入阻力"],
          ["访问与翻译", "打开资料，读懂关键信息"]
        ]
      },
      {
        title: "一次有效输入的三个要点",
        kind: "cards",
        items: [
          ["目标", "希望 AI 帮你完成什么"],
          ["材料", "已有文件、背景和参考"],
          ["标准", "怎样判断结果能用"]
        ],
        note: "需求越具体，修改越有方向。"
      },
      {
        title: "做出第一个资讯 Bot",
        kind: "steps",
        items: [
          ["安装登录", "准备好账号和访问环境"],
          ["选信息源", "挑选持续更新的可靠来源"],
          ["设定推送", "约定主题、时间和呈现方式"],
          ["试跑验收", "检查来源、重复与信息质量"]
        ]
      },
      {
        title: "需求、步骤与执行怎样配合",
        kind: "layers",
        items: [
          ["Prompt", "交代这一次的目标与材料"],
          ["Skill", "沉淀可复用的步骤与验收"],
          ["Agent", "围绕任务调用工具、持续行动"]
        ],
        note: "把成功的一次，写成可复用的步骤。"
      },
      {
        title: "让 Bot 各有分工",
        kind: "hub",
        center: "总管 Bot",
        items: [
          ["学习助手", "课程材料与课后复盘"],
          ["工作助手", "资讯搜集与重复事务"],
          ["个人管家", "日常记录与提醒"]
        ]
      },
      {
        title: "第一日作业交付清单",
        kind: "checklist",
        items: [
          ["HTML 笔记", "整理课堂内容，交付可打开的网页"],
          ["20 道自测", "完成作答，并保留成绩报告"],
          ["至少 3 个新 Bot", "写清分工与关系，导出分享"]
        ],
        note: "做到能打开、能运行、能复用。"
      }
    ],
    "juan-2": [
      {
        title: "从基础架构到对话产品",
        kind: "chronology",
        items: [
          ["2015", "OpenAI 成立"],
          ["2017", "Transformer 论文"],
          ["2019", "GPT-2 分阶段公开"],
          ["2020", "GPT-3 API"],
          ["2022", "ChatGPT 研究预览"]
        ]
      },
      {
        title: "同一任务怎样试选模型",
        kind: "table",
        columns: ["课堂示例", "适合试做的任务", "对照时看什么"],
        rows: [
          ["Astra", "复杂研究与大项目", "能否把多步问题讲清楚"],
          ["Sol", "日常代码与工具制作", "做出来的东西能不能运行"],
          ["Terra", "读图与界面操作", "是否找对画面元素和入口"],
          ["Luna", "小型重复任务", "多次运行的结果是否一致"]
        ],
        caption: "这是课堂用来说明分工的示例。试选时，用同一份材料和同一套验收标准比较。"
      },
      {
        title: "课堂中的两种生成思路",
        kind: "routes",
        routes: [
          { title: "自回归示意", items: ["已有内容", "预测后续 Token", "继续生成"] },
          { title: "扩散示意", items: ["噪声", "逐步去噪", "形成画面"] }
        ],
        caption: "两行图示概括课堂原理。项目交付按构图、光影、质感和局部细节逐步检查。"
      },
      {
        title: "把一次试图做成可复用的 Skill",
        kind: "steps",
        items: [
          ["找参考", "收拢风格一致的图"],
          ["拆要求", "记下构图、线条、色彩与留白"],
          ["试一版", "按画幅、文字和细节逐项修改"],
          ["写规则", "写清必保留项和验收条件"],
          ["换题复测", "换一张照片或换一个场景"]
        ]
      },
      {
        title: "按任务选外部接口或电脑界面",
        kind: "routes",
        routes: [
          { title: "接外部服务", items: ["AI 应用发起调用", "MCP 服务提供工具", "按接口执行并核对结果"] },
          { title: "操作电脑", items: ["找准目标应用", "核对当前可见界面", "完成操作后回看结果"] }
        ],
        caption: "课上以滴滴服务说明接口能提供哪些能力，以 Codex 操作应用说明界面协作。",
        source: {
          label: "MCP 官方架构说明",
          href: "https://modelcontextprotocol.io/docs/learn/architecture"
        }
      },
      {
        title: "桌宠的三个验收点",
        kind: "pillars",
        items: [
          ["启动", "先让原版在本机跑起来"],
          ["触发", "试鼠标跟随、空闲动作或任务提醒"],
          ["反馈", "检查动作、声音和触发频率"]
        ]
      },
      {
        title: "个人网站从参考走到上线",
        kind: "steps",
        items: [
          ["拆参考", "记下信息顺序和交互入口"],
          ["做页面", "用自己的经历、作品和素材"],
          ["部署", "保留可打开的 HTML 和线上链接"],
          ["验访问", "用手机和电脑检查点击与返回"]
        ]
      },
      {
        title: "开工和换模型分别交接什么",
        kind: "table",
        columns: ["时机", "交代的信息", "怎样接着做"],
        rows: [
          ["开工", "目标、用途、读者", "找到最先要解决的问题"],
          ["执行前", "背景、已有材料、范围与交付标准", "分清先做什么、怎样验收"],
          ["换模型前", "当前阶段结果、关键决定和文件位置", "等这一步收尾，把上下文交给下一轮"]
        ]
      },
      {
        title: "第二日的四项交付",
        kind: "table",
        columns: ["作业", "交付内容", "复查动作"],
        rows: [
          ["HTML 笔记", "按知识点整理的网页", "在浏览器里打开正文和目录"],
          ["桌宠", "作品演示，未展示时补约 1–2 分钟录屏", "回看触发和响应是否清楚"],
          ["风格 Skill", "有权公开的技能与使用说明", "按安装、用法和复用条件试跑"],
          ["个人网站", "个人介绍、代表作品、HTML 与线上链接", "打开公开链接检查内页"]
        ],
        caption: "课堂口头目标为次日凌晨 00:30 前，实际提交口径以重发通知为准。"
      },
      {
        chapter: 10,
        title: "把看过的参考变成自己的作品",
        kind: "steps",
        items: [
          ["找样本", "选一件与目标接近的作品"],
          ["拆做法", "说清哪一处有效、为什么有效"],
          ["换题材", "把方法用到自己的故事与素材"]
        ]
      }
    ],
    "juan-3": [
      {
        title: "从自己唱的一句到第一版小样",
        kind: "steps",
        items: [
          ["录旋律", "录下最想保留的一句，听清重音与收尾"],
          ["配伴奏", "给歌词、情绪和音频参考"],
          ["听两版", "固定同一句，比较重音和伴奏音量"]
        ]
      },
      {
        title: "同一条旋律的三次试听",
        kind: "table",
        columns: ["课堂试听", "改了哪些参数", "实际听到什么"],
        rows: [
          ["民谣原版", "木吉他、小提琴、60 拍／分钟", "伴奏轻，人声留得住"],
          ["换风格词", "Folk 改 Rock，保留原配器与速度", "木吉他色彩仍明显，失真感很弱"],
          ["调整配器", "换摇滚编制，调高风格影响", "乐队感增强，仍要听慢速与原旋律合不合"]
        ]
      },
      {
        title: "写出自己的歌和修好一句词",
        kind: "routes",
        routes: [
          { title: "从参考曲得到写法", items: ["选具体一首歌", "拆速度、配器与段落", "写自己的情节和措辞"] },
          { title: "从小样修局部", items: ["框选要换的一句", "试听新词及前后接缝", "插入合适的一版"] }
        ]
      },
      {
        title: "看画面决定该加哪种声音",
        kind: "table",
        columns: ["想解决的问题", "可用声音", "试听重点"],
        rows: [
          ["建立情绪", "纯器乐或背景音乐", "音乐何时进入，是否盖过动作"],
          ["交代信息", "旁白或中场串词", "语气、咬字与背景响度"],
          ["让动作可听见", "海浪、铁轨等环境音效", "方向、距离和出现时机"],
          ["给排练留伴奏", "可循环的短段落", "头尾相接，核对拍速和和弦"]
        ]
      },
      {
        title: "Studio 独立轨的选区与接缝",
        kind: "chronology",
        items: [
          ["约 1:00 前", "听原唱和伴奏，找到准备加琴的空档"],
          ["1:00–1:30", "框选示范区间，在新轨试加钢琴"],
          ["约 1:30 后", "和未改段落连着听，检查音量、节拍与调性"]
        ],
        caption: "时间点来自课堂示例。制作自己的歌时，按实际间奏或配器空档选区。"
      },
      {
        title: "一首歌怎样进入演出曲库",
        kind: "hub",
        center: "同一首歌 · 同一版本",
        items: [
          ["乐谱", "确认调性，给各角色留各自需要的谱"],
          ["排练", "拆分声部，反复核对起唱和收尾"],
          ["演出", "导出留出现场乐手位置的伴奏"]
        ]
      },
      {
        title: "从一句歌词走到一支 MV",
        kind: "steps",
        items: [
          ["定视觉", "找出想表达的情绪与参考画面"],
          ["排分镜", "写开场、转折和收尾要拍什么"],
          ["生成镜头", "统一角色参考，留出可替换片段"],
          ["剪成片", "原曲与镜头一起进初剪，再人眼检查"]
        ],
        caption: "发现动作方向或人物接不上时，记下时点并替换该段，重看前后两个镜头。"
      },
      {
        title: "三种景别分别拿来检查什么",
        kind: "table",
        columns: ["镜头参考", "主要核对", "接入视频前"],
        rows: [
          ["近景", "五官、表情与脸部光线", "用一句原曲试听口型"],
          ["中景", "姿势、动作和衣服上半身", "核对动作起止和运镜"],
          ["全景", "全身穿搭、身形与场景位置", "核对与上一镜头的方位"]
        ],
        caption: "课上先切分人物与同一场景的九宫格，再挑参考。对口型时把原曲、歌词和参考图一起带进流程。"
      },
      {
        title: "第三天 MV 的两档时长门槛",
        kind: "bars",
        unit: "最低成片时长（秒）",
        rows: [["基础档", 60], ["进阶档", 120]],
        ticks: [0, 60, 120],
        caption: "晚课布置为至少 1 分钟和 2 分钟或以上，两档同分。另完成第三天课程笔记。"
      }
    ],
    "juan-4": [
      {
        title: "同一帧率下，镜头时长怎样换算",
        kind: "bars",
        seal: "算例",
        unit: "帧数（按每秒 24 帧换算）",
        rows: [["单段 5 秒", 120], ["五段共 25 秒", 600]],
        ticks: [0, 300, 600],
        caption: "按课上举例的帧率和五段短镜头时长计算。这组数用于理解帧率、时长与帧数的关系。"
      },
      {
        title: "分镜的三个检查点",
        kind: "pillars",
        items: [
          ["主体", "看清是谁、在做什么和穿什么"],
          ["连贯", "对比前后姿态、道具与动作方向"],
          ["镜头", "交代起始景别、移动速度和结束位置"]
        ],
        note: "长动作分段后，用上一段尾帧接下一段。"
      },
      {
        title: "图片节点的设置和验收",
        kind: "table",
        columns: ["要先选的东西", "怎样试", "生成后看什么"],
        rows: [
          ["画幅", "从目标成片确定横屏或竖屏", "需要保留的人物和场景都在画面内"],
          ["参考资产", "加定妆照、多角度图或场景图", "角色外形、构图和光线符合要求"],
          ["分辨率和数量", "先试一张、用较低分辨率", "选出值得继续调整的画面"]
        ]
      },
      {
        title: "参考图怎样变成可修改的提示词",
        kind: "routes",
        routes: [
          { title: "贴近现有样图", items: ["导入参考图", "连到图片节点", "比较人物与构图"] },
          { title: "保留风格，换人物或场景", items: ["从参考图反推提示词", "改主体与动作或时代地点", "回到图片节点试图"] }
        ],
        caption: "课上继承了构图、配色和光线，用改写后的外形、服装和姿态换角。"
      },
      {
        title: "图片节点到短镜头的连线",
        kind: "steps",
        items: [
          ["图片输出", "确定哪张静帧给下一步引用"],
          ["视频输入", "连参考图，交代人物、环境、运镜和声音"],
          ["生成短段", "核对模型、画幅和时长，统一运镜指令"],
          ["连播验收", "标记需要换掉的段落，保留可用镜头"]
        ]
      },
      {
        anchor: "midday-practice",
        title: "午间实操的五个镜头",
        kind: "clips",
        items: [
          ["镜头一", "约 5 秒"], ["镜头二", "约 5 秒"], ["镜头三", "约 5 秒"],
          ["镜头四", "约 5 秒"], ["镜头五", "约 5 秒"]
        ],
        caption: "每张图对应一个视频节点，示范的五段合计约 25 秒，留给后续课堂合成。"
      }
    ]
  };

  function create(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function sourceLine(text, label, href) {
    var line = create("p", "figure-source", text + " ");
    var link = create("a", "", label);
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    line.appendChild(link);
    return line;
  }

  function itemList(items, kind) {
    var list = create("ol", "figure-items figure-" + kind);
    list.style.setProperty("--items", items.length);
    items.forEach(function (item) {
      var cell = create("li", "figure-item");
      cell.appendChild(create("strong", "figure-term", item[0]));
      cell.appendChild(create("span", "figure-meaning", item[1]));
      list.appendChild(cell);
    });
    return list;
  }

  function researchChart() {
    var body = create("div", "research-chart");
    body.appendChild(create("p", "chart-unit", "每小时解决问题数的提升"));
    var rows = [["总体平均", 14], ["新手及低技能组", 34]];
    var bars = create("div", "research-bars");
    rows.forEach(function (row) {
      var item = create("div", "research-row");
      item.appendChild(create("span", "research-label", row[0]));
      var track = create("div", "research-track");
      var ink = create("span", "research-ink");
      ink.style.width = row[1] / 40 * 100 + "%";
      track.appendChild(ink);
      item.appendChild(track);
      item.appendChild(create("strong", "research-value", "+" + row[1] + "%"));
      bars.appendChild(item);
    });
    var axis = create("div", "research-axis");
    ["0%", "20%", "40%"].forEach(function (tick) {
      axis.appendChild(create("span", "", tick));
    });
    bars.appendChild(axis);
    body.appendChild(bars);
    body.appendChild(sourceLine(
      "2023 年 NBER 工作论文，研究 5,179 名客服人员。图中为引入 AI 辅助后的相对变化。",
      "阅读研究",
      "https://www.nber.org/papers/w31161"
    ));

    var more = create("details", "research-more");
    more.appendChild(create("summary", "", "再看一项写作实验"));
    more.appendChild(itemList([
      ["耗时减少 40%", "中等难度的职业写作任务"],
      ["质量提高 18%", "论文报告的评分变化"]
    ], "cards"));
    more.appendChild(sourceLine(
      "2023 年随机实验，453 名受试者。两项指标分别与实验对照组比较。",
      "Science 论文",
      "https://www.science.org/doi/10.1126/science.adh2586"
    ));
    body.appendChild(more);
    return body;
  }

  function comparisonTable(definition) {
    var table = create("table", "figure-table");
    var head = create("thead");
    var columns = create("tr");
    definition.columns.forEach(function (label) {
      var heading = create("th", "", label);
      heading.scope = "col";
      columns.appendChild(heading);
    });
    head.appendChild(columns);
    table.appendChild(head);

    var body = create("tbody");
    definition.rows.forEach(function (values) {
      var row = create("tr");
      var label = create("th", "", values[0]);
      label.scope = "row";
      row.appendChild(label);
      values.slice(1).forEach(function (value) {
        row.appendChild(create("td", "", value));
      });
      body.appendChild(row);
    });
    table.appendChild(body);
    return table;
  }

  function measuredBars(definition) {
    var chart = create("div", "figure-measure");
    chart.appendChild(create("p", "chart-unit", definition.unit));
    var bars = create("div", "research-bars");
    var ceiling = definition.ticks[definition.ticks.length - 1];
    definition.rows.forEach(function (value) {
      var row = create("div", "research-row");
      row.appendChild(create("span", "research-label", value[0]));
      var track = create("div", "research-track");
      track.setAttribute("aria-hidden", "true");
      var ink = create("span", "research-ink");
      ink.style.width = value[1] / ceiling * 100 + "%";
      track.appendChild(ink);
      row.appendChild(track);
      row.appendChild(create("strong", "research-value", value[1]));
      bars.appendChild(row);
    });
    var axis = create("div", "research-axis");
    axis.setAttribute("aria-hidden", "true");
    definition.ticks.forEach(function (tick) { axis.appendChild(create("span", "", tick)); });
    bars.appendChild(axis);
    chart.appendChild(bars);
    return chart;
  }

  function shotStrip(items) {
    var strip = create("ol", "figure-clips");
    strip.style.setProperty("--items", items.length);
    items.forEach(function (shot) {
      var clip = create("li", "figure-clip");
      clip.appendChild(create("strong", "figure-term", shot[0]));
      clip.appendChild(create("span", "figure-meaning", shot[1]));
      strip.appendChild(clip);
    });
    return strip;
  }

  function makeFigure(definition, id) {
    var figure = create("figure", "notebook-figure");
    figure.setAttribute("data-reading-generated", "");
    var caption = create("figcaption", "figure-heading");
    var seal = definition.seal || (definition.kind === "research" ? "旁证" : "课记");
    caption.appendChild(create("span", "reading-seal", seal));
    var title = create("h3", "figure-title", definition.title);
    title.id = id;
    caption.appendChild(title);
    figure.appendChild(caption);
    figure.setAttribute("aria-labelledby", id);

    if (definition.kind === "research") {
      figure.appendChild(researchChart());
    } else if (definition.kind === "table") {
      figure.appendChild(comparisonTable(definition));
    } else if (definition.kind === "bars") {
      figure.appendChild(measuredBars(definition));
    } else if (definition.kind === "clips") {
      figure.appendChild(shotStrip(definition.items));
    } else if (definition.kind === "routes") {
      definition.routes.forEach(function (route) {
        var line = create("div", "figure-route");
        line.appendChild(create("p", "figure-route-title", route.title));
        line.appendChild(itemList(route.items.map(function (text) { return [text, ""]; }), "steps"));
        figure.appendChild(line);
      });
    } else {
      if (definition.kind === "hub") {
        figure.appendChild(create("p", "figure-hub", definition.center));
      }
      figure.appendChild(itemList(definition.items, definition.kind));
    }

    if (definition.note) figure.appendChild(create("p", "brush-note", definition.note));
    if (definition.caption) figure.appendChild(create("p", "figure-caption", definition.caption));
    if (definition.source) {
      figure.appendChild(sourceLine("参照", definition.source.label, definition.source.href));
    }
    return figure;
  }

  function addScoreChart(root) {
    var details = Array.from(root.querySelectorAll("details.drill")).find(function (item) {
      var summary = item.querySelector("summary");
      return summary && summary.textContent.indexOf("积分") >= 0;
    });
    if (!details) return;
    var body = details.querySelector(".drill-body");
    if (!body || body.querySelector(".score-composition")) return;
    var chart = create("div", "score-composition");
    chart.setAttribute("data-reading-generated", "");
    var bar = create("div", "score-composition-bar");
    bar.setAttribute("aria-hidden", "true");
    var legend = create("ul", "score-composition-legend");
    [["考勤", 10], ["课堂", 20], ["笔记", 20], ["准点", 10], ["作品", 40]].forEach(function (item, index) {
      var segment = create("span", "score-part score-part-" + index);
      segment.style.flexGrow = item[1];
      bar.appendChild(segment);
      var label = create("li", "");
      label.appendChild(create("i", "score-key score-part-" + index));
      label.appendChild(create("span", "", item[0] + " " + item[1] + " 分"));
      legend.appendChild(label);
    });
    chart.appendChild(bar);
    chart.appendChild(legend);
    body.prepend(chart);
  }

  function clean(root) {
    root.querySelectorAll("[data-reading-generated]").forEach(function (node) { node.remove(); });
  }

  function enhance(root, volume) {
    clean(root);
    var figures = FIGURES[volume];
    if (!figures) return;
    figures.forEach(function (definition, index) {
      var chapter = definition.chapter || index + 1;
      var anchor = root.querySelector("#" + (definition.anchor || "pian-" + chapter));
      if (!anchor) return;
      var insertion = anchor;
      if (anchor.nextElementSibling && anchor.nextElementSibling.classList.contains("pian-lead")) {
        insertion = anchor.nextElementSibling;
      }
      var figureId = volume + "-figure-" + (definition.anchor || chapter);
      insertion.after(makeFigure(definition, figureId));
    });
    if (volume === "juan-1") {
      addScoreChart(root);
      root.querySelectorAll(".tier-bars").forEach(function (chart) {
        var source = create("p", "figure-source", "课堂口述估计，原始统计来源与口径待核。");
        source.setAttribute("data-reading-generated", "");
        chart.appendChild(source);
      });
    }
  }

  window.PavilionReading = { enhance: enhance, clean: clean };
})();
