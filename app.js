const demoData = {
  pro: {
    name: "DemoHero",
    email: "pro@rpgreal.ru",
    plan: "PRO",
    level: 12,
    xp: 6400,
    xpGoal: 10000,
    loot: 3,
    skills: [
      {
        name: "Чтение",
        rank: "B",
        xp: 820,
        goal: 1200,
        summary: "Ежедневно 15 минут",
        color: "#23b17f",
      },
      {
        name: "Английский",
        rank: "A",
        xp: 2400,
        goal: 3200,
        summary: "Практика и разговоры",
        color: "#5b8cff",
      },
      {
        name: "Программирование",
        rank: "S",
        xp: 5200,
        goal: 6000,
        summary: "Проекты и разбор алгоритмов",
        color: "#ffbb33",
      },
    ],
  },
  free: {
    name: "DemoNovice",
    email: "free@rpgreal.ru",
    plan: "Free",
    level: 4,
    xp: 900,
    xpGoal: 2500,
    loot: 0,
    skills: [
      {
        name: "Чтение",
        rank: "C",
        xp: 120,
        goal: 600,
        summary: "Начать читать каждый день",
        color: "#23b17f",
      },
      {
        name: "Спорт",
        rank: "C",
        xp: 240,
        goal: 700,
        summary: "3 тренировки в неделю",
        color: "#5b8cff",
      },
    ],
  },
};

const quests = [
  {
    title: "Повторяющиеся",
    items: [
      "Почитать 15 минут (+25 XP)",
      "Разминка 10 минут (+15 XP)",
      "Планирование дня (+10 XP)",
    ],
  },
  {
    title: "Краткосрочные",
    items: [
      "Посмотреть видео по grammar (+50 XP)",
      "Сделать заметки по 1 главе книги (+40 XP)",
    ],
  },
  {
    title: "Среднесрочные",
    items: [
      "Собрать чек-лист " +
        "для длинного видео (+200 XP)",
      "Проект «Портфолио» — первый макет (+180 XP)",
    ],
  },
  {
    title: "Долгосрочные",
    items: [
      "Прочитать 10 книг в этом сезоне (+800 XP)",
      "Сдать языковой тест B2 (+1000 XP)",
    ],
  },
];

const history = [
  "Почитать 15 минут · Чтение · +25 XP · 10:32",
  "Разминка 10 минут · Спорт · +15 XP · 09:58",
  "Минус опыт: пропустил тренировку · -20 XP · вчера",
  "Посмотреть видео по grammar · Английский · +50 XP · вчера",
];

const notes = [
  {
    title: "Чтение",
    text: "Подборка книг по продуктивности и привычкам. Фокус на короткие эссе.",
  },
  {
    title: "Программирование",
    text: "Идеи для проектов: трекер расходов, бот для Telegram, планировщик задач.",
  },
];

const authForm = document.getElementById("authForm");
const demoPro = document.getElementById("demoPro");
const demoFree = document.getElementById("demoFree");
const authPanel = document.getElementById("authPanel");
const dashboard = document.getElementById("dashboard");
const userChip = document.getElementById("userChip");
const overviewTasks = document.getElementById("overviewTasks");
const skillsList = document.getElementById("skillsList");
const questGroups = document.getElementById("questGroups");
const historyList = document.getElementById("historyList");
const notesList = document.getElementById("notesList");
const playerLevel = document.getElementById("playerLevel");
const playerXp = document.getElementById("playerXp");
const playerXpLabel = document.getElementById("playerXpLabel");
const planBadge = document.getElementById("planBadge");
const lootBox = document.getElementById("lootBox");
const lootCount = document.getElementById("lootCount");
const lootOpenButton = document.querySelector(".lootbox-open");
const lootHint = document.getElementById("lootHint");

const state = {
  user: null,
};

