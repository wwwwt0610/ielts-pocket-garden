const STORAGE_KEY = "ielts-pocket-garden-v1";

const dailyPlans = [
  {
    title: "绿芽日：轻轻动一下",
    note: "今天只要维持手感。适合课业很满、脑子已经累的时候。",
    tasks: [
      ["words", "复习 12 个旧词", "只看熟词和易忘词，不背新单词。", 8],
      ["listen", "听 1 段 3-5 分钟英语", "BBC 6 Minute English 或雅思 Section 1 片段。", 10],
      ["speak", "回答 1 个 Part 1 问题", "录音 45-60 秒，听一遍就好。", 8],
      ["win", "写下今天学到的 1 句话", "一句英文或一个表达都算。", 4]
    ]
  },
  {
    title: "小步日：听说各一点",
    note: "你的基础不错，真正要补的是输出自信和听力细节。",
    tasks: [
      ["words", "复习 15 个词 + 新增 5 个词", "新词来自听力或阅读，不孤立硬背。", 10],
      ["listen", "精听 5 分钟", "先听大意，再听写 3 句，再对照原文。", 15],
      ["speak", "Part 1 连答 3 题", "重点是不断句，不追求高级词。", 10],
      ["shadow", "跟读 1 分钟", "模仿重音和停顿，录一次。", 5]
    ]
  },
  {
    title: "表达日：让嘴巴热起来",
    note: "口语不好不是能力差，多半是调用速度还没练起来。",
    tasks: [
      ["warm", "口语热身 3 分钟", "描述眼前的物品、今天的课或晚饭。", 5],
      ["speak", "Part 2 提纲 1 题", "准备 4 个关键词，然后说 90 秒。", 15],
      ["phrase", "积累 3 个口语表达", "比如 actually, to be honest, what impressed me was...", 8],
      ["review", "听自己的录音并改 1 处", "只改一个问题，别把自己审判一遍。", 8]
    ]
  },
  {
    title: "安静日：阅读和词汇",
    note: "今天对嘴巴友好一点，用低压力输入补能量。",
    tasks: [
      ["words", "复习 20 个词", "按 1天、3天、7天、14天间隔回看。", 12],
      ["read", "读一小段英文", "雅思阅读段落、BBC 新闻短文都可以。", 12],
      ["sentence", "摘 2 个好句", "关注连接词、让步、因果表达。", 8],
      ["speak", "用摘句造 2 句自己的话", "说出来，不用写很久。", 6]
    ]
  },
  {
    title: "整合日：有一点挑战",
    note: "每周最多安排 1-2 次这种日子，给你明显进步感。",
    tasks: [
      ["listen", "做 10 道听力小题", "只做一个 Section 或半个 Section。", 18],
      ["check", "整理错因", "听漏词、同义替换、数字拼写，选一个标签。", 8],
      ["speak", "Part 2 录音 1 题", "用 1 分钟准备，讲 90 秒。", 12],
      ["words", "把错题里的词加入复习盒", "不超过 5 个。", 2]
    ]
  },
  {
    title: "复盘日：把进步看见",
    note: "复盘不是补作业，是帮大脑确认“我确实在变强”。",
    tasks: [
      ["review", "回看本周记录", "找出做得最顺的一天。", 8],
      ["words", "复习本周新增词", "会的移出，不会的留下。", 12],
      ["speak", "重录本周一个旧题", "比较第一次和这一次。", 12],
      ["plan", "给下周选一个小目标", "例如 Part 1 少卡顿、数字听写更稳。", 5]
    ]
  },
  {
    title: "休息保温日",
    note: "休息也是计划的一部分。只做超轻量，给紧张学业留空间。",
    tasks: [
      ["listen", "泛听 5 分钟", "边走路边听也可以，不做题。", 5],
      ["words", "看 8 个熟词", "看到认识就划掉。", 5],
      ["joy", "收藏一句喜欢的英文", "来自歌、剧、文章都可以。", 3]
    ]
  }
];

