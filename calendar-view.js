(() => {
  function ensureCalendarViewStyles() {
    if (document.getElementById("read-depth-calendar-view-style")) {
      return;
    }

    const style = document.createElement("style");
    style.id = "read-depth-calendar-view-style";
    style.textContent = `
      #read-depth-calendar-panel {
        position: relative;
        z-index: 2;
        border: 1px solid rgba(255,255,255,0.18);
        border-radius: 10px;
        padding: 8px;
        background: rgba(0,0,0,0.18);
        backdrop-filter: blur(2px);
      }
      #read-depth-calendar-panel .calendar-header {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 8px;
      }
      #read-depth-calendar-panel .calendar-title {
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: rgba(255,255,255,0.72);
      }
      #read-depth-calendar-panel .calendar-month {
        font-size: 12px;
        font-weight: 800;
        color: rgba(255,255,255,0.94);
      }
      #read-depth-calendar-panel .calendar-weekdays,
      #read-depth-calendar-panel .calendar-grid {
        display: grid;
        grid-template-columns: repeat(7, minmax(0, 1fr));
        gap: 4px;
      }
      #read-depth-calendar-panel .calendar-weekday {
        font-size: 9px;
        font-weight: 700;
        text-align: center;
        color: rgba(255,255,255,0.56);
        text-transform: uppercase;
      }
      #read-depth-calendar-panel .calendar-day {
        min-height: 40px;
        border-radius: 8px;
        padding: 4px;
        border: 1px solid rgba(255,255,255,0.12);
        background: rgba(255,255,255,0.06);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 2px;
      }
      #read-depth-calendar-panel .calendar-day.is-outside {
        opacity: 0.28;
      }
      #read-depth-calendar-panel .calendar-day.is-today {
        border-color: rgba(255,255,255,0.46);
        box-shadow: 0 0 0 1px rgba(255,255,255,0.18);
      }
      #read-depth-calendar-panel .calendar-day-number {
        font-size: 10px;
        font-weight: 800;
        color: rgba(255,255,255,0.92);
      }
      #read-depth-calendar-panel .calendar-day-points {
        font-size: 9px;
        font-weight: 700;
        color: rgba(255,255,255,0.72);
      }
      #read-depth-calendar-panel .calendar-day-time {
        font-size: 8px;
        font-weight: 700;
        color: rgba(255,255,255,0.62);
      }
      #read-depth-calendar-panel .calendar-hover-tooltip {
        position: absolute;
        z-index: 12;
        max-width: 250px;
        pointer-events: none;
        border-radius: 8px;
        border: 1px solid rgba(255,255,255,0.22);
        background: rgba(2, 6, 23, 0.95);
        box-shadow: 0 8px 28px rgba(0,0,0,0.4);
        padding: 7px;
        color: rgba(255,255,255,0.9);
        font-size: 9px;
        line-height: 1.35;
        white-space: pre-wrap;
        display: none;
      }
    `;

    document.documentElement.appendChild(style);
  }

  function getLocalDayKey(date) {
    const year = date.getFullYear();
    const month = `${date.getMonth() + 1}`.padStart(2, "0");
    const day = `${date.getDate()}`.padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function getCalendarCells(referenceDate) {
    const year = referenceDate.getFullYear();
    const month = referenceDate.getMonth();
    const firstDayOfMonth = new Date(year, month, 1);
    const startOffset = firstDayOfMonth.getDay();
    const gridStart = new Date(year, month, 1 - startOffset);
    const cells = [];

    for (let index = 0; index < 42; index += 1) {
      const cellDate = new Date(gridStart);
      cellDate.setDate(gridStart.getDate() + index);
      cells.push(cellDate);
    }

    return cells;
  }

  function formatDurationShort(totalSeconds) {
    const safeSeconds = Math.max(0, Math.floor(totalSeconds));
    const hours = Math.floor(safeSeconds / 3600);
    const minutes = Math.floor((safeSeconds % 3600) / 60);

    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }

    if (minutes > 0) {
      return `${minutes}m`;
    }

    return safeSeconds > 0 ? `${safeSeconds}s` : "";
  }

  function formatPageLabel(pageKey) {
    const normalized = pageKey.startsWith("page::")
      ? pageKey.slice("page::".length)
      : pageKey;

    try {
      const parsed = new URL(normalized);
      const path = `${parsed.pathname}${parsed.search}${parsed.hash}`;
      const shortPath = path && path !== "/" ? path : "/";
      return `${parsed.hostname}${shortPath}`;
    } catch {
      return pageKey;
    }
  }

  function buildDayTooltipText({ cellDate, points, trackedSeconds, pageAwards }) {
    const lines = [];
    lines.push(cellDate.toLocaleDateString(undefined, {
      weekday: "long",
      month: "short",
      day: "numeric"
    }));
    lines.push(`Points: ${points}`);
    lines.push(`Tracked: ${formatDurationShort(trackedSeconds) || "0s"}`);

    const pageKeys = Object.keys(pageAwards || {});
    if (pageKeys.length > 0) {
      lines.push(`Pages completed: ${pageKeys.length}`);
      for (const pageKey of pageKeys.slice(0, 4)) {
        lines.push(`- ${formatPageLabel(pageKey)}`);
      }
      if (pageKeys.length > 4) {
        lines.push(`- +${pageKeys.length - 4} more`);
      }
    } else {
      lines.push("Pages completed: 0");
    }

    return lines.join("\n");
  }

  function createCalendarView({
    storageArea,
    storageKey,
    trackedTimeStorageKey = "dailyTrackedSeconds",
    dailyPageAwardsStorageKey = "dailyPageAwards"
  }) {
    let panelElement = null;
    let monthLabelElement = null;
    let gridElement = null;
    let hoverTooltipElement = null;

    function hideHoverTooltip() {
      if (hoverTooltipElement) {
        hoverTooltipElement.style.display = "none";
      }
    }

    function showHoverTooltip(text, event) {
      if (!panelElement || !hoverTooltipElement) {
        return;
      }

      hoverTooltipElement.textContent = text;
      hoverTooltipElement.style.display = "block";

      const panelRect = panelElement.getBoundingClientRect();
      const tooltipRect = hoverTooltipElement.getBoundingClientRect();

      let left = event.clientX - panelRect.left + 10;
      let top = event.clientY - panelRect.top + 10;

      left = Math.min(left, panelRect.width - tooltipRect.width - 8);
      left = Math.max(8, left);
      top = Math.min(top, panelRect.height - tooltipRect.height - 8);
      top = Math.max(8, top);

      hoverTooltipElement.style.left = `${left}px`;
      hoverTooltipElement.style.top = `${top}px`;
    }

    async function refresh() {
      if (!gridElement || !monthLabelElement) {
        return;
      }

      try {
        const result = await storageArea.get([storageKey, trackedTimeStorageKey, dailyPageAwardsStorageKey]);
        const dailyScores = result[storageKey] || {};
        const dailyTrackedSeconds = result[trackedTimeStorageKey] || {};
        const dailyPageAwards = result[dailyPageAwardsStorageKey] || {};
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const cells = getCalendarCells(today);
        const numericScores = Object.values(dailyScores).filter((value) => typeof value === "number");
        const maxPoints = Math.max(10, ...numericScores);

        monthLabelElement.textContent = today.toLocaleDateString(undefined, {
          month: "long",
          year: "numeric"
        });

        gridElement.replaceChildren();

        for (const cellDate of cells) {
          const dayKey = getLocalDayKey(cellDate);
          const points = typeof dailyScores[dayKey] === "number" ? dailyScores[dayKey] : 0;
          const trackedSeconds = typeof dailyTrackedSeconds[dayKey] === "number" ? dailyTrackedSeconds[dayKey] : 0;
          const pageAwards = dailyPageAwards[dayKey] && typeof dailyPageAwards[dayKey] === "object"
            ? dailyPageAwards[dayKey]
            : {};
          const isCurrentMonth = cellDate.getMonth() === today.getMonth();
          const isToday = cellDate.getTime() === today.getTime();
          const intensity = points > 0 ? Math.min(1, points / maxPoints) : 0;

          const day = document.createElement("div");
          day.className = "calendar-day";
          if (!isCurrentMonth) {
            day.classList.add("is-outside");
          }
          if (isToday) {
            day.classList.add("is-today");
          }

          day.style.background = points > 0
            ? `linear-gradient(180deg, rgba(125,211,252,${0.12 + intensity * 0.32}), rgba(74,222,128,${0.08 + intensity * 0.26}))`
            : "rgba(255,255,255,0.06)";

          const number = document.createElement("div");
          number.className = "calendar-day-number";
          number.textContent = `${cellDate.getDate()}`;

          const pointsLabel = document.createElement("div");
          pointsLabel.className = "calendar-day-points";
          pointsLabel.textContent = points > 0 ? `${points} pts` : "";

          const timeLabel = document.createElement("div");
          timeLabel.className = "calendar-day-time";
          timeLabel.textContent = trackedSeconds > 0 ? formatDurationShort(trackedSeconds) : "";

          const hoverText = buildDayTooltipText({
            cellDate,
            points,
            trackedSeconds,
            pageAwards
          });

          day.title = `${cellDate.toLocaleDateString()}: ${points} pts, ${formatDurationShort(trackedSeconds) || "0s"} tracked`;
          day.addEventListener("mouseenter", (event) => {
            showHoverTooltip(hoverText, event);
          });
          day.addEventListener("mousemove", (event) => {
            showHoverTooltip(hoverText, event);
          });
          day.addEventListener("mouseleave", () => {
            hideHoverTooltip();
          });

          day.appendChild(number);
          day.appendChild(pointsLabel);
          day.appendChild(timeLabel);
          gridElement.appendChild(day);
        }

        hideHoverTooltip();
      } catch (error) {
        console.debug("Read Depth Tracker calendar view refresh failed:", error);
      }
    }

    function attach(parentElement) {
      ensureCalendarViewStyles();

      if (panelElement) {
        return;
      }

      const panel = document.createElement("div");
      panel.id = "read-depth-calendar-panel";

      const header = document.createElement("div");
      header.className = "calendar-header";

      const title = document.createElement("div");
      title.className = "calendar-title";
      title.textContent = "Reading Calendar";

      const monthLabel = document.createElement("div");
      monthLabel.className = "calendar-month";

      const weekdays = document.createElement("div");
      weekdays.className = "calendar-weekdays";
      for (const label of ["S", "M", "T", "W", "T", "F", "S"]) {
        const weekday = document.createElement("div");
        weekday.className = "calendar-weekday";
        weekday.textContent = label;
        weekdays.appendChild(weekday);
      }

      const grid = document.createElement("div");
      grid.className = "calendar-grid";

      const hoverTooltip = document.createElement("div");
      hoverTooltip.className = "calendar-hover-tooltip";

      header.appendChild(title);
      header.appendChild(monthLabel);
      panel.appendChild(header);
      panel.appendChild(weekdays);
      panel.appendChild(grid);
      panel.appendChild(hoverTooltip);
      parentElement.appendChild(panel);

      panelElement = panel;
      monthLabelElement = monthLabel;
      gridElement = grid;
      hoverTooltipElement = hoverTooltip;
      void refresh();
    }

    function detach() {
      if (panelElement) {
        panelElement.remove();
      }
      panelElement = null;
      monthLabelElement = null;
      gridElement = null;
      hoverTooltipElement = null;
    }

    return {
      attach,
      detach,
      refresh
    };
  }

  window.ReadDepthCalendarView = {
    createCalendarView
  };
})();