const renderOverview = () => {
  if (!state.user) return;
  playerLevel.textContent = state.user.level;
  playerXp.style.width = `${Math.min(
    100,
    Math.round((state.user.xp / state.user.xpGoal) * 100)
  )}%`;
  playerXpLabel.textContent = `${state.user.xp.toLocaleString("ru-RU")} / ${
    state.user.xpGoal
  } XP`;
  planBadge.textContent = state.user.plan;
  overviewTasks.innerHTML = "";
  quests.slice(0, 3).forEach((group) => {
    const item = document.createElement("li");
    item.textContent = group.items[0];
    overviewTasks.appendChild(item);
  });

  lootCount.textContent = state.user.loot;
  if (state.user.plan === "PRO") {
    lootHint.textContent = "Открывайте до 3 лутбоксов в день.";
    lootOpenButton.disabled = false;
  } else {
    lootHint.textContent = "Доступно только для PRO.";
    lootOpenButton.disabled = true;
  }
};

const renderSkills = () => {
  skillsList.innerHTML = "";
  state.user.skills.forEach((skill) => {
    const card = document.createElement("div");
    card.className = "skill";
    card.innerHTML = `
      <div>
        <h4>${skill.name} <span class="badge">${skill.rank}</span></h4>
        <p class="muted">${skill.summary}</p>
        <div class="progress">
          <div class="progress-bar" style="width: ${Math.round(
            (skill.xp / skill.goal) * 100
          )}%; background: ${skill.color}"></div>
        </div>
        <p class="muted">${skill.xp} / ${skill.goal} XP</p>
      </div>
      <div class="skill-footer">
        <button class="btn small">+10 XP</button>
        <button class="btn small">+50 XP</button>
        <button class="btn small">Заметки</button>
        <button class="btn small">Настройки</button>
      </div>
    `;
    skillsList.appendChild(card);
  });
};

const renderQuests = () => {
  questGroups.innerHTML = "";
  quests.forEach((group) => {
    const block = document.createElement("div");
    block.className = "quest-group";
    block.innerHTML = `<h4>${group.title}</h4>`;
    const list = document.createElement("ul");
    group.items.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });
    block.appendChild(list);
    questGroups.appendChild(block);
  });
};

const renderHistory = () => {
  historyList.innerHTML = "";
  history.forEach((entry) => {
    const li = document.createElement("li");
    li.textContent = entry;
    historyList.appendChild(li);
  });
};

const renderNotes = () => {
  notesList.innerHTML = "";
  notes.forEach((note) => {
    const card = document.createElement("div");
    card.className = "note";
    card.innerHTML = `<h4>${note.title}</h4><p class="muted">${note.text}</p>`;
    notesList.appendChild(card);
  });
};

const renderUser = () => {
  const name = userChip.querySelector(".user-name");
  const badge = userChip.querySelector(".badge");
  name.textContent = state.user.name;
  badge.textContent = state.user.plan;

  authPanel.hidden = true;
  dashboard.hidden = false;
  renderOverview();
  renderSkills();
  renderQuests();
  renderHistory();
  renderNotes();
};

const setUser = (user) => {
  state.user = user;
  renderUser();
};

authForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(authForm);
  const plan = form.get("pro") ? "PRO" : "Free";
  setUser({
    name: form.get("nickname"),
    email: form.get("email"),
    plan,
    level: 6,
    xp: 1200,
    xpGoal: 3000,
    loot: plan === "PRO" ? 3 : 0,
    skills: demoData.free.skills,
  });
});

demoPro.addEventListener("click", () => setUser(demoData.pro));

demoFree.addEventListener("click", () => setUser(demoData.free));

const tabs = document.querySelectorAll(".tab");
const tabContents = document.querySelectorAll(".tab-content");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.remove("active"));
    tabContents.forEach((content) => content.classList.remove("active"));
    tab.classList.add("active");
    const target = document.getElementById(tab.dataset.tab);
    if (target) {
      target.classList.add("active");
    }
  });
});

const xpButtons = document.querySelectorAll("[data-xp]");

xpButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const amount = Number(button.dataset.xp);
    state.user.xp += amount;
    renderOverview();
  });
});

const themeLight = document.getElementById("themeLight");
const themeDark = document.getElementById("themeDark");

themeLight.addEventListener("click", () => {
  document.body.classList.remove("dark");
});

themeDark.addEventListener("click", () => {
  document.body.classList.add("dark");
});