const prompts = [
  {
    type: "Part 1",
    question: "What do you usually do after a busy day?",
    hint: "先说 directly answer，再补 reason 和 example。",
    model: "After a busy day, I usually take a short walk or listen to something relaxing. It helps me switch off from schoolwork and clear my mind. If I still have energy, I may review a few English words, but I try to keep it light.",
    upgrade: "下次可以加入一个具体场景：after a long lecture / on my way back to the dorm。"
  },
  {
    type: "Part 1",
    question: "Do you prefer studying alone or with other people?",
    hint: "用 I tend to... because... 先把话说顺。",
    model: "I tend to study alone when I need deep focus, because I can follow my own pace and avoid distractions. But for speaking practice, I prefer studying with a partner, since real interaction makes me less nervous.",
    upgrade: "可以用 contrast 结构：alone for input, with others for output。"
  },
  {
    type: "Part 1",
    question: "What kind of weather makes you feel comfortable?",
    hint: "描述感受时加一个具体场景。",
    model: "I feel most comfortable on mild sunny days, especially when there is a light breeze. That kind of weather makes it easier for me to walk outside, and I usually feel more energetic and less stressed.",
    upgrade: "加入感官细节：light breeze, fresh air, soft sunlight。"
  },
  {
    type: "Part 2",
    question: "Describe a skill you would like to improve.",
    hint: "按 what, why, how, feeling 四点说。",
    model: "A skill I would like to improve is speaking English more naturally. I can understand a lot when I read, but when I speak, I sometimes hesitate and search for words. I plan to practise with short recordings every week and reuse useful phrases. If I become more fluent, I will feel much more confident in academic and daily situations.",
    upgrade: "Part 2 重点不是词难，而是结构完整。按 what-why-how-result 说就很稳。"
  },
  {
    type: "Part 2",
    question: "Describe a person who encouraged you.",
    hint: "先讲关系，再讲具体一次鼓励。",
    model: "I would like to talk about one of my teachers, who encouraged me when I was preparing for an important exam. I was worried about my performance, but she told me to focus on the process rather than the result. What impressed me most was that she gave me practical advice instead of empty comfort. Her support made me calmer and more determined.",
    upgrade: "用 one specific moment 拉开细节，会比泛泛夸人更像高分答案。"
  },
  {
    type: "Part 3",
    question: "Why do some people find it hard to speak a foreign language?",
    hint: "给两个原因：心理压力和练习环境。",
    model: "I think there are two main reasons. First, many learners are afraid of making mistakes, so they overthink every sentence before speaking. Second, they may not have enough chances to use the language in real conversations. As a result, their knowledge stays passive, even if their reading or grammar is quite good.",
    upgrade: "Part 3 可以用 First / Second / As a result，逻辑清楚比堆高级词更重要。"
  }
];

const funCards = [
  {
    title: "影视剧 3 分钟影子跟读",
    tag: "趣味口语",
    body: "选一段生活类片段，只跟读 3 句：一句普通陈述、一句情绪表达、一句追问。不要追求整段背诵。",
    link: "https://www.bbc.co.uk/learningenglish/"
  },
  {
    title: "BBC English at the Movies",
    tag: "表达积累",
    body: "适合学自然表达。每次只记 1 个短语，然后用它回答一个雅思 Part 1 问题。",
    link: "https://www.bbc.co.uk/learningenglish/english/features/english-at-the-movies"
  },
  {
    title: "雅思常考主题盲盒",
    tag: "高频话题",
    body: "随机挑 education, technology, work, environment, health, travel 中一个主题，说 60 秒。",
    link: "https://ieltsliz.com/ielts-speaking-free-lessons-essential-tips/"
  },
  {
    title: "错题变口语",
    tag: "听力联动",
    body: "把听力错题里的场景改成口语素材：预约、课程、旅行、住宿、图书馆，很像 Part 1 生活话题。",
    link: "https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-practice-tests"
  }
];

const mockQuestions = [
  "Speaking Part 1: What do you do to relax when your schedule is full?",
  "Speaking Part 2: Describe a time when you learned something useful from a video.",
  "Speaking Part 3: Do you think online learning can replace face-to-face classes?",
  "Listening mini-task: 听 3-5 分钟校园/预约场景，记录 names, numbers, dates 三类信息。",
  "Reading mini-task: 读一段科普文章，找出 2 个同义替换和 1 个转折句。"
];

