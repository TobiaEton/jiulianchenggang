
  if (typeof navigator !== "undefined" && navigator.serviceWorker) {
    navigator.serviceWorker.getRegistrations().then(function (regs) {
      regs.forEach(function (r) { r.unregister(); });
    }).catch(function () {});
  }

(function () {
  var OWNER = "";
  var STORE = "jlcg-view";
  var FLOOR_CN = ["", "壹", "贰", "叁", "肆", "伍", "陆", "柒", "捌", "玖"];
  var NAMES = {
    "juan-1": "开营理念与基础夯实",
    "juan-2": "模型选择与项目实战", "juan-3": "", "juan-4": "", "juan-5": "",
    "juan-6": "", "juan-7": "", "juan-8": "", "juan-9": ""
  };
  var LABELS = {
    "juan-1": "第一层", "juan-2": "第二层", "juan-3": "第三层", "juan-4": "第四层",
    "juan-5": "第五层", "juan-6": "第六层", "juan-7": "第七层", "juan-8": "第八层", "juan-9": "第九层"
  };
  var FLOOR_META = [
    null,
    { tone: "light", title: "第一层", caption: "开营理念与基础夯实", img: "assets/img/floor-01.jpg?v=20261201mg1" },
    { tone: "light", title: "第二层", caption: "模型选择与项目实战", img: "assets/img/floor-02.jpg?v=20261201mg1" },
    { tone: "light", title: "第三层", caption: "尚待著录", img: "assets/img/floor-03.jpg?v=20261201mg1" },
    { tone: "dark", title: "第四层", caption: "尚待著录", img: "assets/img/floor-04.jpg?v=20261201mg1" },
    { tone: "light", title: "第五层", caption: "尚待著录", img: "assets/img/floor-05.jpg?v=20261201mg1" },
    { tone: "light", title: "第六层", caption: "尚待著录", img: "assets/img/floor-06.jpg?v=20261201mg1" },
    { tone: "dark", title: "第七层", caption: "尚待著录", img: "assets/img/floor-07.jpg?v=20261201mg1" },
    { tone: "light", title: "第八层", caption: "尚待著录", img: "assets/img/floor-08.jpg?v=20261201mg1" },
    { tone: "dark", title: "第九层", caption: "尚待著录", img: "assets/img/floor-09.jpg?v=20261201mg1" }
  ];
  var SECTIONS = [
    { id: "pian-1", kicker: "其一", short: "开营理念", title: "开营：教学理念与课程安排", lead: "9 天要养成敢学、愿意学、会学的状态，而不是背下一款软件。" },
    { id: "pian-2", kicker: "其二", short: "学习价值", title: "AI 时代的学习价值", lead: "眼下未必直接赚钱，但路口已经出现；打磨工具，也打磨自己。" },
    { id: "pian-3", kicker: "其三", short: "开营现场", title: "开营现场与往期成果", lead: "最高规格、讲少做多；往期证明非科班也能做出可用的东西。" },
    { id: "pian-4", kicker: "其四", short: "环境配置", title: "电脑环境配置", lead: "通义听悟与科学上网，是当天「打基础」的底座。" },
    { id: "pian-5", kicker: "其五", short: "账号与 Prompt", title: "谷歌账号、沉浸式翻译、微信输入法与 Prompt", lead: "外文资料入口、语音习惯，以及怎么跟 AI 说话。" },
    { id: "pian-6", kicker: "其六", short: "安装 Grok Bot", title: "认识 Agent / 安装 Grok Bot / 做资讯 Bot", lead: "从对话式 AI 走到个人 Agent：先装上，再做出第一个每日资讯 Bot。" },
    { id: "pian-7", kicker: "其七", short: "Agent 与 Skill", title: "用寓言理解 Agent 与 Skill", lead: "Agent 持续把事做成；Skill 是针对任务的说明书。" },
    { id: "pian-8", kicker: "其八", short: "饮食与多端", title: "Grok Bot 实战：饮食助手、额度、多端与分享", lead: "把 Bot 当成可长期服役的管家：饮食、多端、额度与分享。" },
    { id: "pian-9", kicker: "其九", short: "作业与收束", title: "作业与收束", lead: "三项作业加公开平台；带走的是敢学、愿意学、会学。" }
  ];
  var SECTIONS2 = [
    { id: "pian-1", kicker: "其一", short: "产品与简史", title: "AI 产品与 OpenAI 简史" },
    { id: "pian-2", kicker: "其二", short: "模型与用量", title: "账号、模型与用量" },
    { id: "pian-3", kicker: "其三", short: "项目与生图", title: "Codex 项目与生图" },
    { id: "pian-4", kicker: "其四", short: "风格 Skill", title: "生图实操与风格 Skill" },
    { id: "pian-5", kicker: "其五", short: "MCP 与协作", title: "MCP 与电脑协作" },
    { id: "pian-6", kicker: "其六", short: "桌宠与复盘", title: "桌宠实操与作品复盘" },
    { id: "pian-7", kicker: "其七", short: "个人站部署", title: "个人站设计与部署" },
    { id: "pian-8", kicker: "其八", short: "对话与上下文", title: "对话、提示词与上下文" },
    { id: "pian-9", kicker: "其九", short: "第二日作业", title: "第二日作业" }
  ];
  var SECTIONS_BY = { 1: SECTIONS, 2: SECTIONS2 };
  var ORDINAL = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
  function dayLabel(n) { return "第" + ORDINAL[n] + "日"; }
  function secs(n) { return SECTIONS_BY[n == null ? floor : n] || []; }
  function sectionName(node) {
    return node.textContent.trim().replace(/^[一二三四五六七八九]+[、.．\s]+/, "");
  }
  function syncFloor(n) {
    var article = document.querySelector('.floor[data-floor="' + n + '"]');
    var template = document.querySelector('.floor[data-floor="1"] .floor-slide-clip');
    if (!article || !template) return;
    var book = document.createElement("div");
    book.innerHTML = sanitize(htmlFor(juanId(n)));
    var clip = template.cloneNode(false);
    var track = document.createElement("div");
    track.className = "floor-slide-track";
    clip.appendChild(track);
    var modelSlide = template.querySelector(".floor-slide");
    var sections = [];
    for (var k = 1; k <= 9; k++) {
      var id = "pian-" + k;
      var heading = book.querySelector("h2.pian-break#" + id);
      var link = book.querySelector('.juan-toc a[href="#' + id + '"]');
      var title = heading ? sectionName(heading) : "";
      var short = title && link ? sectionName(link) : title;
      var slide = modelSlide.cloneNode(true);
      slide.setAttribute("data-sec", String(k - 1));
      slide.querySelector(".floor-kicker").textContent = "其" + ORDINAL[k];
      slide.querySelector(".floor-caption").textContent = short || "待录";
      var enter = slide.querySelector(".floor-enter");
      enter.hidden = !title;
      enter.disabled = !title;
      if (title) enter.setAttribute("data-open-note", id);
      else enter.removeAttribute("data-open-note");
      track.appendChild(slide);
      sections.push({ id: id, title: title, short: short, pending: !title });
    }
    SECTIONS_BY[n] = sections;
    var old = article.querySelector(".floor-slide-clip, :scope > .floor-center");
    if (old) old.replaceWith(clip);
    var label = article.querySelector(".floor-volume-title");
    if (!label) {
      label = document.createElement("p");
      label.className = "floor-volume-title";
      article.querySelector(".floor-heading").appendChild(label);
    }
    label.textContent = extractTitle(book.innerHTML);
    label.hidden = !label.textContent;
  }
  var FLOW_DAY1 = null;
  function renderFlow() {
    var flow = document.querySelector("#view-detail .viz-flow");
    if (!flow) return;
    if (FLOW_DAY1 === null) FLOW_DAY1 = flow.innerHTML;
    if (floor === 1) {
      if (flow.innerHTML !== FLOW_DAY1) flow.innerHTML = FLOW_DAY1;
      flow.setAttribute("aria-label", "第一日脉络");
      flow.hidden = false;
      return;
    }
    flow.hidden = !isWritten(floor);
    var label = dayLabel(floor) + "脉络";
    flow.setAttribute("aria-label", label);
    var caption = document.createElement("p");
    caption.className = "viz-h";
    caption.textContent = label;
    var row = document.createElement("div");
    row.className = "flow-row";
    secs().forEach(function (s, index) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "flow-node";
      button.disabled = !!s.pending;
      button.textContent = s.short || "其" + ORDINAL[index + 1];
      button.setAttribute("aria-label", s.title || "第" + ORDINAL[index + 1] + "篇待录");
      if (!s.pending) button.setAttribute("data-pian", s.id);
      row.appendChild(button);
    });
    flow.replaceChildren(caption, row);
  }

  var view = "home";
  var floor = 1;
  var section = 0;
  var animating = false;
  var activeSlide = null;
  var SLIDE_DURATION = 450;
  var SLIDE_EASING = "cubic-bezier(0.22, 0, 0.32, 1)";
  var editing = false;
  var dirty = false;
  var snapshot = "";
  var volumeStore = {};
  var remoteReady = false;
  var fb = null;
  var drillStack = [];
  var currentVolume = "juan-1";
  var readingAnchor = "top";

  var els = {
    app: document.getElementById("app"),
    home: document.getElementById("view-home"),
    unlock: document.getElementById("view-unlock"),
    floors: document.getElementById("view-floors"),
    detail: document.getElementById("view-detail"),
    col: document.getElementById("floors-col"),
    sectionTrack: document.getElementById("section-track"),
    content: document.getElementById("note-content"),
    detailTitle: document.getElementById("detail-title"),
    detailBody: document.getElementById("detail-body"),
    drillLayer: document.getElementById("drill-layer"),
    drillCrumb: document.getElementById("drill-crumb"),
    drillPane: document.getElementById("drill-pane"),
    btnEdit: document.getElementById("btn-edit"),
    btnSave: document.getElementById("btn-save"),
    btnRevert: document.getElementById("btn-revert"),
    btnExit: document.getElementById("btn-exit"),
    biStatus: document.getElementById("bi-status"),
    biMask: document.getElementById("bi-mask"),
    biMsg: document.getElementById("bi-dialog-msg"),
    biActs: document.getElementById("bi-dialog-actions")
  };

  function reduceMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  function sessionUnlocked() {
    try { return sessionStorage.getItem("jlcg-unlocked") === "1"; } catch (e) { return false; }
  }
  function markUnlocked() {
    try { sessionStorage.setItem("jlcg-unlocked", "1"); } catch (e) {}
  }
  function juanId(n) { return "juan-" + n; }

  function setStatus(text, kind) {
    if (!els.biStatus) return;
    els.biStatus.textContent = text || "";
    els.biStatus.classList.remove("is-ok", "is-err");
    if (kind) els.biStatus.classList.add(kind);
  }

  function dialog(message, buttons) {
    return new Promise(function (resolve) {
      els.biMsg.textContent = message;
      els.biActs.innerHTML = "";
      buttons.forEach(function (b, i) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "bi-btn" + (b.primary ? " primary" : "");
        btn.textContent = b.label;
        btn.addEventListener("click", function () {
          els.biMask.hidden = true;
          resolve(b.value);
        });
        els.biActs.appendChild(btn);
        if (i === 0) setTimeout(function () { btn.focus(); }, 0);
      });
      els.biMask.hidden = false;
    });
  }
  function alertZh(message) {
    return dialog(message, [{ label: "确定", value: true, primary: true }]);
  }
  function confirmLeave() {
    return dialog("有未保存的修改。若离开，本次改动将丢失。是否先保存？", [
      { label: "保存", value: "save", primary: true },
      { label: "不保存", value: "discard" },
      { label: "取消", value: "cancel" }
    ]);
  }

  function sanitize(html) {
    if (!window.DOMPurify) {
      return (html || "").replace(/<\/script/gi, "<\\/script");
    }
    return DOMPurify.sanitize(html || "", {
      ALLOWED_TAGS: ["header","h1","h2","h3","p","div","article","section","ul","ol","li","span","aside","strong","em","br","i","nav","details","summary","a","button"],
      ALLOWED_ATTR: ["class","aria-hidden","aria-label","role","id","open","href","type"],
      ALLOW_DATA_ATTR: false,
      FORBID_TAGS: ["script","style","iframe","object","embed","form","input","link","meta","svg"],
      FORBID_ATTR: ["style","src","srcset","xlink:href"]
    });
  }

  function emptyHtml(id) {
    return '<div class="empty-juan"><p class="eno">' + (LABELS[id] || "") + '</p><p class="etxt">此层尚待著录</p></div>';
  }
  function starterHtml(id) {
    return '<header class="juan-head"><p class="juan-no">' + (LABELS[id] || "") + '</p><h1></h1></header>'
      + '<article class="leaf leaf-wide"><div class="leaf-body"><p><br></p></div></article>';
  }
  function defaultHtml(id) {
    var tpl = document.getElementById(id.replace("-", "") + "-default");
    return tpl ? tpl.innerHTML.trim() : emptyHtml(id);
  }
  function textOf(html) {
    var d = document.createElement("div");
    d.innerHTML = html || "";
    return (d.textContent || "").replace(/\s+/g, "");
  }
  function isStaleJuan1(html) {
    var raw = html || "";
    var text = textOf(raw);
    if (!text) return false;
    /* 已是本次精简官方稿，保留（用户若在此稿上再改，也会带这个标记，除非删掉整段标题结构）。 */
    if (raw.indexOf("juan-edition-jj2") >= 0) return false;
    var hasLegacyCore = text.indexOf("从工具应用到自我进化") >= 0 || text.indexOf("通义听悟") >= 0;
    var hasOldScore = text.indexOf("开营时没有把数字说死") >= 0 || text.indexOf("准时交作业") >= 0 || text.indexOf("由AI加老师一起打分") >= 0;
    var hasNewScore = text.indexOf("准点10分") >= 0 && text.indexOf("课堂20分") >= 0;
    if (hasOldScore && !hasNewScore) return true;
    var hasDay1Bot = text.indexOf("认识Agent") >= 0 || text.indexOf("安装GrokBot") >= 0 || text.indexOf("饮食健康Bot") >= 0 || text.indexOf("三项作业") >= 0;
    /* 旧的冗长官方默认可被精简稿替换；须同时命中多条课堂闲谈指纹，以免覆盖用户自己的正文。 */
    var marks = 0;
    if (text.indexOf("去医院做心电图") >= 0) marks++;
    if (text.indexOf("不再招收数学专业博士生") >= 0) marks++;
    if (text.indexOf("已经没人提起的传呼员") >= 0) marks++;
    if (text.indexOf("大明星连开机密码都不知道") >= 0) marks++;
    if (text.indexOf("卡帕西") >= 0) marks++;
    if (text.indexOf("第3段课堂录音链接被平台拦截") >= 0) marks++;
    if (marks >= 2 && (hasNewScore || hasDay1Bot || hasLegacyCore)) return true;
    if (hasLegacyCore && !hasDay1Bot) return true;
    return false;
  }
  function isPlaceholder(id, html) {
    var t = textOf(html);
    return !t || t === (LABELS[id] || "") + "此层尚待著录" || t === (LABELS[id] || "") || t === "此层尚待著录" || t === "此卷尚待著录" || t.indexOf("此卷尚待著录") >= 0 && t.length < 20;
  }
  function htmlFor(id) {
    if (volumeStore[id] && volumeStore[id].html != null && volumeStore[id].html !== "") {
      return volumeStore[id].html;
    }
    return defaultHtml(id);
  }
  function extractTitle(html) {
    var d = document.createElement("div");
    d.innerHTML = html || "";
    var h1 = d.querySelector(".juan-head h1");
    return h1 ? (h1.textContent || "").trim() : "";
  }
  function isWritten(n) {
    if (n <= 2) return true;
    var id = juanId(n);
    return !isPlaceholder(id, htmlFor(id));
  }
  function floorTitle(n) {
    return LABELS[juanId(n)] || ("第" + n + "层");
  }
  function floorCaption(n) {
    if (n === 1) return "开营理念与基础夯实";
    if (isWritten(n)) return NAMES[juanId(n)] || extractTitle(htmlFor(juanId(n))) || "已著录";
    return "尚待著录";
  }

  function setView(name) {
    if (name !== view) cancelSlide();
    view = name;
    ["home", "floors", "detail"].forEach(function (v) {
      var el = document.getElementById("view-" + v);
      if (el) el.classList.toggle("is-on", v === name);
    });
    document.body.classList.toggle("is-cover", name === "home");
    document.body.classList.toggle("is-floors", name === "floors");
    document.body.classList.toggle("on-detail", name === "detail");
  }

  function updateFloorChrome() {
    for (var n = 1; n <= 9; n++) {
      /* 第一层篇目滑块是静态的，不要用整层标题盖住各篇小标题。 */
      if (!SECTIONS_BY[n]) {
        var titleEl = document.querySelector('.floor[data-floor="' + n + '"] .floor-title');
        var capEl = document.querySelector('.floor[data-floor="' + n + '"] .floor-caption');
        if (titleEl) titleEl.textContent = floorTitle(n);
        if (capEl) capEl.textContent = floorCaption(n);
        var enter = document.querySelector('.floor[data-floor="' + n + '"] .floor-enter');
        if (enter) {
          if (isWritten(n)) {
            enter.hidden = false;
            enter.textContent = "开卷";
            enter.setAttribute("data-open-note", "top");
          } else {
            enter.hidden = true;
          }
        }
      }
    }
    renderSectionCards();
    applySectionTransform(false);
    document.querySelectorAll(".floor-dots button").forEach(function (b) {
      b.classList.toggle("is-on", Number(b.getAttribute("data-floor")) === floor);
    });
    var vf = document.getElementById("view-floors");
    if (vf && FLOOR_META[floor]) vf.setAttribute("data-tone", FLOOR_META[floor].tone);
  }

  function renderSectionCards() {
    var dots = document.getElementById("sec-dots");
    if (!dots) return;
    var count = sectionCount();
    dots.innerHTML = "";
    if (secs().length < 2 || count < 2) {
      dots.hidden = true;
      return;
    }
    dots.hidden = false;
    for (var i = 0; i < count; i++) {
      var s = secs()[i] || {};
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", "第" + ORDINAL[i + 1] + "篇" + (s.title || "待录"));
      b.title = s.title || "待录";
      b.setAttribute("data-sec", String(i));
      b.disabled = !!s.pending;
      if (i === section) { b.className = "is-on"; b.setAttribute("aria-current", "true"); }
      var number = document.createElement("span");
      number.className = "sec-n";
      number.textContent = String(i + 1);
      var name = document.createElement("span");
      name.className = "sec-t";
      name.textContent = s.short || "—";
      b.append(number, name);
      dots.appendChild(b);
    }
  }

  function cancelSlide() {
    if (!activeSlide) return;
    var slide = activeSlide;
    activeSlide = null;
    slide.animations.forEach(function (animation) { animation.cancel(); });
    animating = false;
  }

  function slideTo(element, transform, withMotion, backgrounds) {
    var unchanged = element.style.transform === transform;
    if (unchanged) return;
    if (activeSlide && activeSlide.element === element) cancelSlide();
    var from = window.getComputedStyle(element).transform;
    element.style.transform = transform;
    if (!withMotion || reduceMotion() || typeof element.animate !== "function") return;

    var slide = { element: element, animations: [] };
    activeSlide = slide;
    animating = true;
    slide.animations.push(element.animate([
      { transform: from },
      { transform: transform }
    ], { duration: SLIDE_DURATION, easing: SLIDE_EASING }));

    // 背景在加速段轻微模糊，减速时连续消退，停稳前恢复清晰。
    (backgrounds || []).forEach(function (background) {
      slide.animations.push(background.animate([
        { filter: "blur(0px)", offset: 0, easing: "ease-in-out" },
        { filter: "blur(4px)", offset: 0.22, easing: "ease-in-out" },
        { filter: "blur(0px)", offset: 0.82 },
        { filter: "blur(0px)", offset: 1 }
      ], { duration: SLIDE_DURATION }));
    });

    Promise.all(slide.animations.map(function (animation) {
      return animation.finished.catch(function () {});
    })).then(function () {
      if (activeSlide !== slide) return;
      cancelSlide();
    });
  }

  function applySectionTransform(withMotion) {
    renderSectionCards();
    els.sectionTrack = document.querySelector('.floor[data-floor="' + floor + '"] .floor-slide-track');
    if (els.sectionTrack) {
      slideTo(els.sectionTrack, "translate3d(" + (-section * 100) + "%,0,0)", withMotion);
    }
  }

  function sectionCount() {
    if (secs().length) return secs().length;
    return 1;
  }

  function applyFloorTransform(withMotion, previousFloor) {
    if (!els.col) els.col = document.getElementById("floors-col");
    if (!els.col) return;
    var y = (floor - 9) * 100;
    var backgrounds = [];
    if (withMotion) {
      var first = Math.min(previousFloor || floor, floor);
      var last = Math.max(previousFloor || floor, floor);
      document.querySelectorAll(".floor").forEach(function (article) {
        var number = Number(article.getAttribute("data-floor"));
        if (number >= first && number <= last) {
          var background = article.querySelector(".scene-art");
          if (background) backgrounds.push(background);
        }
      });
    }
    slideTo(els.col, "translate3d(0," + y + "%,0)", withMotion, backgrounds);
  }
  function goFloor(n, withMotion) {
    if (n < 1 || n > 9 || n === floor && view === "floors") {
      if (view !== "floors") {
        setView("floors");
        applyFloorTransform(false);
      }
      return;
    }
    if (animating) return;
    var previousFloor = floor;
    floor = n;
    section = 0;
    currentVolume = juanId(floor);
    setView("floors");
    updateFloorChrome();
    applyFloorTransform(withMotion !== false, previousFloor);
    setHash();
    persistView();
  }

  function goSection(i, withMotion) {
    var max = sectionCount() - 1;
    if (i < 0 || i > max) return;
    if (secs()[i] && secs()[i].pending) return;
    if (i === section) return;
    if (animating) return;
    section = i;
    applySectionTransform(withMotion !== false);
    setHash();
  }

  function enterCorridor() {
    if (animating || view === "floors") return;
    floor = 1;
    section = 0;
    currentVolume = "juan-1";
    updateFloorChrome();
    applyFloorTransform(false);
    applySectionTransform(false);
    if (reduceMotion()) {
      document.body.classList.remove("is-approaching", "is-approach-swap", "is-approach-settle");
      setView("floors");
      setHash();
      persistView();
      return;
    }
    animating = true;
    document.body.classList.remove("is-approach-swap", "is-approach-settle");
    document.body.classList.add("is-approaching");
    window.setTimeout(function () {
      if (els.floors) {
        els.floors.classList.add("is-on");
        els.floors.setAttribute("aria-hidden", "false");
      }
      document.body.classList.add("is-approach-swap");
    }, 640);
    window.setTimeout(function () {
      setView("floors");
      document.body.classList.remove("is-approaching", "is-approach-swap");
      document.body.classList.add("is-approach-settle");
      setHash();
      persistView();
    }, 1120);
    window.setTimeout(function () {
      document.body.classList.remove("is-approach-settle");
      animating = false;
    }, 1680);
  }
  function enterFromHome() { enterCorridor(); }

  function titleForDetail() {
    if (secs()[section] && !secs()[section].pending) {
      return dayLabel(floor) + " · " + secs()[section].title;
    }
    return (NAMES[juanId(floor)] || LABELS[juanId(floor)] || "笔记");
  }

  function updateReadingNavigation() {
    els.detailTitle.textContent = titleForDetail();
    var current = secs()[section];
    document.querySelectorAll("#view-detail .flow-node").forEach(function (button) {
      var selected = current && button.getAttribute("data-pian") === current.id;
      button.classList.toggle("is-on", !!selected);
      if (selected) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    });
  }

  function applyEditable() {
    if (!els.content) return;
    if (editing) {
      els.content.setAttribute("contenteditable", "true");
      els.content.setAttribute("spellcheck", "false");
    } else {
      els.content.removeAttribute("contenteditable");
    }
  }

  function enhanceDrills() {
    if (!els.content || editing) return;
    els.content.querySelectorAll("details.drill").forEach(function (d) {
      if (d.querySelector(".drill-open")) return;
      var sum = d.querySelector("summary");
      if (!sum) return;
      var key = drillKeyFromSummary(sum.textContent || "");
      if (!key) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "drill-open";
      btn.textContent = "细页";
      btn.setAttribute("data-drill", key);
      sum.appendChild(btn);
    });
  }

  function drillKeyFromSummary(t) {
    if (t.indexOf("积分") >= 0) return "score";
    if (t.indexOf("人群") >= 0 || t.indexOf("比例") >= 0) return "audience";
    if (t.indexOf("作息") >= 0 || t.indexOf("门规") >= 0) return "schedule";
    if (t.indexOf("作业") >= 0 || t.indexOf("导出分享") >= 0) return "homework";
    if (t.indexOf("Agent") >= 0 || t.indexOf("Skill") >= 0 || t.indexOf("寓言") >= 0) return "agent";
    return "";
  }

  function renderJuan(id) {
    currentVolume = id;
    els.content.innerHTML = sanitize(htmlFor(id));
    if (editing) applyEditable();
    else els.content.removeAttribute("contenteditable");
    if (!editing && window.PavilionReading) window.PavilionReading.enhance(els.content, id);
    enhanceDrills();
  }

  function openDetail(pianId) {
    currentVolume = juanId(floor);
    readingAnchor = pianId || "top";
    renderJuan(currentVolume);
    renderFlow();
    updateReadingNavigation();
    setView("detail");
    setHash();
    persistView();
    var openedVolume = currentVolume;
    window.setTimeout(function () {
      if (view !== "detail" || currentVolume !== openedVolume || readingAnchor !== (pianId || "top")) return;
      var target = pianId && pianId !== "top" ? els.content.querySelector("#" + pianId) : null;
      if (target) target.scrollIntoView({ behavior: "auto", block: "start" });
      else els.detailBody.scrollTop = 0;
    }, 40);
  }

  function closeDetail() {
    if (editing) {
      ensureClean().then(function (ok) {
        if (!ok) return;
        exitEdit(true);
        setView("floors");
        setHash();
      });
      return;
    }
    closeAllDrills();
    setView("floors");
    updateFloorChrome();
    applyFloorTransform(false);
    applySectionTransform(false);
    setHash();
  }

  function persistView() {
    try {
      localStorage.setItem(STORE, view === "home" ? "cover" : juanId(floor));
    } catch (e) {}
  }

  function setHash() {
    var h;
    if (view === "home") h = "#home";
    else if (view === "detail") {
      h = "#" + juanId(floor) + "/" + readingAnchor;
    } else {
      h = "#floor-" + floor + (section ? "/" + (section + 1) : "");
    }
    if ((location.hash || "") !== h) {
      try { history.replaceState(null, "", h); } catch (err) {}
    }
    document.title = view === "home" ? "九炼成钢" : ("九炼成钢 · " + (NAMES[juanId(floor)] || LABELS[juanId(floor)] || ""));
  }

  function parseHash() {
    var raw = (location.hash || "").replace(/^#/, "").trim();
    if (!raw || raw === "cover" || raw === "home") return { view: "home" };
    var m = raw.match(/^(?:floor-)?(?:juan-)?(\d+)(?:\/(\d+)|\/(pian-\d+|top))?$/);
    if (m) {
      var n = Math.max(1, Math.min(9, parseInt(m[1], 10)));
      var sec = 0;
      var pian = m[3] || "";
      if (m[2]) sec = Math.max(0, parseInt(m[2], 10) - 1);
      if (pian && pian.indexOf("pian-") === 0) {
        var idx = secs(n).findIndex(function (s) { return s.id === pian; });
        if (idx >= 0) sec = idx;
        return { view: "detail", floor: n, section: sec, pian: pian };
      }
      if (pian === "top") return { view: "detail", floor: n, section: 0, pian: "top" };
      return { view: "floors", floor: n, section: sec };
    }
    return { view: "home" };
  }

  function applyRoute(parsed, fromHomeUnlock) {
    if (!parsed || parsed.view === "home") {
      setView("home");
      persistView();
      document.title = "九炼成钢";
      return;
    }
    floor = parsed.floor || 1;
    section = Math.min(parsed.section || 0, sectionCount() - 1);
    currentVolume = juanId(floor);
    if (parsed.view === "detail") {
      if (remoteReady && secs()[section] && secs()[section].pending) {
        section = 0;
        parsed.pian = "top";
      }
      updateFloorChrome();
      applyFloorTransform(false);
      openDetail(parsed.pian || (secs()[section] && secs()[section].id) || "top");
      return;
    }
    if (fromHomeUnlock) {
      setView("floors");
      updateFloorChrome();
      applyFloorTransform(false);
      applySectionTransform(false);
      setHash();
      persistView();
    } else {
      setView("floors");
      updateFloorChrome();
      applyFloorTransform(false);
      applySectionTransform(false);
      setHash();
      persistView();
    }
  }

  /* —— 下钻内容（来自课堂笔记，不编造数字） —— */
  var DRILLS = {
    score: {
      title: "积分规则（100 分制）",
      html: "<p>五项合计 100 分。考勤、笔记、准点由 AI 打分；课堂由助教打分；作品由老师打分。会公布排行榜。</p>"
        + "<button class='l3-link' data-l3='score-attend'>考勤 10 分 · AI</button>"
        + "<button class='l3-link' data-l3='score-class'>课堂 20 分 · 助教</button>"
        + "<button class='l3-link' data-l3='score-notes'>笔记 20 分 · AI</button>"
        + "<button class='l3-link' data-l3='score-ontime'>准点 10 分 · AI</button>"
        + "<button class='l3-link' data-l3='score-work'>作品 40 分 · 老师</button>"
        + "<p>本期北京站相比杭州，讲的时间少一点，做的时间更多。上期有学员因迟到扣分一度垫底，最后所在组仍是冠军组。前两天分低，不必灰心。</p>"
    },
    "score-attend": { title: "考勤 10 分", html: "<p>准时 10 分；迟到 5 分；迟到超过 30 分钟 0 分。每节课扫码签到，一天里迟到最多的那次算数。请了病假、事假的那天不算。每天 9:30 到课，本期比以往 10 点上课更早。</p>" },
    "score-class": { title: "课堂 20 分", html: "<p>人在、在做、卡住会问，20 分；常走神、不动手、不问，10 分；玩手机、做别的、离场，0 分。看你认不认真，不看你快不快。基础差、跟得慢，认真就是满分。</p>" },
    "score-notes": { title: "笔记 20 分", html: "<p>每天交一份 HTML 笔记，里面写三件事：今天学会了啥、卡在哪了、回店里能用在哪。三句话写得实在、提到了店里的事，20 分；写得太空，10 分；没写，0 分。只看内容，不看排版。</p>" },
    "score-ontime": { title: "准点 10 分", html: "<p>早上 8 点前交、而且达标，10 分；10 点前补交，5 分；没完成，0 分。「达标」就是当天黑板上写的那 3 条，做到了就算。</p>" },
    "score-work": { title: "作品 40 分", html: "<p>做到当天那 3 条，约 30 分；视频也发出去了（第 5 天起），约 35 分；做得特别好，最高 40 分。老师打多少就是多少，满分 40，没有名额限制。大家的分主要差在这一项。</p>" },
    audience: {
      title: "人群比例",
      html: "<p>课堂用一组比例，说明「用到什么程度的人」有多少。</p>"
        + "<div class='tier-bars' role='list'><div class='tier'><span class='tier-n'>约 75%</span><div class='tier-track'><i class='w75'></i></div><span class='tier-l'>完全不用 AI</span></div><div class='tier'><span class='tier-n'>约 20%</span><div class='tier-track'><i class='w20'></i></div><span class='tier-l'>只用免费 AI</span></div><div class='tier'><span class='tier-n'>约 0.3%</span><div class='tier-track'><i class='w03'></i></div><span class='tier-l'>付费专业 / 高级模型</span></div><div class='tier'><span class='tier-n'>约 0.0006%</span><div class='tier-track'><i class='w0006'></i></div><span class='tier-l'>顶尖内部模型（课堂估计约 2000～5000 人）</span></div></div>"
        + "<p>现场互动：完全没用过 AI 的学员为零；给 AI 充过钱的大约四分之一，课堂认为已经超过市面 95% 的人；付费用过国外模型的，当时只有两人。课程预期是：结课后知道顶尖模型怎么用、能跟上行业资讯，站到超越 99% 的位置。</p>"
    },
    schedule: {
      title: "每日作息与课堂门规",
      html: "<ul class='timeline'><li><span class='t-when'>09:30</span><span class='t-what'>到课签到（本期比以往 10 点上课更早）</span></li><li><span class='t-when'>上午</span><span class='t-what'>理念、结构、开营现场、环境工具起步</span></li><li><span class='t-when'>午休前后</span><span class='t-what'>通义听悟与科学上网等环境配置</span></li><li><span class='t-when'>下午</span><span class='t-what'>谷歌账号、翻译、输入法；Grok Bot 安装与资讯 Bot</span></li><li><span class='t-when'>晚上</span><span class='t-what'>寓言解释、云电脑实操、饮食助手、额度与作业</span></li><li><span class='t-when'>晚自习</span><span class='t-what'>助教陪伴至约 12:30；作业次日 8 点前提交</span></li></ul>"
        + "<button class='l3-link' data-l3='rules'>课堂门规要点</button>"
    },
    rules: { title: "课堂门规要点", html: "<p>认真动手比速度更重要。基础差、跟得慢，认真仍是满分。前两天内容相对简单，量力而为。上期中途有 4 人去医院做心电图，1 人退课；别一上来就「得瑟」。各老师可能用力过猛，状态会再调整。</p>" },
    agent: {
      title: "Bot、Agent 与 Skill",
      html: "<p>晚上先做一个「专业名词解释 Bot」，再用故事把三个词钉住。</p>"
        + "<button class='l3-link' data-l3='agent-bot'>Bot：对话式入口</button>"
        + "<button class='l3-link' data-l3='agent-agent'>Agent：会持续把事做成</button>"
        + "<button class='l3-link' data-l3='agent-skill'>Skill：针对任务的说明书</button>"
    },
    "agent-bot": { title: "Bot", html: "<p>对话式 AI 与个人入口。可以是一个专门回答某类问题的机器人，例如「专业名词解释 Bot」或每日资讯 Bot。它是你和系统说话的那一面。</p>" },
    "agent-agent": { title: "Agent", html: "<p>Agent 不只是问答，而是会持续把事做成的智能体：接住目标、调用工具、按步骤推进，直到交出结果。课堂用寓言把它和「只回答一句」的对话模型分开。</p>" },
    "agent-skill": { title: "Skill", html: "<p>Skill 是针对某一类任务的说明书：告诉 Agent 用什么步骤、什么标准、什么工具。同一套 Bot，换一份 Skill，就能改做另一件事。</p>" },
    homework: {
      title: "三项作业与公开平台",
      html: "<p>晚自习助教陪伴至约 12:30；作业次日 8 点前。</p>"
        + "<button class='l3-link' data-l3='hw-html'>HTML 笔记</button>"
        + "<button class='l3-link' data-l3='hw-quiz'>课程自测</button>"
        + "<button class='l3-link' data-l3='hw-team'>Bot 团队</button>"
        + "<button class='l3-link' data-l3='hw-share'>导出分享与公开平台</button>"
    },
    "hw-html": { title: "HTML 笔记", html: "<p>把课程发放的网页技能包交给 AI，结合自己的录音与笔记，生成可在浏览器打开的 HTML。内容与视觉都会看；太丑可能酌情扣分。</p>" },
    "hw-quiz": { title: "课程自测", html: "<p>用考核 skill 让 Bot 出 20 道题（每题 1 分），作答后生成成绩报告。该项约 20 分，只看报告结果。</p>" },
    "hw-team": { title: "Bot 团队", html: "<p>自建至少 3 个全新 Bot，说明分工、关系与对自己的帮助；导出分享，并上传到公开平台。没有思路时，可让 AI 连问你十个问题，把生活需求问出来，再拆成三个 Bot。</p>" },
    "hw-share": { title: "导出分享与公开平台", html: "<p>导出：Bot 右上角「分享」→ 创建副本 / 发布，生成可分享链接。公开平台融合了多地「大冰的小屋」场景；约 80 个座位。要求每人上传自己最认可的 Bot（课堂要求至少 2 个）。上传：打开公开链接 → 公开投稿 → 填入个人密钥 → 粘贴 Bot 链接 → 选颜色等 → 上传并公开。他人复用：打开介绍 → 复制到我的 Grok Bot → 添加。分享会带上技能与要求类信息，但对话内容不泄露。</p>" }
  };

  function openDrill(key) {
    var data = DRILLS[key];
    if (!data) return;
    drillStack.push(key);
    renderDrill();
  }
  function renderDrill() {
    if (!drillStack.length) {
      els.drillLayer.classList.remove("is-on");
      els.drillPane.innerHTML = "";
      return;
    }
    var key = drillStack[drillStack.length - 1];
    var data = DRILLS[key];
    els.drillLayer.classList.add("is-on");
    els.drillCrumb.textContent = drillStack.map(function (k) { return (DRILLS[k] && DRILLS[k].title) || k; }).join(" · ");
    els.drillPane.innerHTML = "<h2>" + data.title + "</h2>" + data.html;
  }
  function closeOneDrill() {
    if (!drillStack.length) return false;
    drillStack.pop();
    renderDrill();
    return true;
  }
  function closeAllDrills() {
    drillStack = [];
    renderDrill();
  }

  /* —— 编辑 —— */
  function markDirty() {
    dirty = true;
    setStatus("有未保存的修改", "");
  }
  function currentOwner() { return OWNER; }
  function isOwnerUser(u) {
    if (!u) return false;
    if (u.email && u.email.toLowerCase() === OWNER) return true;
    return false;
  }
  function stashIfEditing() {
    if (!editing || !els.content) return;
    var html = els.content.innerHTML;
    var title = extractTitle(html);
    volumeStore[currentVolume] = { title: title, html: html, dirtyLocal: dirty };
  }
  function saveCurrent() {
    return new Promise(function (resolve, reject) {
      if (!fb) { alertZh("未能连接云端，请稍后重试。"); reject(new Error("offline")); return; }
      if (!els.content) { reject(new Error("no content")); return; }
      var html = sanitize(els.content.innerHTML);
      if (isPlaceholder(currentVolume, html)) html = emptyHtml(currentVolume);
      var title = extractTitle(html);
      setStatus("正在保存…", "");
      fb.db.collection("notes").doc(currentVolume).set({
        id: currentVolume,
        title: title || "",
        html: html,
        updated: Date.now()
      }).then(function () {
        volumeStore[currentVolume] = { title: title, html: html };
        if (title) NAMES[currentVolume] = title;
        if (floor >= 3) { syncFloor(floor); renderFlow(); updateReadingNavigation(); }
        dirty = false;
        snapshot = html;
        setStatus("已保存", "is-ok");
        updateFloorChrome();
        resolve();
      }).catch(function (err) {
        setStatus("保存失败，请再试一次。", "is-err");
        reject(err);
      });
    });
  }
  function ensureClean() {
    if (!editing || !dirty) return Promise.resolve(true);
    return confirmLeave().then(function (choice) {
      if (choice === "cancel") return false;
      if (choice === "discard") { dirty = false; return true; }
      return saveCurrent().then(function () { return true; }).catch(function () { return false; });
    });
  }
  function enterEdit(user) {
    if (!isOwnerUser(user)) return;
    editing = true;
    document.body.classList.add("is-editing");
    dirty = false;
    if (view !== "detail") {
      openDetail(secs()[section] ? secs()[section].id : "top");
    }
    if (window.PavilionReading) window.PavilionReading.clean(els.content);
    snapshot = els.content.innerHTML;
    applyEditable();
    setStatus("点击正文即可改字，改完请保存。", "");
  }
  function exitEdit(discard) {
    if (editing && els.content) {
      if (discard && snapshot != null) els.content.innerHTML = snapshot;
      els.content.removeAttribute("contenteditable");
      if (isPlaceholder(currentVolume, els.content.innerHTML)) {
        els.content.innerHTML = emptyHtml(currentVolume);
      }
    }
    editing = false;
    dirty = false;
    snapshot = "";
    document.body.classList.remove("is-editing");
    setStatus("", "");
    if (window.PavilionReading) window.PavilionReading.enhance(els.content, currentVolume);
    enhanceDrills();
    updateFloorChrome();
  }
  function signInOwner() {
    if (!fb) return Promise.reject(new Error("offline"));
    var provider = new firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    try { sessionStorage.setItem("jlcg-want-edit", "1"); } catch (e) {}
    return fb.auth.signInWithPopup(provider).catch(function (err) {
      var code = err && err.code;
      if (code === "auth/popup-blocked" || code === "auth/cancelled-popup-request") {
        setStatus("弹出窗口被拦截，正在改用跳转登录。", "");
        return fb.auth.signInWithRedirect(provider);
      }
      if (code === "auth/popup-closed-by-user") return Promise.reject(new Error("closed"));
      return Promise.reject(err);
    });
  }
  function refuseOther(user) {
    var msg = "此账号无权著录。仅允许指定邮箱进入编辑。";
    if (user && fb) {
      return fb.auth.signOut().catch(function () {}).then(function () { return alertZh(msg); });
    }
    return alertZh(msg);
  }
  function requestEdit() {
    if (editing) return;
    if (!fb) { alertZh("未能连接云端，请稍后重试。"); return; }
    var u = fb.auth.currentUser;
    if (u) {
      if (!isOwnerUser(u)) { refuseOther(u); return; }
      if (u.emailVerified === false) { alertZh("请先完成该谷歌账号的邮箱验证。"); return; }
      enterEdit(u);
      return;
    }
    setStatus("正在登录…", "");
    signInOwner().then(function (cred) {
      var user = cred && cred.user;
      if (!user) return;
      if (!isOwnerUser(user)) return refuseOther(user);
      enterEdit(user);
    }).catch(function (err) {
      setStatus("", "");
      if (err && err.message === "closed") return;
      alertZh("登录未能完成，请再试一次。");
    });
  }
  function requestExit() {
    ensureClean().then(function (ok) { if (ok) exitEdit(true); });
  }
  function requestRevert() {
    if (!editing) return;
    var go = function () {
      els.content.innerHTML = snapshot || sanitize(htmlFor(currentVolume));
      if (editing && isPlaceholder(currentVolume, els.content.innerHTML)) els.content.innerHTML = starterHtml(currentVolume);
      dirty = false;
      setStatus("已撤销本次修改", "");
    };
    if (!dirty) { go(); return; }
    dialog("撤销后，本次尚未保存的改动将丢失。是否撤销？", [
      { label: "撤销", value: true, primary: true },
      { label: "取消", value: false }
    ]).then(function (ok) { if (ok) go(); });
  }

  function loadRemote() {
    var endpoint = "https://firestore.googleapis.com/v1/projects/ai-xunlianying-notes/databases/(default)/documents/notes/";
    if (!window.DOMPurify) { updateFloorChrome(); return Promise.resolve(); }
    var changed = {};
    var jobs = [];
    for (var n = 2; n <= 9; n++) {
      (function (id) {
        jobs.push(fetch(endpoint + id, { credentials: "omit" }).then(function (response) {
          if (!response.ok) return null;
          return response.json();
        }).then(function (document) {
          if (!document || !document.fields || !document.fields.html) return;
          var fields = document.fields;
          var d = { html: fields.html.stringValue, title: fields.title && fields.title.stringValue };
          if (typeof d.html !== "string") return;
          var html = sanitize(d.html);
          if (id === "juan-1" && isStaleJuan1(html)) return;
          if (id === "juan-2" && isPlaceholder(id, html)) return;
          var title = (typeof d.title === "string" ? d.title : extractTitle(html)).slice(0, 200);
          changed[id] = html !== sanitize(htmlFor(id));
          volumeStore[id] = { title: title, html: html };
          if (title) NAMES[id] = title;
          var day = Number(id.slice(5));
          if (day >= 3) syncFloor(day);
        }).catch(function () {}));
      })(juanId(n));
    }
    return Promise.all(jobs).then(function () {
      remoteReady = true;
      updateFloorChrome();
      if (!editing && !dirty && view === "detail" && changed[currentVolume]) {
        var wanted = readingAnchor;
        var index = secs().findIndex(function (s) { return s.id === wanted && !s.pending; });
        if (index >= 0) section = index;
        if (wanted !== "top" && !els.content.querySelector("#" + wanted) && index < 0) wanted = "top";
        openDetail(wanted);
      }
    });
  }

  /* —— 交互 —— */
  function onWheel(e) {
    if (view !== "floors" || animating) return;
    if (Math.abs(e.deltaX) < 1 && Math.abs(e.deltaY) < 1) return;
    e.preventDefault();
    var horiz = e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY);
    if (horiz) {
      if (e.deltaX > 18 || (e.shiftKey && e.deltaY > 18)) goSection(section + 1, true);
      else if (e.deltaX < -18 || (e.shiftKey && e.deltaY < -18)) goSection(section - 1, true);
    } else {
      if (e.deltaY < -24) goFloor(floor + 1, true);
      else if (e.deltaY > 24) goFloor(floor - 1, true);
    }
  }

  var ptr = { on: false, x: 0, y: 0, dx: 0, dy: 0 };
  function onPointerDown(e) {
    if (view !== "floors" || animating) return;
    if (e.target.closest && (e.target.closest("button") || e.target.closest("a") || e.target.closest(".card-inner"))) return;
    ptr.on = true; ptr.x = e.clientX; ptr.y = e.clientY; ptr.dx = 0; ptr.dy = 0;
  }
  function onPointerMove(e) {
    if (!ptr.on) return;
    ptr.dx = e.clientX - ptr.x;
    ptr.dy = e.clientY - ptr.y;
  }
  function onPointerUp() {
    if (!ptr.on) return;
    ptr.on = false;
    var ax = Math.abs(ptr.dx), ay = Math.abs(ptr.dy);
    if (ax < 36 && ay < 36) return;
    if (ay > ax) {
      if (ptr.dy < 0) goFloor(floor + 1, true);
      else goFloor(floor - 1, true);
    } else {
      if (ptr.dx < 0) goSection(section + 1, true);
      else goSection(section - 1, true);
    }
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-enter], .pavilion, #home-enter, .home-plaque");
    if (t && view === "home") { e.preventDefault(); enterFromHome(); return; }

    var back = e.target.closest("[data-back-home]");
    if (back) { e.preventDefault(); setView("home"); setHash(); persistView(); return; }

    var backFloor = e.target.closest("[data-back-floor]");
    if (backFloor) { e.preventDefault(); closeDetail(); return; }

    var fd = e.target.closest(".floor-dots button");
    if (fd) { goFloor(Number(fd.getAttribute("data-floor")), true); return; }

    var sd = e.target.closest(".sec-dots button");
    if (sd) {
      var si = Number(sd.getAttribute("data-sec"));
      if (!isNaN(si)) goSection(si, true);
      return;
    }

    var card = e.target.closest("[data-open-note]");
    if (card) {
      var pid = card.getAttribute("data-open-note");
      if (pid === "top") openDetail("top");
      else {
        var idx = secs().findIndex(function (s) { return s.id === pid; });
        if (idx >= 0) section = idx;
        openDetail(pid);
      }
      return;
    }

    var flow = e.target.closest(".flow-node[data-pian]");
    if (flow) {
      var id = flow.getAttribute("data-pian");
      readingAnchor = id;
      var el = els.content.querySelector("#" + id);
      if (el) el.scrollIntoView({ behavior: "auto", block: "start" });
      var i2 = secs().findIndex(function (s) { return s.id === id; });
      if (i2 >= 0) section = i2;
      updateReadingNavigation();
      setHash();
      return;
    }

    var drillBtn = e.target.closest("[data-drill]");
    if (drillBtn) {
      e.preventDefault();
      e.stopPropagation();
      openDrill(drillBtn.getAttribute("data-drill"));
      return;
    }
    var l3 = e.target.closest("[data-l3]");
    if (l3) { e.preventDefault(); openDrill(l3.getAttribute("data-l3")); return; }

    var closeDrill = e.target.closest("[data-close-drill]");
    if (closeDrill) { e.preventDefault(); closeOneDrill(); return; }

    if (e.target === els.drillLayer) { closeOneDrill(); return; }

    var a = e.target.closest && e.target.closest("#note-content a[href^='#pian-']");
    if (a) {
      var hid = (a.getAttribute("href") || "").replace(/^#/, "");
      var hel = hid && els.content.querySelector("#" + hid);
      if (!hel) return;
      readingAnchor = hid;
      e.preventDefault();
      hel.scrollIntoView({ behavior: "auto", block: "start" });
      var index = secs().findIndex(function (s) { return s.id === hid; });
      if (index >= 0) section = index;
      updateReadingNavigation();
      setHash();
    }
  });

  
  els.home.addEventListener("wheel", function (e) {
    if (view !== "home") return;
    if (e.deltaY > 28) { e.preventDefault(); enterFromHome(); }
  }, { passive: false });
  var homePtr = { on: false, y: 0 };
  els.home.addEventListener("pointerdown", function (e) {
    if (view !== "home") return;
    homePtr.on = true; homePtr.y = e.clientY;
  });
  els.home.addEventListener("pointerup", function (e) {
    if (!homePtr.on) return;
    homePtr.on = false;
    if (homePtr.y - e.clientY > 48) enterFromHome();
  });

  els.floors.addEventListener("wheel", onWheel, { passive: false });
  els.floors.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);
  window.addEventListener("pointercancel", onPointerUp);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && els.biMask && !els.biMask.hidden) return;
    if (e.key === "Escape") {
      if (closeOneDrill()) return;
      if (view === "detail") { closeDetail(); return; }
      if (view === "floors") { setView("home"); setHash(); persistView(); return; }
      return;
    }
    if ((e.metaKey || e.ctrlKey) && e.key === "s") {
      if (editing) { e.preventDefault(); saveCurrent().catch(function () {}); }
      return;
    }
    if (view !== "floors" || animating) return;
    if (e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); goFloor(floor + 1, true); }
    else if (e.key === "ArrowDown" || e.key === "PageDown") { e.preventDefault(); goFloor(floor - 1, true); }
    else if (e.key === "ArrowRight") { e.preventDefault(); goSection(section + 1, true); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); goSection(section - 1, true); }
    else if (e.key === "Enter" && secs().length) {
      var s = secs()[section];
      if (s && !s.pending) openDetail(s.id);
    }
    else if (e.key === "Enter" && isWritten(floor)) openDetail("top");
  });

  els.btnEdit.addEventListener("click", requestEdit);
  els.btnSave.addEventListener("click", function () {
    if (view !== "detail") { setStatus("请先进入笔记再保存。", ""); return; }
    saveCurrent().catch(function () {});
  });
  els.btnRevert.addEventListener("click", requestRevert);
  els.btnExit.addEventListener("click", requestExit);
  els.content.addEventListener("input", markDirty);
  els.content.addEventListener("paste", function () { setTimeout(markDirty, 0); });

  window.addEventListener("hashchange", function () {
    var parsed = parseHash();
    if (activeSlide) {
      if (parsed.view === view && parsed.floor === floor && parsed.section === section) return;
      cancelSlide();
    }
    if (animating) return;
    if (editing && dirty) {
      ensureClean().then(function (ok) {
        if (!ok) { setHash(); return; }
        applyRoute(parsed, false);
      });
      return;
    }
    applyRoute(parsed, false);
  });

  window.addEventListener("beforeunload", function (e) {
    if (editing && dirty) { e.preventDefault(); e.returnValue = ""; }
  });

  if (fb) {
    fb.auth.getRedirectResult().then(function (res) {
      var want = false;
      try { want = sessionStorage.getItem("jlcg-want-edit") === "1"; sessionStorage.removeItem("jlcg-want-edit"); } catch (e) {}
      if (res && res.user) {
        if (!isOwnerUser(res.user)) return refuseOther(res.user);
        if (want) {
          floor = 1; section = 0;
          openDetail("pian-1");
          enterEdit(res.user);
        }
      }
    }).catch(function () {});
  }

  function resolveInitial() {
    var raw = (location.hash || "").replace(/^#/, "").trim();
    if (!raw || raw === "home" || raw === "cover") return { view: "home" };
    return parseHash();
  }

  if (!els.col) els.col = document.getElementById("floors-col");
  if (!els.content) els.content = document.getElementById("note-content");
  if (!els.floors) els.floors = document.getElementById("view-floors");
  if (!els.detailBody) els.detailBody = document.getElementById("detail-body");
  for (var day = 3; day <= 9; day++) syncFloor(day);
  var initial = resolveInitial();
  if (initial.view !== "home" && document.documentElement.classList.contains("opening-pending")) {
    document.addEventListener("pavilion-opening-complete", function () {
      applyRoute(resolveInitial(), false);
    }, { once: true });
  } else {
    applyRoute(initial, false);
  }
  updateFloorChrome();
  loadRemote();
})();
