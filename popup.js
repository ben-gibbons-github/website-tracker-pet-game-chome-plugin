const STORAGE_KEYS = {
  enabledDomains: "enabledDomains",
  readingHistory: "readingHistory",
  dailyScores: "dailyScores"
};

const dom = {
  domainLabel: document.getElementById("domainLabel"),
  statusText: document.getElementById("statusText"),
  toggleButton: document.getElementById("toggleButton"),
  todayPoints: document.getElementById("todayPoints"),
  pageProgress: document.getElementById("pageProgress"),
  calendarTitle: document.getElementById("calendarTitle"),
  calendarGrid: document.getElementById("calendarGrid")
};

const state = {
  tabId: null,
  currentUrl: "",
  currentDomain: "",
  currentBaseDomain: "",
  isUnsupported: false,
  isEnabled: false,
  progressPercent: 0,
  dailyScores: {}
};

const UNSUPPORTED_PROTOCOLS = new Set([
  "chrome:",
  "about:",
  "edge:",
  "brave:",
  "opera:",
  "vivaldi:",
  "devtools:",
  "view-source:",
  "chrome-extension:"
]);

const MESSAGE_TYPES = {
  TOGGLE_CHANGED: "READ_DEPTH_TOGGLE_CHANGED"
};

function getLocalDayKey(date = new Date()) {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatPoints(points) {
  return `${points} pts`;
}

function formatMonthTitle(date) {
  return date.toLocaleDateString(undefined, {
    month: "long",
    year: "numeric"
  });
}

function getCalendarCells(date, dailyScores) {
  const year = date.getFullYear();
  const monthIndex = date.getMonth();
  const monthStart = new Date(year, monthIndex, 1);
  const monthEnd = new Date(year, monthIndex + 1, 0);
  const leadingDays = monthStart.getDay();
  const totalDays = monthEnd.getDate();
  const todayKey = getLocalDayKey();
  const cells = [];

  for (let index = 0; index < leadingDays; index += 1) {
    const day = new Date(year, monthIndex, index - leadingDays + 1);
    cells.push({
      key: getLocalDayKey(day),
      dayNumber: day.getDate(),
      points: typeof dailyScores[getLocalDayKey(day)] === "number" ? dailyScores[getLocalDayKey(day)] : 0,
      isOutsideMonth: true,
      isToday: false
    });
  }

  for (let dayNumber = 1; dayNumber <= totalDays; dayNumber += 1) {
    const day = new Date(year, monthIndex, dayNumber);
    const dayKey = getLocalDayKey(day);
    cells.push({
      key: dayKey,
      dayNumber,
      points: typeof dailyScores[dayKey] === "number" ? dailyScores[dayKey] : 0,
      isOutsideMonth: false,
      isToday: dayKey === todayKey
    });
  }

  while (cells.length % 7 !== 0) {
    const overflowDay = new Date(year, monthIndex + 1, cells.length - (leadingDays + totalDays) + 1);
    const dayKey = getLocalDayKey(overflowDay);
    cells.push({
      key: dayKey,
      dayNumber: overflowDay.getDate(),
      points: typeof dailyScores[dayKey] === "number" ? dailyScores[dayKey] : 0,
      isOutsideMonth: true,
      isToday: false
    });
  }

  return cells;
}

function renderCalendar() {
  const now = new Date();
  const cells = getCalendarCells(now, state.dailyScores);

  dom.calendarTitle.textContent = formatMonthTitle(now);
  dom.calendarGrid.innerHTML = "";

  for (const cell of cells) {
    const cellElement = document.createElement("div");
    cellElement.className = "day-cell";

    if (cell.isOutsideMonth) {
      cellElement.classList.add("outside");
    }

    if (cell.isToday) {
      cellElement.classList.add("today");
    }

    const dayNumber = document.createElement("div");
    dayNumber.className = "day-number";
    dayNumber.textContent = String(cell.dayNumber);

    const dayPoints = document.createElement("div");
    dayPoints.className = "day-points";
    if (cell.points > 0) {
      dayPoints.textContent = formatPoints(cell.points);
    } else {
      dayPoints.textContent = "-";
      dayPoints.classList.add("empty");
    }

    cellElement.appendChild(dayNumber);
    cellElement.appendChild(dayPoints);
    dom.calendarGrid.appendChild(cellElement);
  }
}

function getPageStorageKey(url) {
  try {
    const parsed = new URL(url);
    const hash = parsed.hash || "";
    const isHashRouterRoute = hash.startsWith("#/") || hash.startsWith("#!/");

    // Keep hash for hash-router SPAs, otherwise ignore fragment-only anchors.
    if (!isHashRouterRoute) {
      parsed.hash = "";
    }

    return `page::${parsed.toString()}`;
  } catch {
    return "";
  }
}

function getLegacyUrlKey(url) {
  try {
    const parsed = new URL(url);
    const hash = parsed.hash || "";
    const isHashRouterRoute = hash.startsWith("#/") || hash.startsWith("#!/");

    if (!isHashRouterRoute) {
      parsed.hash = "";
    }

    return parsed.toString();
  } catch {
    return "";
  }
}

function getStoredPercentForPage(readingHistory, pageKey, rawUrl, hostname) {
  if (typeof readingHistory[pageKey] === "number") {
    return readingHistory[pageKey];
  }

  const legacyUrlKey = getLegacyUrlKey(rawUrl);
  if (legacyUrlKey && typeof readingHistory[legacyUrlKey] === "number") {
    return readingHistory[legacyUrlKey];
  }

  if (hostname && typeof readingHistory[hostname] === "number") {
    return readingHistory[hostname];
  }

  return 0;
}

function getBaseDomain(hostname) {
  if (!hostname) {
    return "";
  }

  const normalized = hostname.toLowerCase().replace(/^\.+|\.+$/g, "");

  if (!normalized) {
    return "";
  }

  if (normalized === "localhost") {
    return "localhost";
  }

  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(normalized)) {
    return normalized;
  }

  const parts = normalized.split(".");
  if (parts.length <= 2) {
    return normalized;
  }

  const secondLevelTldSet = new Set([
    "co.uk",
    "org.uk",
    "gov.uk",
    "ac.uk",
    "co.jp",
    "com.au",
    "net.au",
    "org.au",
    "co.nz",
    "com.br",
    "com.mx",
    "com.tr"
  ]);

  const tldPair = `${parts[parts.length - 2]}.${parts[parts.length - 1]}`;
  if (parts.length >= 3 && secondLevelTldSet.has(tldPair)) {
    return `${parts[parts.length - 3]}.${tldPair}`;
  }

  return `${parts[parts.length - 2]}.${parts[parts.length - 1]}`;
}