const ieltsWordbook = [
  { word: "sustainable", meaning: "可持续的", topic: "Environment", example: "Cities need more sustainable transport systems." },
  { word: "congestion", meaning: "交通拥堵；拥塞", topic: "Cities", example: "Traffic congestion is a common problem in large cities." },
  { word: "subsidy", meaning: "补贴", topic: "Government", example: "The government could offer subsidies for public transport." },
  { word: "curriculum", meaning: "课程体系", topic: "Education", example: "A balanced curriculum should include practical skills." },
  { word: "distraction", meaning: "分心的事物", topic: "Study", example: "Mobile phones can become a major distraction for students." },
  { word: "accessible", meaning: "可获得的；无障碍的", topic: "Society", example: "Online courses make education more accessible." },
  { word: "innovation", meaning: "创新", topic: "Technology", example: "Technological innovation has changed the way we communicate." },
  { word: "privacy", meaning: "隐私", topic: "Technology", example: "People are increasingly worried about online privacy." },
  { word: "well-being", meaning: "身心健康；幸福感", topic: "Health", example: "Regular exercise is important for mental well-being." },
  { word: "sedentary", meaning: "久坐的", topic: "Health", example: "A sedentary lifestyle may lead to health problems." },
  { word: "commute", meaning: "通勤", topic: "Work", example: "A long commute can make people feel tired before work starts." },
  { word: "flexible", meaning: "灵活的", topic: "Work", example: "Flexible working hours can improve productivity." },
  { word: "preserve", meaning: "保护；保存", topic: "Culture", example: "Museums help preserve local history and culture." },
  { word: "authentic", meaning: "真实的；地道的", topic: "Culture", example: "Tourists often look for authentic local experiences." },
  { word: "affordable", meaning: "负担得起的", topic: "Money", example: "Young people need more affordable housing options." },
  { word: "prioritize", meaning: "优先考虑", topic: "Planning", example: "Students should prioritize tasks when they are busy." },
  { word: "efficient", meaning: "高效的", topic: "Productivity", example: "An efficient study plan saves time and reduces stress." },
  { word: "evidence", meaning: "证据", topic: "Academic", example: "Academic writing should be supported by clear evidence." },
  { word: "interpret", meaning: "理解；解释", topic: "Academic", example: "It is important to interpret data carefully." },
  { word: "resilient", meaning: "有韧性的；适应力强的", topic: "Personal Growth", example: "Resilient learners recover quickly from setbacks." }
];

const listeningDrills = [
  {
    scene: "Campus",
    title: "Library appointment",
    audio: "The library workshop has been moved from Tuesday morning to Thursday afternoon.",
    answer: ["library", "workshop", "Thursday", "afternoon"],
    tip: "注意时间改动：from Tuesday morning to Thursday afternoon。"
  },
  {
    scene: "Travel",
    title: "Hotel booking",
    audio: "The guest wants a quiet room on the third floor with breakfast included.",
    answer: ["quiet", "third", "floor", "breakfast"],
    tip: "雅思听力常考 room type, floor, meal included。"
  },
  {
    scene: "Study",
    title: "Course advice",
    audio: "The tutor suggests choosing statistics because it will be useful for the research project.",
    answer: ["statistics", "useful", "research", "project"],
    tip: "听因果关系：because 后面通常是答案线索。"
  },
  {
    scene: "Work",
    title: "Part-time job",
    audio: "Applicants need to be available on weekends and have basic computer skills.",
    answer: ["weekends", "basic", "computer", "skills"],
    tip: "招聘场景常考 availability 和 skills。"
  }
];

const defaultState = {
  logs: {},
  words: [],
  promptIndex: 0,
  records: [],
  wordbook: {},
  wordbookIndex: 0,
  listeningIndex: 0
};

let state = loadState();
let timerId = null;
let secondsLeft = 90;

const todayKey = new Date().toISOString().slice(0, 10);
const plan = dailyPlans[getDayIndex()];

