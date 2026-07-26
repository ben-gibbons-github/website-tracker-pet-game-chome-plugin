(() => {
  const STORAGE_KEYS = {
    enabledDomains: "enabledDomains",
    readingHistory: "readingHistory",
    discoveredLinks: "discoveredLinks",
    pageNotes: "pageNotes",
    pageDecorations: "pageDecorations",
    dailyScores: "dailyScores",
    dailyTrackedSeconds: "dailyTrackedSeconds",
    dailyPageAwards: "dailyPageAwards",
    petState: "petState"
  };

  const MESSAGE_TYPES = {
    TOGGLE_CHANGED: "READ_DEPTH_TOGGLE_CHANGED"
  };

  const ROUTE_CHANGED_EVENT = "READ_DEPTH_ROUTE_CHANGED";
  const HISTORY_PATCH_FLAG = "__readDepthTrackerHistoryPatched";
  const POINTS_PER_PAGE_COMPLETE = 10;
  const BOTTOM_AWARD_THRESHOLD = 99.5;
  const URL_WATCH_INTERVAL_MS = 400;
  const TRACKED_TIME_PERSIST_INTERVAL_MS = 15000;
  const TRACKED_TIME_LABEL_TICK_MS = 1000;
  const SCROLL_POLL_INTERVAL_MS = 500;
  const BATTLE_FEATURES_ENABLED = false;

  const RANK_NAMES = [
    "Page Sprout",
    "Scroll Scout",
    "Paragraph Pathfinder",
    "Chapter Chaser",
    "Bookmark Buccaneer",
    "Insight Igniter",
    "Curiosity Cartographer",
    "Focus Falcon",
    "Knowledge Nomad",
    "Lore Lifter",
    "Thought Tactician",
    "Wisdom Weaver",
    "Context Captain",
    "Idea Alchemist",
    "Narrative Navigator",
    "Concept Conductor",
    "Depth Diver",
    "Syntax Sorcerer",
    "Comprehension Commander",
    "Epic Examiner",
    "Learning Luminary",
    "Detail Dragon",
    "Meaning Mechanic",
    "Logic Lantern",
    "Story Starlancer",
    "Master Marginwalker",
    "Precision Pilot",
    "Signal Sage",
    "Deep-Read Ranger",
    "Cognitive Cyclone",
    "Archive Architect",
    "Clarity Champion",
    "Theory Thunderer",
    "Insight Infinite",
    "Mythic Mindsmith",
    "Quantum Quillmaster",
    "Horizon Harvester",
    "Apex Annotator",
    "Infinity Interpreter",
    "Celestial Scholar"
  ];

  const PARTICLE_SYMBOLS = ["✦", "✧", "✶", "✹", "✺", "❈", "❉", "✷", "✴", "❇"];

  const petGame = window.ReadDepthPetGame && typeof window.ReadDepthPetGame.createPetGame === "function"
    ? window.ReadDepthPetGame.createPetGame({
        storageArea: chrome.storage.local,
        storageKey: STORAGE_KEYS.petState,
        treatsPerLevel: 2
      })
    : null;

  let currentUrl = window.location.href;
  const currentDomain = window.location.hostname;
  const currentBaseDomain = getBaseDomain(currentDomain);
  let activePageKey = getPageStorageKey(currentUrl);

  const domainExplorer = window.ReadDepthDomainExplorer
    && typeof window.ReadDepthDomainExplorer.createDomainExplorer === "function"
    ? window.ReadDepthDomainExplorer.createDomainExplorer({
        storageArea: chrome.storage.local,
        storageKey: STORAGE_KEYS.readingHistory,
        discoveredLinksStorageKey: STORAGE_KEYS.discoveredLinks,
        completionThresholdPercent: BOTTOM_AWARD_THRESHOLD,
        currentBaseDomain,
        getBaseDomain
      })
    : null;

  const calendarView = window.ReadDepthCalendarView
    && typeof window.ReadDepthCalendarView.createCalendarView === "function"
    ? window.ReadDepthCalendarView.createCalendarView({
        storageArea: chrome.storage.local,
        storageKey: STORAGE_KEYS.dailyScores,
        trackedTimeStorageKey: STORAGE_KEYS.dailyTrackedSeconds,
        dailyPageAwardsStorageKey: STORAGE_KEYS.dailyPageAwards
      })
    : null;

  const notesView = window.ReadDepthNotesView
    && typeof window.ReadDepthNotesView.createNotesView === "function"
    ? window.ReadDepthNotesView.createNotesView({
        storageArea: chrome.storage.local,
        storageKey: STORAGE_KEYS.pageNotes,
        getCurrentPageKey: () => activePageKey,
        getCurrentUrl: () => currentUrl,
        getCurrentBaseDomain: () => currentBaseDomain,
        getBaseDomain
      })
    : null;

  const pageAnimationsView = window.ReadDepthPageAnimationsView
    && typeof window.ReadDepthPageAnimationsView.createPageAnimationsView === "function"
    ? window.ReadDepthPageAnimationsView.createPageAnimationsView({
        storageArea: chrome.storage.local,
        storageKey: STORAGE_KEYS.pageDecorations,
        getCurrentPageKey: () => activePageKey,
        getCurrentUrl: () => currentUrl,
        petGame
      })
    : null;

  const battleStore = BATTLE_FEATURES_ENABLED
    && window.ReadDepthBattleStore
    && typeof window.ReadDepthBattleStore.createBattleStore === "function"
    ? window.ReadDepthBattleStore.createBattleStore({ petGame })
    : null;

  if (!activePageKey || !currentDomain || !currentBaseDomain) {
    return;
  }

  let maxRecordedPercent = 0;
  let ticking = false;
  let isTrackingActive = false;
  let isIndicatorMinimized = true;
  let isDebugViewOpen = false;
  let activeIndicatorTab = "companion";
  let todayPoints = 0;
  let dailyTrackedSecondsCache = {};
  let trackedTimeLoaded = false;
  let trackedSessionStartSecond = null;
  let trackedTimePersistIntervalId = null;
  let trackedTimeLabelTickIntervalId = null;
  const scannedLinkSourcePages = new Set();

  let overlayElement = null;
  let indicatorElement = null;
  let indicatorShellElement = null;
  let indicatorControlsElement = null;
  let indicatorMinimizeButtonElement = null;
  let indicatorMaximizeButtonElement = null;
  let indicatorDebugButtonElement = null;
  let indicatorDebugDrawerElement = null;
  let indicatorDebugOutputElement = null;
  let indicatorBodyElement = null;
  let indicatorTabsElement = null;
  let indicatorCompanionTabButtonElement = null;
  let indicatorExplorerTabButtonElement = null;
  let indicatorCalendarTabButtonElement = null;
  let indicatorNotesTabButtonElement = null;
  let indicatorAnimationsTabButtonElement = null;
  let indicatorBattleTabButtonElement = null;
  let indicatorStoreTabButtonElement = null;
  let indicatorCompanionPanelElement = null;
  let indicatorExplorerPanelElement = null;
  let indicatorCalendarPanelElement = null;
  let indicatorNotesPanelElement = null;
  let indicatorAnimationsPanelElement = null;
  let indicatorBattlePanelElement = null;
  let indicatorStorePanelElement = null;
  let indicatorCompanionBattleButtonElement = null;
  let indicatorValueElement = null;
  let indicatorScoreElement = null;
  let indicatorMiniScoreElement = null;
  let indicatorTrackedTimeElement = null;
  let indicatorMiniTrackedTimeElement = null;
  let indicatorRankElement = null;
  let indicatorPipsElement = null;
  let particlesLayerElement = null;
  let routeWatchIntervalId = null;
  let activeScrollContainer = null;
  let scrollPollIntervalId = null;
  let overlayAuraElement = null;
  let overlaySweepElement = null;
  let overlaySparkleLayerElement = null;

  function ensureStyleTag() {
    if (document.getElementById("read-depth-tracker-style")) {
      return;
    }

    const style = document.createElement("style");
    style.id = "read-depth-tracker-style";
    style.textContent = `
      @keyframes readDepthFloat {
        0% { transform: translateY(0px) scale(1); opacity: 0.25; }
        50% { transform: translateY(-8px) scale(1.08); opacity: 0.55; }
        100% { transform: translateY(0px) scale(1); opacity: 0.25; }
      }
      @keyframes readDepthAuraPulse {
        0% { opacity: 0.35; transform: scale(1); }
        50% { opacity: 0.65; transform: scale(1.03); }
        100% { opacity: 0.35; transform: scale(1); }
      }
      @keyframes readDepthOverlaySweep {
        0% { transform: translateX(-120%); opacity: 0; }
        30% { opacity: 0.45; }
        70% { opacity: 0.45; }
        100% { transform: translateX(120%); opacity: 0; }
      }
      @keyframes readDepthSparkleTwinkle {
        0% { opacity: 0; transform: scale(0.7); }
        30% { opacity: 0.9; transform: scale(1); }
        70% { opacity: 0.7; transform: scale(1.08); }
        100% { opacity: 0; transform: scale(0.72); }
      }
      @keyframes readDepthParticleDrift {
        0% { transform: translate3d(0, 0, 0); opacity: 0; }
        25% { opacity: 0.9; }
        100% { transform: translate3d(var(--rdx, 0), var(--rdy, -80px), 0); opacity: 0; }
      }
      #read-depth-tracker-indicator .read-depth-particle {
        position: absolute;
        pointer-events: none;
        animation-name: readDepthFloat;
        animation-iteration-count: infinite;
        animation-timing-function: ease-in-out;
      }
      #read-depth-rank-overlay .read-depth-overlay-aura {
        position: absolute;
        inset: -8%;
        pointer-events: none;
        animation: readDepthAuraPulse 6.4s ease-in-out infinite;
      }
      #read-depth-rank-overlay .read-depth-overlay-sweep {
        position: absolute;
        top: -20%;
        left: -40%;
        width: 80%;
        height: 140%;
        pointer-events: none;
        transform: skewX(-16deg);
        animation: readDepthOverlaySweep 9.5s linear infinite;
      }
      #read-depth-rank-overlay .read-depth-overlay-sparkle-layer {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }
      #read-depth-rank-overlay .read-depth-overlay-sparkle {
        position: absolute;
        width: var(--size, 6px);
        height: var(--size, 6px);
        border-radius: 999px;
        background: var(--sparkColor, rgba(255,255,255,0.9));
        box-shadow: 0 0 8px var(--sparkGlow, rgba(255,255,255,0.5));
        animation: readDepthSparkleTwinkle var(--dur, 2.8s) ease-in-out infinite;
        animation-delay: var(--delay, 0s);
      }
      #read-depth-rank-overlay .read-depth-overlay-particle {
        position: absolute;
        width: var(--psize, 3px);
        height: var(--psize, 3px);
        border-radius: 999px;
        background: var(--particleColor, rgba(255,255,255,0.85));
        box-shadow: 0 0 10px var(--particleGlow, rgba(255,255,255,0.45));
        animation: readDepthParticleDrift var(--pdur, 5.8s) linear infinite;
        animation-delay: var(--pdelay, 0s);
      }
    `;

    document.documentElement.appendChild(style);
  }

  function hsl(h, s, l, a = 1) {
    return `hsla(${h} ${s}% ${l}% / ${a})`;
  }

  function getLocalDayKey(date = new Date()) {
    const year = date.getFullYear();
    const month = `${date.getMonth() + 1}`.padStart(2, "0");
    const day = `${date.getDate()}`.padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function getDayStartSecond(date) {
    const dayStart = new Date(date);
    dayStart.setHours(0, 0, 0, 0);
    return Math.floor(dayStart.getTime() / 1000);
  }

  function formatDuration(totalSeconds) {
    const safeSeconds = Math.max(0, Math.floor(totalSeconds));
    const hours = Math.floor(safeSeconds / 3600);
    const minutes = Math.floor((safeSeconds % 3600) / 60);
    const seconds = safeSeconds % 60;

    if (hours > 0) {
      return `${hours}h ${`${minutes}`.padStart(2, "0")}m ${`${seconds}`.padStart(2, "0")}s`;
    }

    if (minutes > 0) {
      return `${minutes}m ${`${seconds}`.padStart(2, "0")}s`;
    }

    return `${seconds}s`;
  }

  function allocateElapsedSecondsAcrossDays(startSecond, endSecond) {
    const allocation = {};
    let cursorSecond = startSecond;

    while (cursorSecond < endSecond) {
      const cursorDate = new Date(cursorSecond * 1000);
      const dayStartSecond = getDayStartSecond(cursorDate);
      const nextDayStartSecond = dayStartSecond + 24 * 60 * 60;
      const chunkEndSecond = Math.min(endSecond, nextDayStartSecond);
      const dayKey = getLocalDayKey(cursorDate);
      allocation[dayKey] = (allocation[dayKey] || 0) + (chunkEndSecond - cursorSecond);
      cursorSecond = chunkEndSecond;
    }

    return allocation;
  }

  function getRankIndex(points) {
    return Math.min(Math.floor(points / 50), RANK_NAMES.length - 1);
  }

  function getRankTheme(rankIndex) {
    const hueA = (rankIndex * 37 + 12) % 360;
    const hueB = (hueA + 58) % 360;
    const hueC = (hueA + 126) % 360;

    return {
      name: RANK_NAMES[rankIndex],
      gradient: `linear-gradient(135deg, ${hsl(hueA, 68, 26, 0.96)} 0%, ${hsl(hueB, 70, 18, 0.98)} 55%, ${hsl(hueC, 72, 22, 0.98)} 100%)`,
      border: hsl(hueC, 84, 66, 0.52),
      accent: hsl(hueC, 94, 70, 1),
      text: "#f8fafc",
      rankColor: hsl(hueC, 96, 77, 1),
      overlayTint: `radial-gradient(circle at 80% 20%, ${hsl(hueA, 90, 60, 0.09)} 0%, transparent 42%), radial-gradient(circle at 20% 90%, ${hsl(hueB, 90, 60, 0.08)} 0%, transparent 45%)`,
      particleA: PARTICLE_SYMBOLS[rankIndex % PARTICLE_SYMBOLS.length],
      particleB: PARTICLE_SYMBOLS[(rankIndex + 3) % PARTICLE_SYMBOLS.length]
    };
  }

  function formatPoints(points) {
    return `${points} pt${points === 1 ? "" : "s"}`;
  }

  function formatPipTooltip(date, points) {
    return `${date.toLocaleDateString(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric"
    })}: ${formatPoints(points)}`;
  }

  async function ensureTrackedTimeLoaded() {
    if (trackedTimeLoaded) {
      return;
    }

    try {
      const result = await chrome.storage.local.get([STORAGE_KEYS.dailyTrackedSeconds]);
      const stored = result[STORAGE_KEYS.dailyTrackedSeconds];
      dailyTrackedSecondsCache = stored && typeof stored === "object" ? { ...stored } : {};
      trackedTimeLoaded = true;
    } catch (error) {
      console.debug("Read Depth Tracker tracked time load failed:", error);
      dailyTrackedSecondsCache = {};
      trackedTimeLoaded = true;
    }
  }

  function getLiveTrackedSecondsByDay(dayKey) {
    const baseSeconds = typeof dailyTrackedSecondsCache[dayKey] === "number"
      ? dailyTrackedSecondsCache[dayKey]
      : 0;

    if (trackedSessionStartSecond === null) {
      return baseSeconds;
    }

    const nowSecond = Math.floor(Date.now() / 1000);
    const pendingAllocation = allocateElapsedSecondsAcrossDays(trackedSessionStartSecond, nowSecond);
    return baseSeconds + (pendingAllocation[dayKey] || 0);
  }

  function renderTrackedTimeLabel() {
    if (!indicatorTrackedTimeElement && !indicatorMiniTrackedTimeElement) {
      return;
    }

    const todayKey = getLocalDayKey();
    const todaySeconds = getLiveTrackedSecondsByDay(todayKey);

    if (indicatorTrackedTimeElement) {
      indicatorTrackedTimeElement.textContent = `Tracked today: ${formatDuration(todaySeconds)}`;
    }

    if (indicatorMiniTrackedTimeElement) {
      indicatorMiniTrackedTimeElement.textContent = `Time: ${formatDuration(todaySeconds)}`;
    }
  }

  function commitTrackedTimeThroughNow() {
    if (trackedSessionStartSecond === null) {
      return;
    }

    const nowSecond = Math.floor(Date.now() / 1000);
    if (nowSecond <= trackedSessionStartSecond) {
      return;
    }

    const allocation = allocateElapsedSecondsAcrossDays(trackedSessionStartSecond, nowSecond);
    for (const [dayKey, seconds] of Object.entries(allocation)) {
      dailyTrackedSecondsCache[dayKey] = (dailyTrackedSecondsCache[dayKey] || 0) + seconds;
    }

    trackedSessionStartSecond = nowSecond;
  }

  async function persistTrackedTime() {
    try {
      await chrome.storage.local.set({
        [STORAGE_KEYS.dailyTrackedSeconds]: dailyTrackedSecondsCache
      });
    } catch (error) {
      console.debug("Read Depth Tracker tracked time save failed:", error);
    }
  }

  async function flushTrackedTime() {
    commitTrackedTimeThroughNow();
    await persistTrackedTime();
    renderTrackedTimeLabel();
  }

  function stopTrackedTimeIntervals() {
    if (trackedTimePersistIntervalId) {
      window.clearInterval(trackedTimePersistIntervalId);
      trackedTimePersistIntervalId = null;
    }
    if (trackedTimeLabelTickIntervalId) {
      window.clearInterval(trackedTimeLabelTickIntervalId);
      trackedTimeLabelTickIntervalId = null;
    }
  }

  function startTrackedTimeIntervals() {
    if (!trackedTimePersistIntervalId) {
      trackedTimePersistIntervalId = window.setInterval(() => {
        void flushTrackedTime();
      }, TRACKED_TIME_PERSIST_INTERVAL_MS);
    }

    if (!trackedTimeLabelTickIntervalId) {
      trackedTimeLabelTickIntervalId = window.setInterval(() => {
        renderTrackedTimeLabel();
      }, TRACKED_TIME_LABEL_TICK_MS);
    }
  }

  function startTrackedSessionIfNeeded() {
    if (!isTrackingActive || document.visibilityState !== "visible") {
      return;
    }

    if (trackedSessionStartSecond === null) {
      trackedSessionStartSecond = Math.floor(Date.now() / 1000);
    }

    startTrackedTimeIntervals();
    renderTrackedTimeLabel();
  }

  function pauseTrackedSession() {
    commitTrackedTimeThroughNow();
    trackedSessionStartSecond = null;
    stopTrackedTimeIntervals();
    void persistTrackedTime();
    renderTrackedTimeLabel();
  }

  function handleVisibilityChange() {
    if (!isTrackingActive) {
      return;
    }

    if (document.visibilityState === "visible") {
      startTrackedSessionIfNeeded();
    } else {
      pauseTrackedSession();
    }
  }

  function getPageStorageKey(url) {
    try {
      const parsed = new URL(url);
      const hash = parsed.hash || "";
      const isHashRouterRoute = hash.startsWith("#/") || hash.startsWith("#!/");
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

  function getStoredPercent(readingHistory, pageKey, rawUrl, hostname) {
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

  function collectCandidateLinksFromPage() {
    const candidates = new Set();
    const anchors = document.querySelectorAll("a[href]");

    for (const anchor of anchors) {
      const href = anchor.href;
      if (!href) {
        continue;
      }

      let parsed;
      try {
        parsed = new URL(href);
      } catch {
        continue;
      }

      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        continue;
      }

      if (getBaseDomain(parsed.hostname) !== currentBaseDomain) {
        continue;
      }

      const pageKey = getPageStorageKey(parsed.toString());
      if (!pageKey || pageKey === activePageKey) {
        continue;
      }

      candidates.add(pageKey);
    }

    return [...candidates];
  }

  async function captureLinksFromCurrentPageIfNeeded() {
    if (!isTrackingActive) {
      return;
    }

    if (scannedLinkSourcePages.has(activePageKey)) {
      return;
    }

    scannedLinkSourcePages.add(activePageKey);

    const discoveredPageKeys = collectCandidateLinksFromPage();
    if (discoveredPageKeys.length === 0) {
      return;
    }

    try {
      const result = await chrome.storage.local.get([STORAGE_KEYS.discoveredLinks]);
      const discoveredLinks = result[STORAGE_KEYS.discoveredLinks] || {};

      for (const discoveredPageKey of discoveredPageKeys) {
        const parsed = new URL(discoveredPageKey.slice("page::".length));
        const existing = discoveredLinks[discoveredPageKey] || {
          count: 0,
          url: parsed.toString(),
          domain: parsed.hostname,
          lastSeenAt: ""
        };

        discoveredLinks[discoveredPageKey] = {
          ...existing,
          count: (typeof existing.count === "number" ? existing.count : 0) + 1,
          url: existing.url || parsed.toString(),
          domain: existing.domain || parsed.hostname,
          lastSeenAt: new Date().toISOString()
        };
      }

      await chrome.storage.local.set({
        [STORAGE_KEYS.discoveredLinks]: discoveredLinks
      });

      if (domainExplorer) {
        await domainExplorer.refresh();
      }
    } catch (error) {
      console.debug("Read Depth Tracker link capture failed:", error);
    }
  }

  function isStorageEntryForCurrentDomain(entryKey) {
    if (!entryKey || typeof entryKey !== "string") {
      return false;
    }

    if (entryKey === currentDomain || entryKey === currentBaseDomain) {
      return true;
    }

    const normalized = entryKey.startsWith("page::")
      ? entryKey.slice("page::".length)
      : entryKey;

    try {
      const parsed = new URL(normalized);
      const hostname = parsed.hostname;
      return hostname === currentDomain || getBaseDomain(hostname) === currentBaseDomain;
    } catch {
      return false;
    }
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

  function isTrackableScrollContainer(node) {
    if (!node || !(node instanceof Element)) {
      return false;
    }

    if (node === document.documentElement || node === document.body) {
      return false;
    }

    return (node.scrollHeight - node.clientHeight) > 24;
  }

  function getScrollMetrics() {
    if (isTrackableScrollContainer(activeScrollContainer)) {
      const element = activeScrollContainer;
      const scrollTop = Math.max(0, element.scrollTop || 0);
      const scrollHeight = Math.max(0, element.scrollHeight || 0);
      const clientHeight = Math.max(0, element.clientHeight || 0);
      const denominator = scrollHeight - clientHeight;

      if (denominator > 0) {
        return {
          scrollTop,
          scrollHeight,
          clientHeight,
          denominator,
          percent: Math.max(0, Math.min(100, (scrollTop / denominator) * 100))
        };
      }
    }

    const docEl = document.documentElement;
    const body = document.body;

    const scrollTop = Math.max(
      window.scrollY || 0,
      docEl ? docEl.scrollTop || 0 : 0,
      body ? body.scrollTop || 0 : 0
    );

    const scrollHeight = Math.max(
      docEl ? docEl.scrollHeight || 0 : 0,
      docEl ? docEl.offsetHeight || 0 : 0,
      body ? body.scrollHeight || 0 : 0,
      body ? body.offsetHeight || 0 : 0
    );

    const clientHeight = Math.max(
      window.innerHeight || 0,
      docEl ? docEl.clientHeight || 0 : 0
    );

    const denominator = scrollHeight - clientHeight;
    if (denominator <= 0) {
      return { scrollTop, scrollHeight, clientHeight, denominator, percent: 0 };
    }

    return {
      scrollTop,
      scrollHeight,
      clientHeight,
      denominator,
      percent: Math.max(0, Math.min(100, (scrollTop / denominator) * 100))
    };
  }

  function getVisualProgressPercent() {
    const viewportHeight = Math.max(
      window.innerHeight || 0,
      document.documentElement ? document.documentElement.clientHeight || 0 : 0
    );

    if (viewportHeight <= 0) {
      return 0;
    }

    const mainElement = document.querySelector("main");
    const directChildren = mainElement ? Array.from(mainElement.children) : [];
    const blockNodes = directChildren.length > 0
      ? directChildren
      : Array.from(document.querySelectorAll("main > section, main > article, section, article"));

    const minCandidateHeight = Math.max(160, viewportHeight * 0.35);
    let totalHeight = 0;
    let minTop = Infinity;
    let validCount = 0;

    for (const node of blockNodes) {
      if (!(node instanceof HTMLElement)) {
        continue;
      }

      const rect = node.getBoundingClientRect();
      const measuredHeight = Math.max(rect.height || 0, node.scrollHeight || 0);
      if (measuredHeight < minCandidateHeight) {
        continue;
      }

      totalHeight += measuredHeight;
      minTop = Math.min(minTop, rect.top);
      validCount += 1;

      if (validCount >= 60) {
        break;
      }
    }

    if (validCount < 2 || totalHeight <= viewportHeight) {
      return 0;
    }

    const consumed = Math.max(0, Math.min(totalHeight, -minTop + viewportHeight));
    return Math.max(0, Math.min(100, (consumed / totalHeight) * 100));
  }

  function getProgressPercentSnapshot() {
    const metrics = getScrollMetrics();
    const nativePercent = metrics.percent;
    const visualPercent = getVisualProgressPercent();
    return {
      nativePercent,
      visualPercent,
      percent: Math.max(nativePercent, visualPercent)
    };
  }

  function ensureOverlay() {
    if (overlayElement) {
      return;
    }

    const overlay = document.createElement("div");
    overlay.id = "read-depth-rank-overlay";
    Object.assign(overlay.style, {
      position: "fixed",
      inset: "0",
      zIndex: "2147483646",
      pointerEvents: "none",
      opacity: "1"
    });

    const aura = document.createElement("div");
    aura.className = "read-depth-overlay-aura";
    Object.assign(aura.style, {
      opacity: "0"
    });

    const sweep = document.createElement("div");
    sweep.className = "read-depth-overlay-sweep";
    Object.assign(sweep.style, {
      opacity: "0"
    });

    const sparkleLayer = document.createElement("div");
    sparkleLayer.className = "read-depth-overlay-sparkle-layer";
    Object.assign(sparkleLayer.style, {
      opacity: "0"
    });

    overlay.appendChild(aura);
    overlay.appendChild(sweep);
    overlay.appendChild(sparkleLayer);

    overlayElement = overlay;
    overlayAuraElement = aura;
    overlaySweepElement = sweep;
    overlaySparkleLayerElement = sparkleLayer;
    document.documentElement.appendChild(overlayElement);
  }

  function getRankOverlayIntensity(rankIndex) {
    if (rankIndex < 5) {
      return 0;
    }

    const maxIndex = Math.max(5, RANK_NAMES.length - 1);
    const normalized = Math.min(1, (rankIndex - 5) / (maxIndex - 5 || 1));
    return 0.08 + normalized * 0.26;
  }

  function getPastWeekEntries(dailyScores) {
    const entries = [];

    for (let offset = 6; offset >= 0; offset -= 1) {
      const date = new Date();
      date.setHours(0, 0, 0, 0);
      date.setDate(date.getDate() - offset);
      const dayKey = getLocalDayKey(date);

      entries.push({
        dayKey,
        date,
        points: typeof dailyScores[dayKey] === "number" ? dailyScores[dayKey] : 0,
        isToday: offset === 0
      });
    }

    return entries;
  }

  function applyRankTheme(rankIndex) {
    if (!indicatorElement) {
      return;
    }

    const theme = getRankTheme(rankIndex);
    indicatorElement.style.background = theme.gradient;
    indicatorElement.style.border = `1px solid ${theme.border}`;
    indicatorElement.style.boxShadow = `0 10px 30px ${hsl((rankIndex * 37) % 360, 85, 40, 0.35)}`;

    if (indicatorValueElement) {
      indicatorValueElement.style.color = theme.text;
    }

    if (indicatorScoreElement) {
      indicatorScoreElement.style.color = theme.text;
    }

    if (indicatorRankElement) {
      indicatorRankElement.style.color = theme.rankColor;
      indicatorRankElement.textContent = `Rank ${rankIndex + 1}: ${theme.name}`;
    }

    if (overlayElement) {
      const intensity = getRankOverlayIntensity(rankIndex);
      const baseHue = (rankIndex * 37 + 12) % 360;
      const warmHue = (baseHue + 48) % 360;
      const coolHue = (baseHue + 132) % 360;

      overlayElement.style.background = intensity > 0
        ? `${theme.overlayTint}, radial-gradient(circle at 50% 50%, ${hsl(baseHue, 90, 58, intensity * 0.22)} 0%, transparent 66%)`
        : theme.overlayTint;

      if (overlayAuraElement) {
        overlayAuraElement.style.opacity = `${Math.min(0.72, intensity * 1.7)}`;
        overlayAuraElement.style.background = `radial-gradient(circle at 50% 18%, ${hsl(warmHue, 95, 66, intensity * 0.36)} 0%, transparent 58%), radial-gradient(circle at 50% 88%, ${hsl(coolHue, 92, 64, intensity * 0.28)} 0%, transparent 60%)`;
        overlayAuraElement.style.filter = `blur(${6 + Math.round(intensity * 30)}px)`;
      }

      if (overlaySweepElement) {
        overlaySweepElement.style.opacity = `${Math.min(0.46, intensity * 1.4)}`;
        overlaySweepElement.style.background = `linear-gradient(90deg, transparent 0%, ${hsl(baseHue, 96, 76, intensity * 0.28)} 48%, ${hsl(warmHue, 95, 78, intensity * 0.34)} 52%, transparent 100%)`;
        overlaySweepElement.style.filter = `blur(${2 + Math.round(intensity * 10)}px)`;
        overlaySweepElement.style.animationDuration = `${9.5 - intensity * 4.2}s`;
      }

      if (overlaySparkleLayerElement) {
        overlaySparkleLayerElement.style.opacity = `${Math.min(0.8, intensity * 2.1)}`;
        overlaySparkleLayerElement.replaceChildren();

        const sparkleCount = intensity > 0 ? 8 + Math.round(intensity * 36) : 0;
        const particleCount = intensity > 0 ? 10 + Math.round(intensity * 54) : 0;

        for (let i = 0; i < sparkleCount; i += 1) {
          const sparkle = document.createElement("span");
          sparkle.className = "read-depth-overlay-sparkle";

          const left = (i * 37 + rankIndex * 11) % 100;
          const top = (i * 29 + rankIndex * 7) % 100;
          const size = 3 + ((i + rankIndex) % 5);
          const duration = 2.2 + ((i + rankIndex) % 6) * 0.45;
          const delay = ((i * 0.23) + rankIndex * 0.07) % 2.8;
          const color = hsl((baseHue + i * 9) % 360, 96, 84, 0.92);
          const glow = hsl((warmHue + i * 7) % 360, 95, 72, 0.52);

          sparkle.style.left = `${left}%`;
          sparkle.style.top = `${top}%`;
          sparkle.style.setProperty("--size", `${size}px`);
          sparkle.style.setProperty("--dur", `${duration}s`);
          sparkle.style.setProperty("--delay", `${delay}s`);
          sparkle.style.setProperty("--sparkColor", color);
          sparkle.style.setProperty("--sparkGlow", glow);

          overlaySparkleLayerElement.appendChild(sparkle);
        }

        for (let i = 0; i < particleCount; i += 1) {
          const particle = document.createElement("span");
          particle.className = "read-depth-overlay-particle";

          const left = (i * 17 + rankIndex * 13) % 100;
          const top = 100 + (i % 12) * 3;
          const size = 2 + ((i + rankIndex) % 4);
          const driftX = -40 + ((i * 19 + rankIndex * 5) % 80);
          const driftY = -(40 + ((i * 23 + rankIndex * 3) % 180));
          const duration = 4.8 + ((i + rankIndex) % 7) * 0.7;
          const delay = ((i * 0.19) + rankIndex * 0.05) % 3.2;
          const color = hsl((coolHue + i * 11) % 360, 95, 78, 0.86);
          const glow = hsl((baseHue + i * 13) % 360, 90, 68, 0.44);

          particle.style.left = `${left}%`;
          particle.style.top = `${top}%`;
          particle.style.setProperty("--psize", `${size}px`);
          particle.style.setProperty("--rdx", `${driftX}px`);
          particle.style.setProperty("--rdy", `${driftY}px`);
          particle.style.setProperty("--pdur", `${duration}s`);
          particle.style.setProperty("--pdelay", `${delay}s`);
          particle.style.setProperty("--particleColor", color);
          particle.style.setProperty("--particleGlow", glow);

          overlaySparkleLayerElement.appendChild(particle);
        }
      }
    }

    if (particlesLayerElement) {
      particlesLayerElement.replaceChildren();

      for (let i = 0; i < 14; i += 1) {
        const node = document.createElement("span");
        node.className = "read-depth-particle";
        node.textContent = i % 2 === 0 ? theme.particleA : theme.particleB;

        const left = (i * 17 + rankIndex * 7) % 100;
        const top = (i * 23 + rankIndex * 5) % 100;
        const size = 10 + ((i + rankIndex) % 7);
        const duration = 2.8 + ((i + rankIndex) % 5) * 0.6;
        const delay = (i * 0.13) % 1.2;

        Object.assign(node.style, {
          left: `${left}%`,
          top: `${top}%`,
          fontSize: `${size}px`,
          color: hsl((rankIndex * 37 + i * 11) % 360, 92, 74, 0.65),
          animationDuration: `${duration}s`,
          animationDelay: `${delay}s`
        });

        particlesLayerElement.appendChild(node);
      }
    }
  }

  function renderWeeklyPips(dailyScores, accentColor) {
    if (!indicatorPipsElement) {
      return;
    }

    indicatorPipsElement.replaceChildren();
    const entries = getPastWeekEntries(dailyScores);
    const maxPoints = Math.max(10, ...entries.map((entry) => entry.points));

    for (const entry of entries) {
      const pip = document.createElement("div");
      const normalized = entry.points > 0 ? Math.min(1, entry.points / maxPoints) : 0;
      const size = 8 + Math.round(normalized * 8);
      const opacity = entry.points > 0 ? 0.4 + normalized * 0.6 : 0.2;

      pip.title = formatPipTooltip(entry.date, entry.points);
      Object.assign(pip.style, {
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: "999px",
        background: entry.points > 0 ? accentColor : "rgba(255, 255, 255, 0.18)",
        opacity: `${opacity}`,
        border: entry.isToday ? "1px solid rgba(255,255,255,0.95)" : "1px solid rgba(255,255,255,0.15)",
        boxShadow: entry.isToday ? "0 0 0 2px rgba(255,255,255,0.2)" : "none",
        cursor: "help"
      });

      indicatorPipsElement.appendChild(pip);
    }
  }

  function renderIndicatorLayout() {
    if (!indicatorElement || !indicatorShellElement || !indicatorBodyElement) {
      return;
    }

    indicatorElement.style.width = isIndicatorMinimized
      ? "min(176px, calc(100vw - 24px))"
      : "min(360px, calc(100vw - 24px))";

    indicatorShellElement.style.paddingRight = isIndicatorMinimized ? "48px" : "72px";
    indicatorBodyElement.style.display = isIndicatorMinimized ? "none" : "block";
    indicatorElement.style.maxHeight = isIndicatorMinimized ? "none" : "90vh";
    indicatorElement.style.overflowY = isIndicatorMinimized ? "hidden" : "auto";
    indicatorElement.style.overflowX = "hidden";

    if (particlesLayerElement) {
      particlesLayerElement.style.opacity = isIndicatorMinimized ? "0.22" : "1";
    }

    if (indicatorMinimizeButtonElement) {
      indicatorMinimizeButtonElement.style.display = isIndicatorMinimized ? "none" : "inline-flex";
    }

    if (indicatorMaximizeButtonElement) {
      indicatorMaximizeButtonElement.style.display = isIndicatorMinimized ? "inline-flex" : "none";
    }

    if (indicatorDebugButtonElement) {
      indicatorDebugButtonElement.style.display = isIndicatorMinimized ? "none" : "inline-flex";
    }

    if (indicatorMiniTrackedTimeElement) {
      indicatorMiniTrackedTimeElement.style.display = isIndicatorMinimized ? "block" : "none";
    }

    if (indicatorMiniScoreElement) {
      indicatorMiniScoreElement.style.display = isIndicatorMinimized ? "block" : "none";
    }

    if (isIndicatorMinimized) {
      indicatorElement.scrollTop = 0;
      setDebugViewOpen(false);
    }
  }

  function renderIndicatorTabs() {
    if (
      !indicatorCompanionTabButtonElement
      || !indicatorExplorerTabButtonElement
      || !indicatorCalendarTabButtonElement
      || !indicatorNotesTabButtonElement
      || !indicatorAnimationsTabButtonElement
      || !indicatorCompanionPanelElement
      || !indicatorExplorerPanelElement
      || !indicatorCalendarPanelElement
      || !indicatorNotesPanelElement
      || !indicatorAnimationsPanelElement
    ) {
      return;
    }

    if (
      !BATTLE_FEATURES_ENABLED
      && (activeIndicatorTab === "battle" || activeIndicatorTab === "store")
    ) {
      activeIndicatorTab = "companion";
    }

    const isCompanionActive = activeIndicatorTab === "companion";
    const isExplorerActive = activeIndicatorTab === "explorer";
    const isCalendarActive = activeIndicatorTab === "calendar";
    const isNotesActive = activeIndicatorTab === "notes";
    const isAnimationsActive = activeIndicatorTab === "animations";
    const isBattleActive = activeIndicatorTab === "battle";
    const isStoreActive = activeIndicatorTab === "store";

    indicatorCompanionPanelElement.style.display = isCompanionActive ? "block" : "none";
    indicatorExplorerPanelElement.style.display = isExplorerActive ? "block" : "none";
    indicatorCalendarPanelElement.style.display = isCalendarActive ? "block" : "none";
    indicatorNotesPanelElement.style.display = isNotesActive ? "block" : "none";
    indicatorAnimationsPanelElement.style.display = isAnimationsActive ? "block" : "none";
    if (indicatorBattlePanelElement) {
      indicatorBattlePanelElement.style.display = isBattleActive ? "block" : "none";
    }
    if (indicatorStorePanelElement) {
      indicatorStorePanelElement.style.display = isStoreActive ? "block" : "none";
    }

    const activeButtonStyles = {
      background: "rgba(255,255,255,0.22)",
      borderColor: "rgba(255,255,255,0.32)",
      color: "#ffffff"
    };

    const inactiveButtonStyles = {
      background: "rgba(255,255,255,0.08)",
      borderColor: "rgba(255,255,255,0.16)",
      color: "rgba(255,255,255,0.72)"
    };

    Object.assign(
      indicatorCompanionTabButtonElement.style,
      isCompanionActive ? activeButtonStyles : inactiveButtonStyles
    );
    Object.assign(
      indicatorExplorerTabButtonElement.style,
      isExplorerActive ? activeButtonStyles : inactiveButtonStyles
    );
    Object.assign(
      indicatorCalendarTabButtonElement.style,
      isCalendarActive ? activeButtonStyles : inactiveButtonStyles
    );
    Object.assign(
      indicatorNotesTabButtonElement.style,
      isNotesActive ? activeButtonStyles : inactiveButtonStyles
    );
    Object.assign(
      indicatorAnimationsTabButtonElement.style,
      isAnimationsActive ? activeButtonStyles : inactiveButtonStyles
    );
    if (indicatorBattleTabButtonElement) {
      Object.assign(
        indicatorBattleTabButtonElement.style,
        isBattleActive ? activeButtonStyles : inactiveButtonStyles
      );
    }
    if (indicatorStoreTabButtonElement) {
      Object.assign(
        indicatorStoreTabButtonElement.style,
        isStoreActive ? activeButtonStyles : inactiveButtonStyles
      );
    }
  }

  function createIndicator() {
    if (indicatorElement) {
      return;
    }

    ensureStyleTag();
    ensureOverlay();

    const container = document.createElement("div");
    container.id = "read-depth-tracker-indicator";

    const shell = document.createElement("div");
    const controls = document.createElement("div");
    const minimizeButton = document.createElement("button");
    const maximizeButton = document.createElement("button");
    const debugButton = document.createElement("button");

    const value = document.createElement("div");
    value.textContent = "Read 0%";
    const miniScore = document.createElement("div");
    miniScore.textContent = "Today: 0 pts";
    const miniTrackedTime = document.createElement("div");
    miniTrackedTime.textContent = "Time: 0s";

    const body = document.createElement("div");
    const tabs = document.createElement("div");
    const companionTabButton = document.createElement("button");
    const explorerTabButton = document.createElement("button");
    const calendarTabButton = document.createElement("button");
    const notesTabButton = document.createElement("button");
    const animationsTabButton = document.createElement("button");
    const battleTabButton = document.createElement("button");
    const storeTabButton = document.createElement("button");
    const companionPanel = document.createElement("div");
    const explorerPanel = document.createElement("div");
    const calendarPanel = document.createElement("div");
    const notesPanel = document.createElement("div");
    const animationsPanel = document.createElement("div");
    const battlePanel = document.createElement("div");
    const storePanel = document.createElement("div");
    const score = document.createElement("div");
    score.textContent = "Today: 0 pts";
    const trackedTime = document.createElement("div");
    trackedTime.textContent = "Tracked today: 0s";

    const rank = document.createElement("div");
    rank.textContent = "Rank 1: Page Sprout";

    const pips = document.createElement("div");
    const companionBattleButton = document.createElement("button");
    const debugDrawer = document.createElement("div");
    const debugTitle = document.createElement("div");
    const debugOutput = document.createElement("pre");
    const debugActions = document.createElement("div");
    const debugRefreshButton = document.createElement("button");
    const debugTreatsButton = document.createElement("button");
    const debugResetPetButton = document.createElement("button");
    const debugResetPageButton = document.createElement("button");
    const debugResetDomainButton = document.createElement("button");
    const debugCloseButton = document.createElement("button");
    const particles = document.createElement("div");

    Object.assign(container.style, {
      position: "fixed",
      left: "16px",
      bottom: "16px",
      zIndex: "2147483647",
      width: "min(360px, calc(100vw - 24px))",
      maxHeight: "90vh",
      overflowX: "hidden",
      overflowY: "auto",
      padding: "12px",
      borderRadius: "14px",
      color: "#f8fafc",
      fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif",
      fontSize: "12px",
      letterSpacing: "0.2px",
      lineHeight: "1.25",
      userSelect: "none",
      pointerEvents: "auto"
    });

    Object.assign(shell.style, {
      position: "relative",
      zIndex: "2",
      paddingRight: "72px"
    });

    Object.assign(controls.style, {
      position: "absolute",
      top: "0",
      right: "0",
      zIndex: "3",
      display: "flex",
      alignItems: "center",
      gap: "6px"
    });

    for (const button of [minimizeButton, maximizeButton]) {
      button.type = "button";
      Object.assign(button.style, {
        width: "24px",
        height: "24px",
        borderRadius: "999px",
        border: "1px solid rgba(255,255,255,0.28)",
        background: "rgba(255,255,255,0.16)",
        color: "#ffffff",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "14px",
        fontWeight: "800",
        lineHeight: "1",
        cursor: "pointer",
        padding: "0"
      });
    }

    debugButton.type = "button";
    debugButton.textContent = "Debug";
    debugButton.setAttribute("aria-label", "Open debug view");
    Object.assign(debugButton.style, {
      position: "absolute",
      right: "0",
      bottom: "0",
      zIndex: "4",
      borderRadius: "8px",
      border: "1px solid rgba(255,255,255,0.24)",
      background: "rgba(255,255,255,0.14)",
      color: "#ffffff",
      fontSize: "10px",
      fontWeight: "800",
      padding: "5px 8px",
      display: "none",
      cursor: "pointer"
    });
    debugButton.addEventListener("click", (event) => {
      event.stopPropagation();
      setDebugViewOpen(!isDebugViewOpen);
    });

    minimizeButton.textContent = "−";
    minimizeButton.setAttribute("aria-label", "Minimize read tracker");
    minimizeButton.addEventListener("click", (event) => {
      event.stopPropagation();
      isIndicatorMinimized = true;
      renderIndicatorLayout();
    });

    maximizeButton.textContent = "+";
    maximizeButton.setAttribute("aria-label", "Maximize read tracker");
    maximizeButton.addEventListener("click", (event) => {
      event.stopPropagation();
      isIndicatorMinimized = false;
      renderIndicatorLayout();
    });

    Object.assign(value.style, {
      position: "relative",
      zIndex: "2",
      fontSize: "15px",
      fontWeight: "800",
      marginBottom: "2px",
      cursor: "pointer"
    });

    Object.assign(miniTrackedTime.style, {
      position: "relative",
      zIndex: "2",
      fontSize: "10px",
      fontWeight: "700",
      color: "rgba(255,255,255,0.86)",
      marginBottom: "4px",
      display: "none"
    });

    Object.assign(miniScore.style, {
      position: "relative",
      zIndex: "2",
      fontSize: "10px",
      fontWeight: "700",
      color: "rgba(255,255,255,0.92)",
      marginBottom: "2px",
      display: "none"
    });

    value.addEventListener("click", () => {
      if (isIndicatorMinimized) {
        isIndicatorMinimized = false;
        renderIndicatorLayout();
      }
    });

    Object.assign(body.style, {
      display: "block",
      paddingBottom: "30px"
    });

    Object.assign(tabs.style, {
      display: "flex",
      flexWrap: "wrap",
      gap: "6px",
      marginTop: "8px"
    });

    const tabButtons = [companionTabButton, explorerTabButton, calendarTabButton, notesTabButton, animationsTabButton];
    if (BATTLE_FEATURES_ENABLED) {
      tabButtons.push(battleTabButton, storeTabButton);
    }

    for (const button of tabButtons) {
      button.type = "button";
      Object.assign(button.style, {
        borderRadius: "999px",
        border: "1px solid rgba(255,255,255,0.16)",
        background: "rgba(255,255,255,0.08)",
        color: "rgba(255,255,255,0.72)",
        padding: "4px 8px",
        fontSize: "10px",
        fontWeight: "800",
        cursor: "pointer"
      });
    }

    companionTabButton.textContent = "Companion";
    explorerTabButton.textContent = "Explorer";
    calendarTabButton.textContent = "Calendar";
    notesTabButton.textContent = "Notes";
    animationsTabButton.textContent = "Page FX";
    battleTabButton.textContent = "Battle";
    storeTabButton.textContent = "Store";

    companionTabButton.addEventListener("click", (event) => {
      event.stopPropagation();
      activeIndicatorTab = "companion";
      renderIndicatorTabs();
    });

    explorerTabButton.addEventListener("click", async (event) => {
      event.stopPropagation();
      activeIndicatorTab = "explorer";
      renderIndicatorTabs();
      if (domainExplorer) {
        await domainExplorer.refresh();
      }
    });

    calendarTabButton.addEventListener("click", async (event) => {
      event.stopPropagation();
      activeIndicatorTab = "calendar";
      renderIndicatorTabs();
      if (calendarView) {
        await calendarView.refresh();
      }
    });

    notesTabButton.addEventListener("click", async (event) => {
      event.stopPropagation();
      activeIndicatorTab = "notes";
      renderIndicatorTabs();
      if (notesView) {
        await notesView.refresh();
      }
    });

    animationsTabButton.addEventListener("click", async (event) => {
      event.stopPropagation();
      activeIndicatorTab = "animations";
      renderIndicatorTabs();
      if (pageAnimationsView) {
        await pageAnimationsView.refresh();
      }
    });

    if (BATTLE_FEATURES_ENABLED) {
      battleTabButton.addEventListener("click", async (event) => {
        event.stopPropagation();
        activeIndicatorTab = "battle";
        renderIndicatorTabs();
        if (battleStore) {
          await battleStore.refresh();
        }
      });

      storeTabButton.addEventListener("click", async (event) => {
        event.stopPropagation();
        activeIndicatorTab = "store";
        renderIndicatorTabs();
        if (battleStore) {
          await battleStore.refresh();
        }
      });
    }

    Object.assign(companionPanel.style, {
      display: "block"
    });

    Object.assign(explorerPanel.style, {
      display: "none"
    });

    Object.assign(calendarPanel.style, {
      display: "none"
    });

    Object.assign(notesPanel.style, {
      display: "none"
    });

    Object.assign(animationsPanel.style, {
      display: "none"
    });

    Object.assign(battlePanel.style, {
      display: "none"
    });

    Object.assign(storePanel.style, {
      display: "none"
    });

    Object.assign(score.style, {
      position: "relative",
      zIndex: "2",
      fontSize: "11px",
      fontWeight: "700",
      marginBottom: "2px"
    });

    Object.assign(rank.style, {
      position: "relative",
      zIndex: "2",
      fontSize: "11px",
      fontWeight: "700",
      marginBottom: "8px"
    });

    Object.assign(trackedTime.style, {
      position: "relative",
      zIndex: "2",
      fontSize: "11px",
      fontWeight: "700",
      color: "rgba(255,255,255,0.88)",
      marginBottom: "8px"
    });

    Object.assign(pips.style, {
      position: "relative",
      zIndex: "2",
      display: "flex",
      alignItems: "center",
      gap: "6px",
      minHeight: "16px",
      marginBottom: "8px"
    });

    companionBattleButton.type = "button";
    companionBattleButton.textContent = "Start Battle (3 treats)";
    Object.assign(companionBattleButton.style, {
      display: "none",
      width: "100%",
      borderRadius: "8px",
      border: "1px solid rgba(255,255,255,0.28)",
      background: "rgba(255,255,255,0.14)",
      color: "#ffffff",
      fontSize: "11px",
      fontWeight: "800",
      padding: "6px 8px",
      marginBottom: "8px",
      cursor: "pointer"
    });

    companionBattleButton.addEventListener("click", async (event) => {
      event.stopPropagation();
      if (!BATTLE_FEATURES_ENABLED) {
        return;
      }
      if (!battleStore || typeof battleStore.startBattle !== "function") {
        activeIndicatorTab = "battle";
        renderIndicatorTabs();
        return;
      }

      await battleStore.startBattle();
      await refreshScoreWidgets();
    });

    Object.assign(debugDrawer.style, {
      position: "absolute",
      left: "0",
      right: "0",
      top: "32px",
      bottom: "0",
      zIndex: "5",
      borderRadius: "10px",
      border: "1px solid rgba(255,255,255,0.18)",
      background: "rgba(2,6,23,0.94)",
      backdropFilter: "blur(4px)",
      padding: "8px",
      display: "none",
      overflow: "auto"
    });

    Object.assign(debugTitle.style, {
      fontSize: "11px",
      fontWeight: "800",
      color: "rgba(255,255,255,0.92)",
      marginBottom: "6px"
    });
    debugTitle.textContent = "Debug View";

    Object.assign(debugOutput.style, {
      margin: "0 0 8px 0",
      padding: "8px",
      borderRadius: "8px",
      border: "1px solid rgba(255,255,255,0.14)",
      background: "rgba(255,255,255,0.04)",
      fontSize: "10px",
      lineHeight: "1.35",
      color: "rgba(255,255,255,0.86)",
      whiteSpace: "pre-wrap",
      wordBreak: "break-word"
    });
    debugOutput.textContent = "Loading debug snapshot...";

    Object.assign(debugActions.style, {
      display: "flex",
      flexWrap: "wrap",
      gap: "6px"
    });

    for (const button of [
      debugRefreshButton,
      debugTreatsButton,
      debugResetPetButton,
      debugResetPageButton,
      debugResetDomainButton,
      debugCloseButton
    ]) {
      button.type = "button";
      Object.assign(button.style, {
        borderRadius: "8px",
        border: "1px solid rgba(255,255,255,0.24)",
        background: "rgba(255,255,255,0.1)",
        color: "#ffffff",
        fontSize: "10px",
        fontWeight: "700",
        padding: "5px 7px",
        cursor: "pointer"
      });
    }

    debugRefreshButton.textContent = "Refresh";
    debugRefreshButton.addEventListener("click", () => {
      void renderDebugOutput();
    });

    debugTreatsButton.textContent = "+100 Treats";
    debugTreatsButton.addEventListener("click", async () => {
      if (petGame && typeof petGame.grantTreats === "function") {
        await petGame.grantTreats(100);
        await refreshScoreWidgets();
      }
      await renderDebugOutput();
    });

    debugResetPetButton.textContent = "Reset Pet";
    debugResetPetButton.addEventListener("click", async () => {
      if (petGame && typeof petGame.resetPet === "function") {
        await petGame.resetPet();
        await refreshScoreWidgets();
      }
      await renderDebugOutput();
    });

    debugResetPageButton.textContent = "Reset Page %";
    debugResetPageButton.addEventListener("click", async () => {
      const result = await chrome.storage.local.get([STORAGE_KEYS.readingHistory]);
      const history = result[STORAGE_KEYS.readingHistory] || {};
      history[activePageKey] = 0;
      await chrome.storage.local.set({
        [STORAGE_KEYS.readingHistory]: history
      });
      maxRecordedPercent = 0;
      updateIndicator(0);
      await refreshScoreWidgets();
      await renderDebugOutput();
    });

    debugResetDomainButton.textContent = "Reset Domain";
    debugResetDomainButton.addEventListener("click", async () => {
      const result = await chrome.storage.local.get([
        STORAGE_KEYS.readingHistory,
        STORAGE_KEYS.discoveredLinks,
        STORAGE_KEYS.pageNotes,
        STORAGE_KEYS.pageDecorations,
        STORAGE_KEYS.dailyPageAwards,
        STORAGE_KEYS.dailyScores
      ]);

      const readingHistory = { ...(result[STORAGE_KEYS.readingHistory] || {}) };
      const discoveredLinks = { ...(result[STORAGE_KEYS.discoveredLinks] || {}) };
      const pageNotes = { ...(result[STORAGE_KEYS.pageNotes] || {}) };
      const pageDecorations = { ...(result[STORAGE_KEYS.pageDecorations] || {}) };
      const dailyPageAwards = { ...(result[STORAGE_KEYS.dailyPageAwards] || {}) };
      const dailyScores = { ...(result[STORAGE_KEYS.dailyScores] || {}) };

      for (const key of Object.keys(readingHistory)) {
        if (isStorageEntryForCurrentDomain(key)) {
          delete readingHistory[key];
        }
      }

      for (const key of Object.keys(discoveredLinks)) {
        if (isStorageEntryForCurrentDomain(key)) {
          delete discoveredLinks[key];
        }
      }

      for (const key of Object.keys(pageNotes)) {
        if (isStorageEntryForCurrentDomain(key)) {
          delete pageNotes[key];
        }
      }

      for (const key of Object.keys(pageDecorations)) {
        if (isStorageEntryForCurrentDomain(key)) {
          delete pageDecorations[key];
        }
      }

      for (const [dayKey, pageAwards] of Object.entries(dailyPageAwards)) {
        if (!pageAwards || typeof pageAwards !== "object") {
          continue;
        }

        let removedPoints = 0;
        const nextDayAwards = { ...pageAwards };
        for (const pageKey of Object.keys(nextDayAwards)) {
          if (isStorageEntryForCurrentDomain(pageKey)) {
            const awardedPoints = typeof nextDayAwards[pageKey] === "number"
              ? nextDayAwards[pageKey]
              : POINTS_PER_PAGE_COMPLETE;
            removedPoints += awardedPoints;
            delete nextDayAwards[pageKey];
          }
        }

        if (removedPoints > 0) {
          if (Object.keys(nextDayAwards).length === 0) {
            delete dailyPageAwards[dayKey];
          } else {
            dailyPageAwards[dayKey] = nextDayAwards;
          }

          const currentDayScore = typeof dailyScores[dayKey] === "number" ? dailyScores[dayKey] : 0;
          dailyScores[dayKey] = Math.max(0, currentDayScore - removedPoints);
        }
      }

      await chrome.storage.local.set({
        [STORAGE_KEYS.readingHistory]: readingHistory,
        [STORAGE_KEYS.discoveredLinks]: discoveredLinks,
        [STORAGE_KEYS.pageNotes]: pageNotes,
        [STORAGE_KEYS.pageDecorations]: pageDecorations,
        [STORAGE_KEYS.dailyPageAwards]: dailyPageAwards,
        [STORAGE_KEYS.dailyScores]: dailyScores
      });

      maxRecordedPercent = 0;
      updateIndicator(0);
      await refreshScoreWidgets();
      await renderDebugOutput();
    });

    debugCloseButton.textContent = "Close";
    debugCloseButton.addEventListener("click", () => {
      setDebugViewOpen(false);
    });

    Object.assign(particles.style, {
      position: "absolute",
      inset: "0",
      pointerEvents: "none",
      zIndex: "1"
    });

    controls.appendChild(minimizeButton);
    controls.appendChild(maximizeButton);
    shell.appendChild(controls);
    shell.appendChild(debugButton);
    shell.appendChild(value);
    shell.appendChild(miniScore);
    shell.appendChild(miniTrackedTime);
    tabs.appendChild(companionTabButton);
    tabs.appendChild(explorerTabButton);
    tabs.appendChild(calendarTabButton);
    tabs.appendChild(notesTabButton);
    tabs.appendChild(animationsTabButton);
    if (BATTLE_FEATURES_ENABLED) {
      tabs.appendChild(battleTabButton);
      tabs.appendChild(storeTabButton);
    }
    companionPanel.appendChild(score);
    companionPanel.appendChild(trackedTime);
    companionPanel.appendChild(rank);
    companionPanel.appendChild(pips);
    companionPanel.appendChild(companionBattleButton);

    if (petGame) {
      petGame.attach(companionPanel);
    }

    if (domainExplorer) {
      domainExplorer.attach(explorerPanel);
    }

    if (calendarView) {
      calendarView.attach(calendarPanel);
    }

    if (notesView) {
      notesView.attach(notesPanel);
    }

    if (pageAnimationsView) {
      pageAnimationsView.attach(animationsPanel);
    }

    if (BATTLE_FEATURES_ENABLED && battleStore) {
      battleStore.attachBattlePanel(battlePanel);
      battleStore.attachStorePanel(storePanel);
    }

    body.appendChild(companionPanel);
    body.appendChild(explorerPanel);
    body.appendChild(calendarPanel);
    body.appendChild(notesPanel);
    body.appendChild(animationsPanel);
    if (BATTLE_FEATURES_ENABLED) {
      body.appendChild(battlePanel);
      body.appendChild(storePanel);
    }
    body.appendChild(tabs);
    debugActions.appendChild(debugRefreshButton);
    debugActions.appendChild(debugTreatsButton);
    debugActions.appendChild(debugResetPetButton);
    debugActions.appendChild(debugResetPageButton);
    debugActions.appendChild(debugResetDomainButton);
    debugActions.appendChild(debugCloseButton);
    debugDrawer.appendChild(debugTitle);
    debugDrawer.appendChild(debugOutput);
    debugDrawer.appendChild(debugActions);
    shell.appendChild(debugDrawer);
    shell.appendChild(body);
    container.appendChild(shell);
    container.appendChild(particles);

    indicatorElement = container;
    indicatorShellElement = shell;
    indicatorControlsElement = controls;
    indicatorMinimizeButtonElement = minimizeButton;
    indicatorMaximizeButtonElement = maximizeButton;
    indicatorDebugButtonElement = debugButton;
    indicatorDebugDrawerElement = debugDrawer;
    indicatorDebugOutputElement = debugOutput;
    indicatorBodyElement = body;
    indicatorTabsElement = tabs;
    indicatorCompanionTabButtonElement = companionTabButton;
    indicatorExplorerTabButtonElement = explorerTabButton;
    indicatorCalendarTabButtonElement = calendarTabButton;
    indicatorNotesTabButtonElement = notesTabButton;
    indicatorAnimationsTabButtonElement = animationsTabButton;
    indicatorBattleTabButtonElement = BATTLE_FEATURES_ENABLED ? battleTabButton : null;
    indicatorStoreTabButtonElement = BATTLE_FEATURES_ENABLED ? storeTabButton : null;
    indicatorCompanionPanelElement = companionPanel;
    indicatorExplorerPanelElement = explorerPanel;
    indicatorCalendarPanelElement = calendarPanel;
    indicatorNotesPanelElement = notesPanel;
    indicatorAnimationsPanelElement = animationsPanel;
    indicatorBattlePanelElement = BATTLE_FEATURES_ENABLED ? battlePanel : null;
    indicatorStorePanelElement = BATTLE_FEATURES_ENABLED ? storePanel : null;
    indicatorCompanionBattleButtonElement = companionBattleButton;
    indicatorValueElement = value;
    indicatorMiniScoreElement = miniScore;
    indicatorMiniTrackedTimeElement = miniTrackedTime;
    indicatorScoreElement = score;
    indicatorTrackedTimeElement = trackedTime;
    indicatorRankElement = rank;
    indicatorPipsElement = pips;
    particlesLayerElement = particles;

    document.documentElement.appendChild(indicatorElement);
    renderIndicatorTabs();
    renderIndicatorLayout();
  }

  function renderCompanionBattleButton() {
    if (!indicatorCompanionBattleButtonElement) {
      return;
    }

    if (!BATTLE_FEATURES_ENABLED || !petGame || typeof petGame.getState !== "function") {
      indicatorCompanionBattleButtonElement.style.display = "none";
      return;
    }

    const treats = petGame.getState().treats;
    const entryCost = battleStore && typeof battleStore.getBattleEntryTreatCost === "function"
      ? battleStore.getBattleEntryTreatCost()
      : 3;

    indicatorCompanionBattleButtonElement.textContent = `Start Battle (${entryCost} treats)`;
    indicatorCompanionBattleButtonElement.style.display = treats >= entryCost ? "block" : "none";
  }

  async function renderDebugOutput() {
    if (!indicatorDebugOutputElement) {
      return;
    }

    try {
      const result = await chrome.storage.local.get([
        STORAGE_KEYS.enabledDomains,
        STORAGE_KEYS.readingHistory,
        STORAGE_KEYS.pageNotes,
        STORAGE_KEYS.pageDecorations,
        STORAGE_KEYS.dailyScores,
        STORAGE_KEYS.dailyTrackedSeconds,
        STORAGE_KEYS.petState
      ]);

      const enabledDomains = result[STORAGE_KEYS.enabledDomains] || {};
      const readingHistory = result[STORAGE_KEYS.readingHistory] || {};
      const pageNotes = result[STORAGE_KEYS.pageNotes] || {};
      const pageDecorations = result[STORAGE_KEYS.pageDecorations] || {};
      const dailyScores = result[STORAGE_KEYS.dailyScores] || {};
      const dailyTrackedSeconds = result[STORAGE_KEYS.dailyTrackedSeconds] || {};
      const petState = petGame && typeof petGame.getState === "function"
        ? petGame.getState()
        : (result[STORAGE_KEYS.petState] || {});

      const dayKey = getLocalDayKey();
      const storedPagePercent = getStoredPercent(readingHistory, activePageKey, currentUrl, currentDomain);
      const pageDecoration = activePageKey ? pageDecorations[activePageKey] : null;
      const todayTracked = getLiveTrackedSecondsByDay(dayKey);
      const progressSnapshot = getProgressPercentSnapshot();

      const lines = [
        `Updated: ${new Date().toLocaleString()}`,
        `Tracking active: ${isTrackingActive}`,
        `Indicator minimized: ${isIndicatorMinimized}`,
        `Current URL: ${currentUrl}`,
        `Current domain: ${currentDomain}`,
        `Base domain: ${currentBaseDomain}`,
        `Active page key: ${activePageKey}`,
        `Current page progress: ${Math.round(maxRecordedPercent)}%`,
        `Stored page progress: ${Math.round(storedPagePercent)}%`,
        `Current page FX: ${pageDecoration && pageDecoration.name ? pageDecoration.name : "none"}`,
        `Native progress sample: ${Math.round(progressSnapshot.nativePercent)}%`,
        `Visual progress sample: ${Math.round(progressSnapshot.visualPercent)}%`,
        `Effective progress sample: ${Math.round(progressSnapshot.percent)}%`,
        `Today points: ${typeof dailyScores[dayKey] === "number" ? dailyScores[dayKey] : 0}`,
        `Today tracked: ${formatDuration(todayTracked)}`,
        `Pet level: ${petState.level || 1}`,
        `Pet treats: ${petState.treats || 0}`,
        `Pet gold: ${petState.gold || 0}`,
        `Enabled domains: ${Object.keys(enabledDomains).length}`,
        `Tracked pages stored: ${Object.keys(readingHistory).length}`,
        `Pages with notes: ${Object.keys(pageNotes).length}`,
        "",
        "Debug options:",
        "- Refresh snapshot",
        "- +100 Treats",
        "- Reset pet (level/resources/items)",
        "- Reset current page progress",
        "- Reset all for this domain"
      ];

      indicatorDebugOutputElement.textContent = lines.join("\n");
    } catch (error) {
      indicatorDebugOutputElement.textContent = `Debug snapshot failed: ${error}`;
    }
  }

  function setDebugViewOpen(open) {
    isDebugViewOpen = open;

    if (indicatorDebugDrawerElement) {
      indicatorDebugDrawerElement.style.display = isDebugViewOpen ? "block" : "none";
    }

    if (isDebugViewOpen) {
      void renderDebugOutput();
    }
  }

  function removeIndicator() {
    if (indicatorElement) {
      indicatorElement.remove();
    }

    if (overlayElement) {
      overlayElement.remove();
    }

    if (petGame) {
      petGame.detach();
    }

    if (domainExplorer) {
      domainExplorer.detach();
    }

    if (calendarView) {
      calendarView.detach();
    }

    if (notesView) {
      notesView.detach();
    }

    if (pageAnimationsView) {
      pageAnimationsView.detach();
    }

    if (battleStore) {
      battleStore.detach();
    }

    indicatorElement = null;
    indicatorShellElement = null;
    indicatorControlsElement = null;
    indicatorMinimizeButtonElement = null;
    indicatorMaximizeButtonElement = null;
    indicatorDebugButtonElement = null;
    indicatorDebugDrawerElement = null;
    indicatorDebugOutputElement = null;
    indicatorBodyElement = null;
    indicatorTabsElement = null;
    indicatorCompanionTabButtonElement = null;
    indicatorExplorerTabButtonElement = null;
    indicatorCalendarTabButtonElement = null;
    indicatorNotesTabButtonElement = null;
    indicatorAnimationsTabButtonElement = null;
    indicatorBattleTabButtonElement = null;
    indicatorStoreTabButtonElement = null;
    indicatorCompanionPanelElement = null;
    indicatorExplorerPanelElement = null;
    indicatorCalendarPanelElement = null;
    indicatorNotesPanelElement = null;
    indicatorAnimationsPanelElement = null;
    indicatorBattlePanelElement = null;
    indicatorStorePanelElement = null;
    indicatorCompanionBattleButtonElement = null;
    indicatorValueElement = null;
    indicatorMiniScoreElement = null;
    indicatorMiniTrackedTimeElement = null;
    indicatorScoreElement = null;
    indicatorTrackedTimeElement = null;
    indicatorRankElement = null;
    indicatorPipsElement = null;
    particlesLayerElement = null;
    overlayElement = null;
    overlayAuraElement = null;
    overlaySweepElement = null;
    overlaySparkleLayerElement = null;
  }

  async function refreshScoreWidgets() {
    if (!indicatorScoreElement || !indicatorRankElement || !indicatorPipsElement) {
      return;
    }

    try {
      const { dailyScores = {} } = await chrome.storage.local.get([STORAGE_KEYS.dailyScores]);
      const dayKey = getLocalDayKey();
      todayPoints = typeof dailyScores[dayKey] === "number" ? dailyScores[dayKey] : 0;

      indicatorScoreElement.textContent = `Today: ${formatPoints(todayPoints)}`;
      if (indicatorMiniScoreElement) {
        indicatorMiniScoreElement.textContent = `Today: ${formatPoints(todayPoints)}`;
      }
      renderTrackedTimeLabel();
      const rankIndex = getRankIndex(todayPoints);
      applyRankTheme(rankIndex);
      renderWeeklyPips(dailyScores, getRankTheme(rankIndex).accent);

      if (petGame) {
        petGame.render();
      }

      renderCompanionBattleButton();

      if (domainExplorer) {
        await domainExplorer.refresh();
      }

      if (calendarView) {
        await calendarView.refresh();
      }

      if (notesView) {
        await notesView.refresh();
      }

      if (pageAnimationsView) {
        await pageAnimationsView.refresh();
      }

      if (battleStore) {
        await battleStore.refresh();
      }

      if (isDebugViewOpen) {
        await renderDebugOutput();
      }
    } catch (error) {
      console.debug("Read Depth Tracker score widget refresh failed:", error);
    }
  }

  async function grantTreatFromReading() {
    if (!petGame) {
      return;
    }

    if (typeof petGame.grantTreats === "function") {
      await petGame.grantTreats(1);
    }
  }

  function updateIndicator(percent) {
    if (!indicatorValueElement) {
      return;
    }

    indicatorValueElement.textContent = `Read ${Math.round(percent)}%`;
  }

  async function writeHighWaterMarkIfNeeded(currentPercent, pageKeyForWrite = activePageKey) {
    if (!isTrackingActive) {
      return;
    }

    if (!pageKeyForWrite || pageKeyForWrite !== activePageKey) {
      return;
    }

    if (currentPercent <= maxRecordedPercent) {
      return;
    }

    maxRecordedPercent = currentPercent;

    try {
      const { readingHistory = {} } = await chrome.storage.local.get([STORAGE_KEYS.readingHistory]);
      const storedPercent = getStoredPercent(readingHistory, pageKeyForWrite, currentUrl, currentDomain);

      if (maxRecordedPercent <= storedPercent) {
        maxRecordedPercent = storedPercent;
        return;
      }

      await chrome.storage.local.set({
        [STORAGE_KEYS.readingHistory]: {
          ...readingHistory,
          [pageKeyForWrite]: maxRecordedPercent
        }
      });

      if (domainExplorer) {
        await domainExplorer.refresh();
      }
    } catch (error) {
      console.debug("Read Depth Tracker storage write failed:", error);
    }
  }

  async function awardPointsIfNeeded(currentPercent, pageKeyForAward = activePageKey) {
    if (!isTrackingActive || !pageKeyForAward || pageKeyForAward !== activePageKey) {
      return;
    }

    if (currentPercent < BOTTOM_AWARD_THRESHOLD) {
      return;
    }

    const dayKey = getLocalDayKey();

    try {
      const { dailyScores = {}, dailyPageAwards = {} } = await chrome.storage.local.get([
        STORAGE_KEYS.dailyScores,
        STORAGE_KEYS.dailyPageAwards
      ]);

      const todaysAwards = {
        ...(dailyPageAwards[dayKey] || {})
      };

      if (typeof todaysAwards[pageKeyForAward] === "number") {
        await refreshScoreWidgets();
        return;
      }

      todaysAwards[pageKeyForAward] = POINTS_PER_PAGE_COMPLETE;

      const updatedDailyScores = {
        ...dailyScores,
        [dayKey]: (typeof dailyScores[dayKey] === "number" ? dailyScores[dayKey] : 0) + POINTS_PER_PAGE_COMPLETE
      };

      await chrome.storage.local.set({
        [STORAGE_KEYS.dailyScores]: updatedDailyScores,
        [STORAGE_KEYS.dailyPageAwards]: {
          ...dailyPageAwards,
          [dayKey]: todaysAwards
        }
      });

      todayPoints = updatedDailyScores[dayKey];
      await grantTreatFromReading();
      await refreshScoreWidgets();
    } catch (error) {
      console.debug("Read Depth Tracker point award failed:", error);
    }
  }

  function onScroll(event) {
    if (!isTrackingActive || ticking) {
      return;
    }

    if (event && indicatorElement && event.target instanceof Node && indicatorElement.contains(event.target)) {
      return;
    }

    if (event && isTrackableScrollContainer(event.target)) {
      activeScrollContainer = event.target;
    }

    ticking = true;
    requestAnimationFrame(async () => {
      try {
        const pageKeyAtEvent = activePageKey;
        const progressSnapshot = getProgressPercentSnapshot();
        await writeHighWaterMarkIfNeeded(progressSnapshot.percent, pageKeyAtEvent);
        await awardPointsIfNeeded(progressSnapshot.percent, pageKeyAtEvent);
        updateIndicator(maxRecordedPercent);
      } finally {
        ticking = false;
      }
    });
  }

  async function initializePageEntryIfNeeded(history, pageKey, existingPercent) {
    if (typeof history[pageKey] === "number") {
      return;
    }

    try {
      await chrome.storage.local.set({
        [STORAGE_KEYS.readingHistory]: {
          ...history,
          [pageKey]: existingPercent
        }
      });
    } catch (error) {
      console.debug("Read Depth Tracker page key initialization failed:", error);
    }
  }

  async function startTracking(initialReadingHistory = null) {
    if (isTrackingActive) {
      return;
    }

    await ensureTrackedTimeLoaded();

    const history = initialReadingHistory && typeof initialReadingHistory === "object"
      ? initialReadingHistory
      : (await chrome.storage.local.get([STORAGE_KEYS.readingHistory])).readingHistory || {};

    maxRecordedPercent = getStoredPercent(history, activePageKey, currentUrl, currentDomain);
    await initializePageEntryIfNeeded(history, activePageKey, maxRecordedPercent);

    if (petGame) {
      await petGame.load();
    }

    isTrackingActive = true;
    createIndicator();
    startTrackedSessionIfNeeded();
    await refreshScoreWidgets();
    await captureLinksFromCurrentPageIfNeeded();

    const progressSnapshot = getProgressPercentSnapshot();
    updateIndicator(maxRecordedPercent);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("wheel", onScroll, { passive: true, capture: true });
    window.addEventListener("touchmove", onScroll, { passive: true, capture: true });
    window.addEventListener("keydown", onScroll, { capture: true });
    scrollPollIntervalId = window.setInterval(() => {
      onScroll();
    }, SCROLL_POLL_INTERVAL_MS);

    const pageKeyAtStart = activePageKey;
    await writeHighWaterMarkIfNeeded(progressSnapshot.percent, pageKeyAtStart);
    await awardPointsIfNeeded(progressSnapshot.percent, pageKeyAtStart);
    updateIndicator(maxRecordedPercent);
  }

  function stopTracking() {
    if (!isTrackingActive) {
      return;
    }

    pauseTrackedSession();
    isTrackingActive = false;
    ticking = false;
    activeScrollContainer = null;
    if (scrollPollIntervalId) {
      window.clearInterval(scrollPollIntervalId);
      scrollPollIntervalId = null;
    }
    window.removeEventListener("scroll", onScroll);
    document.removeEventListener("scroll", onScroll, { capture: true });
    window.removeEventListener("wheel", onScroll, { capture: true });
    window.removeEventListener("touchmove", onScroll, { capture: true });
    window.removeEventListener("keydown", onScroll, { capture: true });
    removeIndicator();
  }

  function patchHistoryMethods() {
    if (history[HISTORY_PATCH_FLAG]) {
      return;
    }

    history[HISTORY_PATCH_FLAG] = true;

    const originalPushState = history.pushState;
    const originalReplaceState = history.replaceState;

    history.pushState = function (...args) {
      const result = originalPushState.apply(this, args);
      window.dispatchEvent(new Event(ROUTE_CHANGED_EVENT));
      return result;
    };

    history.replaceState = function (...args) {
      const result = originalReplaceState.apply(this, args);
      window.dispatchEvent(new Event(ROUTE_CHANGED_EVENT));
      return result;
    };
  }

  async function syncActivePageKeyFromLocation() {
    const nextUrl = window.location.href;
    const nextPageKey = getPageStorageKey(nextUrl);

    if (!nextPageKey || nextPageKey === activePageKey) {
      return;
    }

    currentUrl = nextUrl;
    activePageKey = nextPageKey;
    activeScrollContainer = null;

    try {
      const { readingHistory = {} } = await chrome.storage.local.get([STORAGE_KEYS.readingHistory]);
      maxRecordedPercent = getStoredPercent(readingHistory, activePageKey, currentUrl, currentDomain);

      await initializePageEntryIfNeeded(readingHistory, activePageKey, maxRecordedPercent);

      if (isTrackingActive) {
        const progressSnapshot = getProgressPercentSnapshot();
        const pageKeyAtRouteSync = activePageKey;
        updateIndicator(maxRecordedPercent);
        await writeHighWaterMarkIfNeeded(progressSnapshot.percent, pageKeyAtRouteSync);
        await awardPointsIfNeeded(progressSnapshot.percent, pageKeyAtRouteSync);
        updateIndicator(maxRecordedPercent);
        await captureLinksFromCurrentPageIfNeeded();
        if (pageAnimationsView) {
          await pageAnimationsView.refresh();
        }
        await refreshScoreWidgets();
      }
    } catch (error) {
      console.debug("Read Depth Tracker route sync failed:", error);
    }
  }

  function setupRouteChangeListeners() {
    patchHistoryMethods();

    window.addEventListener("popstate", () => {
      void syncActivePageKeyFromLocation();
    });

    window.addEventListener("hashchange", () => {
      void syncActivePageKeyFromLocation();
    });

    window.addEventListener(ROUTE_CHANGED_EVENT, () => {
      void syncActivePageKeyFromLocation();
    });

    if (!routeWatchIntervalId) {
      routeWatchIntervalId = window.setInterval(() => {
        const latestUrl = window.location.href;
        if (latestUrl !== currentUrl) {
          void syncActivePageKeyFromLocation();
        }
      }, URL_WATCH_INTERVAL_MS);
    }
  }

  function handleToggleMessage(message) {
    if (!message || message.type !== MESSAGE_TYPES.TOGGLE_CHANGED) {
      return;
    }

    if (message.domain !== currentBaseDomain) {
      return;
    }

    if (message.enabled) {
      void startTracking();
    } else {
      stopTracking();
    }
  }

  async function init() {
    try {
      const { enabledDomains = {}, readingHistory = {} } = await chrome.storage.local.get([
        STORAGE_KEYS.enabledDomains,
        STORAGE_KEYS.readingHistory
      ]);

      const isDomainEnabled = Boolean(
        enabledDomains[currentBaseDomain] || enabledDomains[currentDomain]
      );

      setupRouteChangeListeners();
      document.addEventListener("visibilitychange", handleVisibilityChange);
      chrome.runtime.onMessage.addListener(handleToggleMessage);

      if (isDomainEnabled) {
        await startTracking(readingHistory);
      }
    } catch (error) {
      console.debug("Read Depth Tracker initialization failed:", error);
    }
  }

  void init();
})();