function formatPercent(value) {
  const safe = Number.isFinite(value) ? value : 0;
  return `${Math.round(safe)}%`;
}

function render() {
  const todayKey = getLocalDayKey();
  const todayPoints = typeof state.dailyScores[todayKey] === "number" ? state.dailyScores[todayKey] : 0;

  dom.todayPoints.textContent = formatPoints(todayPoints);
  dom.pageProgress.textContent = formatPercent(state.progressPercent);
  renderCalendar();

  if (state.isUnsupported) {
    dom.domainLabel.textContent = "Unsupported page";
    dom.statusText.textContent = "Tracking unavailable here";
    dom.toggleButton.textContent = "Unavailable";
    dom.toggleButton.disabled = true;
    dom.toggleButton.classList.remove("danger");
    return;
  }

  dom.domainLabel.textContent = state.currentDomain || "Unknown domain";

  if (state.isEnabled) {
    dom.statusText.textContent = `Read: ${formatPercent(state.progressPercent)}`;
    dom.toggleButton.textContent = "Disable Tracking";
    dom.toggleButton.classList.add("danger");
  } else {
    dom.statusText.textContent = "Tracking Disabled";
    dom.toggleButton.textContent = "Enable Tracking";
    dom.toggleButton.classList.remove("danger");
  }

  dom.toggleButton.disabled = false;
}

async function getActiveTab() {
  const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
  return tabs[0] || null;
}