function loadState() {
  try {
    const loaded = { ...defaultState, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") };
    if (!Array.isArray(loaded.records)) loaded.records = [];
    if (!Array.isArray(loaded.words)) loaded.words = [];
    if (!loaded.wordbook || typeof loaded.wordbook !== "object") loaded.wordbook = {};
    if (typeof loaded.wordbookIndex !== "number") loaded.wordbookIndex = 0;
    if (typeof loaded.listeningIndex !== "number") loaded.listeningIndex = 0;
    return loaded;
  } catch {
    return { ...defaultState };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getDayIndex() {
  return getDayIndexForDate(new Date());
}

function getDayIndexForDate(date) {
  const start = new Date("2026-07-01T00:00:00");
  const diff = Math.floor((date - start) / 86400000);
  return Math.abs(diff) % dailyPlans.length;
}

function todayLog() {
  if (!state.logs[todayKey]) state.logs[todayKey] = {};
  return state.logs[todayKey];
}

function renderToday() {
  document.getElementById("todayText").textContent = new Date().toLocaleDateString("zh-CN", {
    month: "long",
    day: "numeric",
    weekday: "long"
  });
  document.getElementById("dailyTitle").textContent = plan.title;
  document.getElementById("dailyNote").textContent = plan.note;

  const log = todayLog();
  const list = document.getElementById("taskList");
  list.innerHTML = "";
  plan.tasks.forEach(([id, title, desc, minutes]) => {
    const key = `${todayKey}-${id}`;
    const button = document.createElement("button");
    button.className = `task ${log[key] ? "done" : ""}`;
    button.type = "button";
    button.innerHTML = `
      <span class="check-dot">✓</span>
      <span><strong>${title}</strong><small>${desc}</small></span>
      <span class="minute">${minutes} min</span>
    `;
    button.addEventListener("click", () => {
      const isDone = !log[key];
      log[key] = isDone;
      if (isDone) {
        addLearningRecord({
          id: key,
          date: todayKey,
          category: normalizeCategory(id),
          minutes,
          content: title,
          source: "task"
        });
      } else {
        removeLearningRecord(key);
      }
      saveState();
      renderToday();
      renderStats();
      renderProgress();
    });
    list.appendChild(button);
  });
  updateTime();
}

function updateTime() {
  const log = todayLog();
  const minutes = plan.tasks.reduce((sum, [id, , , minute]) => {
    return sum + (log[`${todayKey}-${id}`] ? minute : 0);
  }, 0);
  document.getElementById("timeTotal").textContent = `${minutes} / 40 min`;
  const doneCount = plan.tasks.filter(([id]) => log[`${todayKey}-${id}`]).length;
  const message = doneCount === 0
    ? "完成任意一项就算今天有推进。"
    : doneCount < 3
      ? "很好，今天已经有进度了。忙的话现在停也可以。"
      : "今天的花园浇过水了，别再加压。";
  document.getElementById("completionMessage").textContent = message;
}

function renderStats() {
  const recent = getRecentDates(7);
  const weekMinutes = state.records
    .filter(record => recent.includes(record.date))
    .reduce((sum, record) => sum + Number(record.minutes || 0), 0);
  const activeDays = new Set(state.records.map(record => record.date)).size;

  document.getElementById("focusMinutes").textContent = weekMinutes;
  document.getElementById("doneDays").textContent = activeDays;
  document.getElementById("wordCount").textContent = state.words.reduce((sum, word) => sum + word.reviews, 0);
}

function normalizeCategory(id) {
  const map = {
    speak: "speak",
    warm: "speak",
    shadow: "speak",
    phrase: "speak",
    listen: "listen",
    check: "listen",
    words: "words",
    read: "read",
    sentence: "read",
    review: "review",
    plan: "review",
    joy: "fun",
    win: "review"
  };
  return map[id] || "review";
}

function addLearningRecord(record) {
  const next = {
    id: record.id || `manual-${Date.now()}`,
    date: record.date || todayKey,
    category: record.category || "review",
    minutes: Math.min(40, Math.max(1, Number(record.minutes || 1))),
    content: record.content || "学习记录",
    source: record.source || "manual",
    createdAt: new Date().toISOString()
  };
  state.records = state.records.filter(item => item.id !== next.id);
  state.records.unshift(next);
}

function removeLearningRecord(id) {
  state.records = state.records.filter(item => item.id !== id);
}

function getRecentDates(days) {
  const dates = [];
  for (let i = days - 1; i >= 0; i -= 1) {
    const date = new Date(Date.now() - i * 86400000);
    dates.push(date.toISOString().slice(0, 10));
  }
  return dates;
}

function renderProgress() {
  renderWeekChart();
  renderCategoryChart();
  renderRecordList();
  renderMonthTotal();
}

function renderWeekChart() {
  const chart = document.getElementById("weekChart");
  const dates = getRecentDates(7);
  const maxMinutes = Math.max(40, ...dates.map(date => getMinutesForDate(date)));
  chart.innerHTML = dates.map(date => {
    const minutes = getMinutesForDate(date);
    const height = Math.max(8, Math.round((minutes / maxMinutes) * 94));
    const label = new Date(`${date}T00:00:00`).toLocaleDateString("zh-CN", { weekday: "short" });
    return `
      <div class="day-bar">
        <div class="bar-track"><span style="height:${height}%"></span></div>
        <strong>${minutes}</strong>
        <small>${label}</small>
      </div>
    `;
  }).join("");
}

function getMinutesForDate(date) {
  return state.records
    .filter(record => record.date === date)
    .reduce((sum, record) => sum + Number(record.minutes || 0), 0);
}

function renderCategoryChart() {
  const chart = document.getElementById("categoryChart");
  const dates = getRecentDates(7);
  const labels = {
    speak: "口语",
    listen: "听力",
    words: "词汇",
    read: "阅读",
    review: "复盘",
    fun: "趣味"
  };
  const totals = {};
  state.records
    .filter(record => dates.includes(record.date))
    .forEach(record => {
      totals[record.category] = (totals[record.category] || 0) + Number(record.minutes || 0);
    });
  const max = Math.max(1, ...Object.values(totals));
  chart.innerHTML = Object.keys(labels).map(key => {
    const minutes = totals[key] || 0;
    const width = Math.round((minutes / max) * 100);
    return `
      <div class="category-row">
        <span>${labels[key]}</span>
        <div class="category-track"><b style="width:${width}%"></b></div>
        <strong>${minutes}m</strong>
      </div>
    `;
  }).join("");
}

function renderRecordList() {
  const list = document.getElementById("recordList");
  const labels = {
    speak: "口语",
    listen: "听力",
    words: "词汇",
    read: "阅读",
    review: "复盘",
    fun: "趣味"
  };
  const records = state.records.slice(0, 8);
  if (records.length === 0) {
    list.innerHTML = '<div class="soft-reminder">还没有记录。完成一个今日任务，或者手动记一笔，就会在这里长出进度。</div>';
    return;
  }
  list.innerHTML = records.map(record => `
    <article class="record-item">
      <span>${labels[record.category] || "学习"}</span>
      <div>
        <strong>${record.content}</strong>
        <small>${record.date} · ${record.minutes} min</small>
      </div>
    </article>
  `).join("");
}

function renderMonthTotal() {
  const currentMonth = todayKey.slice(0, 7);
  const total = state.records
    .filter(record => record.date && record.date.startsWith(currentMonth))
    .reduce((sum, record) => sum + Number(record.minutes || 0), 0);
  document.getElementById("monthTotal").textContent = `${total} min`;
}

function renderPrompt() {
  const prompt = getCurrentPrompt();
  document.getElementById("promptType").textContent = prompt.type;
  document.getElementById("speakingPrompt").textContent = prompt.question;
  document.getElementById("speakingHint").textContent = prompt.hint;
  document.getElementById("feedbackCard").innerHTML = "<p>完成一次回答后点这里，会得到参考答案和下一轮改进建议。</p>";
}

function getCurrentPrompt() {
  return prompts[state.promptIndex % prompts.length];
}

function evaluateSpeaking() {
  const text = document.getElementById("answerInput").value.trim();
  const prompt = getCurrentPrompt();
  const words = text ? text.split(/\s+/).filter(Boolean) : [];
  const lower = text.toLowerCase();
  const connectorHits = ["because", "although", "however", "for example", "as a result", "actually", "to be honest"].filter(item => lower.includes(item));
  const issueList = [];
  const nextSteps = [];

  if (words.length < 35) {
    issueList.push("回答偏短，容易显得展开不足。");
    nextSteps.push("下一次补一个 reason 和一个 example，目标 45-70 秒。");
  } else {
    issueList.push("回答长度已经能支撑一次有效练习。");
  }

  if (connectorHits.length === 0) {
    issueList.push("连接词较少，逻辑关系可能不够明显。");
    nextSteps.push("至少加入 because / for example / as a result 中的 1 个。");
  } else {
    issueList.push(`已经出现连接表达：${connectorHits.join(", ")}。`);
  }

  if (!/[.!?。！？]/.test(text) && words.length > 25) {
    issueList.push("句子边界不明显，真实口语里可能会一口气说太长。");
    nextSteps.push("练习每 8-12 个词停顿一次，让考官更容易跟上。");
  }

  const checked = ["rubricFluency", "rubricVocab", "rubricGrammar", "rubricPronunciation"]
    .filter(id => document.getElementById(id).checked).length;
  const estimated = Math.min(7.5, 4.5 + checked * 0.5 + Math.min(words.length / 80, 1));
  const bandText = text ? `本次练习体感区间：约 ${estimated.toFixed(1)} 左右。这个不是正式评分，只用于看进步。` : "先写一点回答或录音转写，再生成更贴近你的反馈。";

  document.getElementById("feedbackCard").innerHTML = `
    <h3>温和反馈</h3>
    <p>${bandText}</p>
    <ul>${issueList.map(item => `<li>${item}</li>`).join("")}</ul>
    <h3>参考答案</h3>
    <p>${prompt.model}</p>
    <h3>下一轮只改一件事</h3>
    <p>${nextSteps[0] || prompt.upgrade}</p>
    <p class="tiny-note">${prompt.upgrade}</p>
  `;
  if (text) {
    addLearningRecord({
      id: `speaking-${todayKey}-${state.promptIndex}-${Date.now()}`,
      date: todayKey,
      category: "speak",
      minutes: 8,
      content: `口语反馈：${prompt.question}`,
      source: "speaking"
    });
    saveState();
    renderStats();
    renderProgress();
  }
}

function renderFunCards() {
  const grid = document.getElementById("funGrid");
  grid.innerHTML = "";
  funCards.forEach(card => {
    const link = document.createElement("a");
    link.className = "fun-card";
    link.href = card.link;
    link.target = "_blank";
    link.rel = "noopener";
    link.innerHTML = `<span>${card.tag}</span><h3>${card.title}</h3><p>${card.body}</p>`;
    grid.appendChild(link);
  });
}

function renderMockQuestions() {
  const list = document.getElementById("mockList");
  list.innerHTML = mockQuestions.map(item => `<li>${item}</li>`).join("");
}

function renderStudyTools() {
  renderWordbookCard(false);
  renderListeningDrill();
  renderToolSpeaking();
}

function renderWordbookCard(showDetail) {
  const item = ieltsWordbook[state.wordbookIndex % ieltsWordbook.length];
  const progress = state.wordbook[item.word] || { seen: 0, level: "new" };
  document.getElementById("bookProgress").textContent = `${state.wordbookIndex + 1} / ${ieltsWordbook.length}`;
  document.getElementById("bookTopic").textContent = `${item.topic} · ${progress.level === "known" ? "已认识" : progress.level === "again" ? "再看看" : progress.level === "hard" ? "重点复习" : "新词"}`;
  document.getElementById("bookTag").textContent = item.topic;
  document.getElementById("bookWord").textContent = item.word;
  document.getElementById("bookMeaning").textContent = item.meaning;
  document.getElementById("bookExample").textContent = item.example;
  document.getElementById("wordDetail").classList.toggle("show", showDetail);
}

function markWordbook(level) {
  const item = ieltsWordbook[state.wordbookIndex % ieltsWordbook.length];
  state.wordbook[item.word] = {
    level,
    seen: ((state.wordbook[item.word] || {}).seen || 0) + 1,
    lastSeen: todayKey
  };
  addLearningRecord({
    id: `book-${todayKey}-${item.word}-${Date.now()}`,
    date: todayKey,
    category: "words",
    minutes: 2,
    content: `词书：${item.word} (${level})`,
    source: "wordbook"
  });
  state.wordbookIndex = (state.wordbookIndex + 1) % ieltsWordbook.length;
  saveDataAndRefresh();
  renderWordbookCard(false);
}

function speakText(text, rate = 0.86) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = rate;
  window.speechSynthesis.speak(utterance);
}

function renderListeningDrill() {
  const item = listeningDrills[state.listeningIndex % listeningDrills.length];
  document.getElementById("listeningScene").textContent = item.scene;
  document.getElementById("listeningTitle").textContent = item.title;
  document.getElementById("listeningPrompt").textContent = "点击播放，先听大意，再输入关键词或整句。";
  document.getElementById("dictationInput").value = "";
  document.getElementById("listeningFeedback").textContent = "听力内容是原创雅思场景句，适合做 3-5 分钟低压力听写。";
}

function checkListeningDrill(showAnswer = false) {
  const item = listeningDrills[state.listeningIndex % listeningDrills.length];
  const input = document.getElementById("dictationInput").value.toLowerCase();
  const hits = item.answer.filter(word => input.includes(word.toLowerCase()));
  const score = Math.round((hits.length / item.answer.length) * 100);
  const answerText = showAnswer ? `<p><strong>原文：</strong>${item.audio}</p>` : "";
  document.getElementById("listeningFeedback").innerHTML = `
    <p>关键词命中：${hits.length}/${item.answer.length} · ${score}%</p>
    <p>${item.tip}</p>
    ${answerText}
  `;
  if (input || showAnswer) {
    addLearningRecord({
      id: `listen-${todayKey}-${state.listeningIndex}-${Date.now()}`,
      date: todayKey,
      category: "listen",
      minutes: 4,
      content: `听力听写：${item.title}`,
      source: "listening"
    });
    saveDataAndRefresh();
  }
}

function nextListeningDrill() {
  state.listeningIndex = (state.listeningIndex + 1) % listeningDrills.length;
  saveState();
  renderListeningDrill();
}

function renderToolSpeaking() {
  const prompt = getCurrentPrompt();
  document.getElementById("toolSpeakingType").textContent = prompt.type;
  document.getElementById("toolSpeakingQuestion").textContent = prompt.question;
  document.getElementById("toolSpeakingTip").textContent = prompt.hint;
}

let mediaRecorder = null;
let recordedChunks = [];

async function startSpeakingRecording() {
  const status = document.getElementById("recordingStatus");
  if (!navigator.mediaDevices || !window.MediaRecorder) {
    status.textContent = "当前浏览器不支持网页录音。可以用 iPhone 自带录音机录，再回这里写复盘。";
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    recordedChunks = [];
    mediaRecorder = new MediaRecorder(stream);
    mediaRecorder.ondataavailable = event => {
      if (event.data.size > 0) recordedChunks.push(event.data);
    };
    mediaRecorder.onstop = () => {
      const blob = new Blob(recordedChunks, { type: "audio/webm" });
      document.getElementById("speakingPlayback").src = URL.createObjectURL(blob);
      stream.getTracks().forEach(track => track.stop());
      status.textContent = "录音完成。先听一遍，再写一句下次要改什么。";
    };
    mediaRecorder.start();
    status.textContent = "正在录音。说 45-90 秒就可以，别追求完美。";
  } catch (error) {
    status.textContent = "没有拿到麦克风权限。请在 Safari/浏览器权限里允许麦克风，或用系统录音机。";
  }
}

function stopSpeakingRecording() {
  if (mediaRecorder && mediaRecorder.state !== "inactive") {
    mediaRecorder.stop();
  }
}

function saveToolSpeakingPractice() {
  const prompt = getCurrentPrompt();
  const note = document.getElementById("toolSpeakingNotes").value.trim();
  addLearningRecord({
    id: `speak-tool-${todayKey}-${Date.now()}`,
    date: todayKey,
    category: "speak",
    minutes: 8,
    content: note ? `口语录音：${note}` : `口语录音：${prompt.question}`,
    source: "speaking-tool"
  });
  document.getElementById("recordingStatus").textContent = "已保存到学习记录。很好，这就是一次完整的口语练习。";
  document.getElementById("toolSpeakingNotes").value = "";
  saveDataAndRefresh();
}

function saveDataAndRefresh() {
  saveState();
  renderStats();
  renderProgress();
}

function renderWords() {
  const list = document.getElementById("wordList");
  list.innerHTML = "";
  if (state.words.length === 0) {
    list.innerHTML = '<div class="soft-reminder">先加 1 个今天遇到的词。少量、重复、用起来，比一口气背很多更稳。</div>';
    return;
  }

  state.words.forEach((word, index) => {
    const item = document.createElement("div");
    const next = getNextReview(word);
    item.className = `word-item ${next.isDue ? "due" : ""}`;
    item.innerHTML = `<span>${word.text}<br><small>已复习 ${word.reviews} 次 · ${next.label}</small></span>`;
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "复习+1";
    button.addEventListener("click", () => {
      state.words[index].reviews += 1;
      state.words[index].lastReviewed = todayKey;
      addLearningRecord({
        id: `word-${todayKey}-${word.text}-${Date.now()}`,
        date: todayKey,
        category: "words",
        minutes: 2,
        content: `复习词汇：${word.text}`,
        source: "word"
      });
      saveState();
      renderWords();
      renderStats();
      renderProgress();
    });
    item.appendChild(button);
    list.appendChild(item);
  });
}

function getNextReview(word) {
  const intervals = [1, 3, 7, 14, 30];
  const interval = intervals[Math.min(word.reviews, intervals.length - 1)];
  const base = new Date(`${word.lastReviewed || word.createdAt || todayKey}T00:00:00`);
  const due = new Date(base.getTime() + interval * 86400000);
  const dueKey = due.toISOString().slice(0, 10);
  if (dueKey <= todayKey) return { isDue: true, label: "今天该复习" };
  return { isDue: false, label: `${due.getMonth() + 1}/${due.getDate()} 再看` };
}

function startTimer() {
  clearInterval(timerId);
  secondsLeft = 90;
  renderTimer();
  timerId = setInterval(() => {
    secondsLeft -= 1;
    renderTimer();
    if (secondsLeft <= 0) clearInterval(timerId);
  }, 1000);
}

function renderTimer() {
  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");
  document.getElementById("timerText").textContent = `${minutes}:${seconds}`;
}

document.getElementById("newPromptBtn").addEventListener("click", () => {
  state.promptIndex = (state.promptIndex + 1) % prompts.length;
  saveState();
  renderPrompt();
});

document.getElementById("startTimerBtn").addEventListener("click", startTimer);
document.getElementById("evaluateBtn").addEventListener("click", evaluateSpeaking);

document.querySelectorAll(".tool-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    const tool = tab.dataset.tool;
    document.querySelectorAll(".tool-tab").forEach(item => item.classList.toggle("active", item === tab));
    document.querySelectorAll(".tool-pane").forEach(pane => pane.classList.toggle("active", pane.id === `tool-${tool}`));
  });
});

document.getElementById("revealWordBtn").addEventListener("click", () => renderWordbookCard(true));
document.getElementById("speakWordBtn").addEventListener("click", () => {
  const item = ieltsWordbook[state.wordbookIndex % ieltsWordbook.length];
  speakText(`${item.word}. ${item.example}`);
});
document.getElementById("wordHardBtn").addEventListener("click", () => markWordbook("hard"));
document.getElementById("wordAgainBtn").addEventListener("click", () => markWordbook("again"));
document.getElementById("wordKnownBtn").addEventListener("click", () => markWordbook("known"));

document.getElementById("playListeningBtn").addEventListener("click", () => {
  const item = listeningDrills[state.listeningIndex % listeningDrills.length];
  speakText(item.audio, 0.82);
});
document.getElementById("checkListeningBtn").addEventListener("click", () => checkListeningDrill(false));
document.getElementById("showListeningBtn").addEventListener("click", () => checkListeningDrill(true));
document.getElementById("nextListeningBtn").addEventListener("click", nextListeningDrill);

document.getElementById("toolNewSpeakingBtn").addEventListener("click", () => {
  state.promptIndex = (state.promptIndex + 1) % prompts.length;
  saveState();
  renderPrompt();
  renderToolSpeaking();
});
document.getElementById("recordSpeakingBtn").addEventListener("click", startSpeakingRecording);
document.getElementById("stopSpeakingBtn").addEventListener("click", stopSpeakingRecording);
document.getElementById("saveSpeakingPracticeBtn").addEventListener("click", saveToolSpeakingPractice);

document.getElementById("wordForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.getElementById("wordInput");
  const text = input.value.trim();
  if (!text) return;
  state.words.unshift({ text, reviews: 0, createdAt: todayKey, lastReviewed: todayKey });
  input.value = "";
  saveState();
  renderWords();
});

document.getElementById("recordForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const contentInput = document.getElementById("recordContent");
  const minutesInput = document.getElementById("recordMinutes");
  const categoryInput = document.getElementById("recordCategory");
  const content = contentInput.value.trim();
  const minutes = Number(minutesInput.value);
  if (!content || !minutes) return;
  addLearningRecord({
    date: todayKey,
    category: categoryInput.value,
    minutes,
    content,
    source: "manual"
  });
  contentInput.value = "";
  minutesInput.value = "";
  saveState();
  renderStats();
  renderProgress();
});

document.getElementById("addWordBtn").addEventListener("click", () => {
  document.getElementById("wordInput").focus();
});

document.getElementById("exportBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `ielts-pocket-garden-${todayKey}.json`;
  link.click();
  URL.revokeObjectURL(url);
});

renderToday();
renderStats();
renderPrompt();
renderWords();
renderFunCards();
renderMockQuestions();
renderStudyTools();
renderProgress();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