function parseTabUrl(rawUrl) {
  if (!rawUrl) {
    return { unsupported: true, url: "", domain: "" };
  }

  try {
    const parsed = new URL(rawUrl);
    if (UNSUPPORTED_PROTOCOLS.has(parsed.protocol)) {
      return { unsupported: true, url: rawUrl, domain: "" };
    }

    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return { unsupported: true, url: rawUrl, domain: "" };
    }

    return {
      unsupported: false,
      url: rawUrl,
      domain: parsed.hostname
    };
  } catch {
    return { unsupported: true, url: rawUrl, domain: "" };
  }
}

async function loadStateFromStorage() {
  const pageKey = getPageStorageKey(state.currentUrl);
  const { enabledDomains = {}, readingHistory = {}, dailyScores = {} } = await chrome.storage.local.get([
    STORAGE_KEYS.enabledDomains,
    STORAGE_KEYS.readingHistory,
    STORAGE_KEYS.dailyScores
  ]);

  state.isEnabled = Boolean(
    enabledDomains[state.currentBaseDomain] || enabledDomains[state.currentDomain]
  );
  state.dailyScores = dailyScores;
  state.progressPercent = getStoredPercentForPage(
    readingHistory,
    pageKey,
    state.currentUrl,
    state.currentDomain
  );
}

async function initializePopup() {
  try {
    const activeTab = await getActiveTab();

    if (!activeTab) {
      state.isUnsupported = true;
      render();
      return;
    }

    state.tabId = activeTab.id ?? null;
    const parsedTab = parseTabUrl(activeTab.url);

    state.isUnsupported = parsedTab.unsupported;
    state.currentUrl = parsedTab.url;
    state.currentDomain = parsedTab.domain;
    state.currentBaseDomain = getBaseDomain(state.currentDomain);

    if (!state.isUnsupported) {
      await loadStateFromStorage();
    }

    render();
  } catch (error) {
    dom.domainLabel.textContent = "Error";
    dom.statusText.textContent = "Could not load popup state";
    dom.toggleButton.textContent = "Retry";
    dom.toggleButton.disabled = true;
    dom.toggleButton.classList.remove("danger");
    console.debug("Read Depth Tracker popup initialization failed:", error);
  }
}

async function toggleDomainTracking() {
  if (state.isUnsupported || !state.currentDomain || !state.currentBaseDomain) {
    return;
  }

  dom.toggleButton.disabled = true;

  try {
    const { enabledDomains = {} } = await chrome.storage.local.get([STORAGE_KEYS.enabledDomains]);
    const updatedEnabledDomains = { ...enabledDomains };
    const nextEnabledValue = !Boolean(
      updatedEnabledDomains[state.currentBaseDomain] || updatedEnabledDomains[state.currentDomain]
    );

    updatedEnabledDomains[state.currentBaseDomain] = nextEnabledValue;

    await chrome.storage.local.set({ [STORAGE_KEYS.enabledDomains]: updatedEnabledDomains });

    if (Number.isInteger(state.tabId)) {
      try {
        await chrome.tabs.sendMessage(state.tabId, {
          type: MESSAGE_TYPES.TOGGLE_CHANGED,
          domain: state.currentBaseDomain,
          enabled: nextEnabledValue
        });
      } catch (error) {
        // If the content script is unavailable on this page, ignore gracefully.
        console.debug("Read Depth Tracker tab notify failed:", error);
      }
    }

    state.isEnabled = nextEnabledValue;

    if (!state.isEnabled) {
      state.progressPercent = 0;
    } else {
      const pageKey = getPageStorageKey(state.currentUrl);
      const { readingHistory = {}, dailyScores = {} } = await chrome.storage.local.get([
        STORAGE_KEYS.readingHistory,
        STORAGE_KEYS.dailyScores
      ]);
      state.dailyScores = dailyScores;
      state.progressPercent = getStoredPercentForPage(
        readingHistory,
        pageKey,
        state.currentUrl,
        state.currentDomain
      );
    }

    if (!state.isEnabled) {
      const { dailyScores = {} } = await chrome.storage.local.get([STORAGE_KEYS.dailyScores]);
      state.dailyScores = dailyScores;
    }

    render();
  } catch (error) {
    console.debug("Read Depth Tracker toggle failed:", error);
    dom.toggleButton.disabled = false;
  }
}

dom.toggleButton.addEventListener("click", () => {
  void toggleDomainTracking();
});

void initializePopup();
