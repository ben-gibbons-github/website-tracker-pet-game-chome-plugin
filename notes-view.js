(() => {
  function ensureNotesViewStyles() {
    if (document.getElementById("read-depth-notes-view-style")) {
      return;
    }

    const style = document.createElement("style");
    style.id = "read-depth-notes-view-style";
    style.textContent = `
      #read-depth-notes-panel {
        position: relative;
        z-index: 2;
        border: 1px solid rgba(255,255,255,0.18);
        border-radius: 10px;
        padding: 8px;
        background: rgba(0,0,0,0.18);
        backdrop-filter: blur(2px);
      }
      #read-depth-notes-panel .notes-title,
      #read-depth-notes-panel .notes-section-title {
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: rgba(255,255,255,0.72);
      }
      #read-depth-notes-panel .notes-title {
        margin-bottom: 8px;
      }
      #read-depth-notes-panel .notes-section + .notes-section {
        margin-top: 12px;
        padding-top: 10px;
        border-top: 1px solid rgba(255,255,255,0.08);
      }
      #read-depth-notes-panel .notes-page-label,
      #read-depth-notes-panel .notes-domain-label {
        margin-top: 4px;
        font-size: 11px;
        font-weight: 700;
        color: rgba(255,255,255,0.94);
        word-break: break-word;
      }
      #read-depth-notes-panel .notes-empty {
        margin-top: 6px;
        font-size: 11px;
        color: rgba(255,255,255,0.68);
      }
      #read-depth-notes-panel .notes-compose {
        margin-top: 6px;
        display: grid;
        gap: 6px;
      }
      #read-depth-notes-panel .notes-textarea {
        width: 100%;
        min-height: 78px;
        resize: vertical;
        box-sizing: border-box;
        border-radius: 8px;
        border: 1px solid rgba(255,255,255,0.18);
        background: rgba(255,255,255,0.08);
        color: #ffffff;
        padding: 8px;
        font: inherit;
      }
      #read-depth-notes-panel .notes-textarea::placeholder {
        color: rgba(255,255,255,0.48);
      }
      #read-depth-notes-panel .notes-actions {
        display: flex;
        gap: 6px;
        flex-wrap: wrap;
      }
      #read-depth-notes-panel .notes-button,
      #read-depth-notes-panel .notes-toggle-button,
      #read-depth-notes-panel .notes-delete-button {
        border-radius: 8px;
        border: 1px solid rgba(255,255,255,0.22);
        background: rgba(255,255,255,0.12);
        color: #ffffff;
        font-size: 10px;
        font-weight: 700;
        padding: 5px 8px;
        cursor: pointer;
      }
      #read-depth-notes-panel .notes-list,
      #read-depth-notes-panel .notes-domain-list,
      #read-depth-notes-panel .notes-all-domains-list {
        display: grid;
        gap: 6px;
        margin-top: 8px;
      }
      #read-depth-notes-panel .notes-item,
      #read-depth-notes-panel .notes-domain-group,
      #read-depth-notes-panel .notes-all-domains-group {
        border: 1px solid rgba(255,255,255,0.12);
        border-radius: 8px;
        background: rgba(255,255,255,0.05);
        padding: 6px;
      }
      #read-depth-notes-panel .notes-item-header,
      #read-depth-notes-panel .notes-domain-header,
      #read-depth-notes-panel .notes-all-domains-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      #read-depth-notes-panel .notes-item-time,
      #read-depth-notes-panel .notes-domain-meta,
      #read-depth-notes-panel .notes-all-domains-meta,
      #read-depth-notes-panel .notes-page-meta {
        font-size: 10px;
        color: rgba(255,255,255,0.64);
      }
      #read-depth-notes-panel .notes-item-text {
        margin-top: 5px;
        font-size: 11px;
        color: rgba(255,255,255,0.9);
        white-space: pre-wrap;
        word-break: break-word;
      }
      #read-depth-notes-panel .notes-page-block + .notes-page-block {
        margin-top: 8px;
        padding-top: 8px;
        border-top: 1px solid rgba(255,255,255,0.08);
      }
      #read-depth-notes-panel .notes-page-name,
      #read-depth-notes-panel .notes-domain-name {
        font-size: 11px;
        font-weight: 700;
        color: rgba(255,255,255,0.92);
        word-break: break-word;
      }
      #read-depth-notes-panel .notes-preview {
        margin-top: 4px;
        font-size: 10px;
        color: rgba(255,255,255,0.78);
        white-space: pre-wrap;
        word-break: break-word;
      }
    `;

    document.documentElement.appendChild(style);
  }

  function parseStoredUrl(pageKey) {
    const normalized = pageKey.startsWith("page::") ? pageKey.slice(6) : pageKey;
    try {
      return new URL(normalized);
    } catch {
      return null;
    }
  }

  function formatPageLabel(pageKey) {
    const parsed = parseStoredUrl(pageKey);
    if (!parsed) {
      return pageKey;
    }

    const suffix = `${parsed.pathname}${parsed.search}${parsed.hash}`;
    return `${parsed.hostname}${suffix && suffix !== "/" ? suffix : "/"}`;
  }

  function formatTimestamp(isoString) {
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) {
      return "Unknown time";
    }

    return date.toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    });
  }

  function sortNotesByUpdated(left, right) {
    return new Date(right.updatedAt || right.createdAt || 0).getTime()
      - new Date(left.updatedAt || left.createdAt || 0).getTime();
  }

  function createNotesView({
    storageArea,
    storageKey,
    getCurrentPageKey,
    getCurrentUrl,
    getCurrentBaseDomain,
    getBaseDomain
  }) {
    let panelElement = null;
    let currentPageLabelElement = null;
    let textareaElement = null;
    let currentPageListElement = null;
    let domainListElement = null;
    let allDomainsListElement = null;
    let toggleAllDomainsButtonElement = null;
    let statusElement = null;
    let showingAllDomains = false;

    function normalizeStore(storeCandidate) {
      const normalized = {};
      if (!storeCandidate || typeof storeCandidate !== "object") {
        return normalized;
      }

      for (const [pageKey, entry] of Object.entries(storeCandidate)) {
        if (!entry || typeof entry !== "object") {
          continue;
        }

        const notes = Array.isArray(entry.notes)
          ? entry.notes.filter((note) => note && typeof note.text === "string")
          : [];

        normalized[pageKey] = {
          pageKey,
          url: typeof entry.url === "string" ? entry.url : (parseStoredUrl(pageKey)?.toString() || ""),
          domain: typeof entry.domain === "string"
            ? entry.domain
            : (parseStoredUrl(pageKey)?.hostname || ""),
          notes: notes.map((note, index) => ({
            id: typeof note.id === "string" ? note.id : `${pageKey}-note-${index}`,
            text: note.text,
            createdAt: typeof note.createdAt === "string" ? note.createdAt : new Date().toISOString(),
            updatedAt: typeof note.updatedAt === "string" ? note.updatedAt : (typeof note.createdAt === "string" ? note.createdAt : new Date().toISOString())
          }))
        };
      }

      return normalized;
    }

    async function loadStore() {
      const result = await storageArea.get([storageKey]);
      return normalizeStore(result[storageKey] || {});
    }

    async function saveStore(store) {
      await storageArea.set({ [storageKey]: store });
    }

    function createNoteItem(note, onDelete) {
      const item = document.createElement("div");
      item.className = "notes-item";

      const header = document.createElement("div");
      header.className = "notes-item-header";

      const time = document.createElement("div");
      time.className = "notes-item-time";
      time.textContent = formatTimestamp(note.updatedAt || note.createdAt);

      const deleteButton = document.createElement("button");
      deleteButton.className = "notes-delete-button";
      deleteButton.textContent = "Delete";
      deleteButton.addEventListener("click", onDelete);

      const text = document.createElement("div");
      text.className = "notes-item-text";
      text.textContent = note.text;

      header.appendChild(time);
      header.appendChild(deleteButton);
      item.appendChild(header);
      item.appendChild(text);
      return item;
    }

    function buildDomainGroups(store) {
      const currentBaseDomain = getCurrentBaseDomain();
      const domainGroups = [];

      for (const entry of Object.values(store)) {
        const entryDomain = entry.domain || parseStoredUrl(entry.pageKey)?.hostname || "";
        if (!entryDomain || getBaseDomain(entryDomain) !== currentBaseDomain || entry.notes.length === 0) {
          continue;
        }

        domainGroups.push({
          pageKey: entry.pageKey,
          pageLabel: formatPageLabel(entry.pageKey),
          noteCount: entry.notes.length,
          latestNote: [...entry.notes].sort(sortNotesByUpdated)[0]
        });
      }

      domainGroups.sort((left, right) => sortNotesByUpdated(left.latestNote, right.latestNote));
      return domainGroups;
    }

    function buildAllDomainGroups(store) {
      const grouped = new Map();

      for (const entry of Object.values(store)) {
        if (entry.notes.length === 0) {
          continue;
        }

        const domain = entry.domain || parseStoredUrl(entry.pageKey)?.hostname || "Unknown";
        if (!grouped.has(domain)) {
          grouped.set(domain, []);
        }

        grouped.get(domain).push({
          pageKey: entry.pageKey,
          pageLabel: formatPageLabel(entry.pageKey),
          noteCount: entry.notes.length,
          latestNote: [...entry.notes].sort(sortNotesByUpdated)[0]
        });
      }

      return [...grouped.entries()]
        .map(([domain, pages]) => ({
          domain,
          pages: pages.sort((left, right) => sortNotesByUpdated(left.latestNote, right.latestNote)),
          noteCount: pages.reduce((sum, page) => sum + page.noteCount, 0)
        }))
        .sort((left, right) => right.noteCount - left.noteCount || left.domain.localeCompare(right.domain));
    }

    async function deleteNote(pageKey, noteId) {
      try {
        const store = await loadStore();
        if (!store[pageKey]) {
          return;
        }

        store[pageKey].notes = store[pageKey].notes.filter((note) => note.id !== noteId);
        if (store[pageKey].notes.length === 0) {
          delete store[pageKey];
        }

        await saveStore(store);
        await refresh();
      } catch (error) {
        console.debug("Read Depth Tracker notes delete failed:", error);
      }
    }

    async function addCurrentPageNote() {
      if (!textareaElement) {
        return;
      }

      const text = textareaElement.value.trim();
      if (!text) {
        if (statusElement) {
          statusElement.textContent = "Write a note first.";
        }
        return;
      }

      const pageKey = getCurrentPageKey();
      const pageUrl = getCurrentUrl();
      const parsed = parseStoredUrl(pageKey) || parseStoredUrl(pageUrl);
      const nowIso = new Date().toISOString();

      try {
        const store = await loadStore();
        if (!store[pageKey]) {
          store[pageKey] = {
            pageKey,
            url: pageUrl,
            domain: parsed ? parsed.hostname : "",
            notes: []
          };
        }

        store[pageKey].url = pageUrl;
        if (!store[pageKey].domain && parsed) {
          store[pageKey].domain = parsed.hostname;
        }

        store[pageKey].notes.push({
          id: `${pageKey}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          text,
          createdAt: nowIso,
          updatedAt: nowIso
        });

        await saveStore(store);
        textareaElement.value = "";
        if (statusElement) {
          statusElement.textContent = "Note saved.";
        }
        await refresh();
      } catch (error) {
        console.debug("Read Depth Tracker notes save failed:", error);
        if (statusElement) {
          statusElement.textContent = "Could not save note.";
        }
      }
    }

    async function refresh() {
      if (
        !currentPageLabelElement
        || !currentPageListElement
        || !domainListElement
        || !allDomainsListElement
        || !toggleAllDomainsButtonElement
      ) {
        return;
      }

      try {
        const store = await loadStore();
        const currentPageKey = getCurrentPageKey();
        const currentPageNotes = store[currentPageKey]?.notes
          ? [...store[currentPageKey].notes].sort(sortNotesByUpdated)
          : [];

        currentPageLabelElement.textContent = formatPageLabel(currentPageKey);
        currentPageListElement.replaceChildren();
        if (currentPageNotes.length === 0) {
          const empty = document.createElement("div");
          empty.className = "notes-empty";
          empty.textContent = "No notes yet for this page.";
          currentPageListElement.appendChild(empty);
        } else {
          for (const note of currentPageNotes) {
            currentPageListElement.appendChild(createNoteItem(note, () => {
              void deleteNote(currentPageKey, note.id);
            }));
          }
        }

        domainListElement.replaceChildren();
        const domainGroups = buildDomainGroups(store);
        if (domainGroups.length === 0) {
          const empty = document.createElement("div");
          empty.className = "notes-empty";
          empty.textContent = "No notes stored for this domain yet.";
          domainListElement.appendChild(empty);
        } else {
          for (const group of domainGroups) {
            const wrapper = document.createElement("div");
            wrapper.className = "notes-domain-group";

            const header = document.createElement("div");
            header.className = "notes-domain-header";

            const name = document.createElement("div");
            name.className = "notes-page-name";
            name.textContent = group.pageLabel;

            const meta = document.createElement("div");
            meta.className = "notes-page-meta";
            meta.textContent = `${group.noteCount} note${group.noteCount === 1 ? "" : "s"}`;

            const preview = document.createElement("div");
            preview.className = "notes-preview";
            preview.textContent = group.latestNote.text;

            header.appendChild(name);
            header.appendChild(meta);
            wrapper.appendChild(header);
            wrapper.appendChild(preview);
            domainListElement.appendChild(wrapper);
          }
        }

        const allDomainGroups = buildAllDomainGroups(store);
        toggleAllDomainsButtonElement.textContent = showingAllDomains
          ? "Hide all domains"
          : `Explore all domains (${allDomainGroups.length})`;

        allDomainsListElement.replaceChildren();
        allDomainsListElement.style.display = showingAllDomains ? "grid" : "none";
        if (showingAllDomains) {
          if (allDomainGroups.length === 0) {
            const empty = document.createElement("div");
            empty.className = "notes-empty";
            empty.textContent = "No notes across any domain yet.";
            allDomainsListElement.appendChild(empty);
          } else {
            for (const domainGroup of allDomainGroups) {
              const wrapper = document.createElement("div");
              wrapper.className = "notes-all-domains-group";

              const header = document.createElement("div");
              header.className = "notes-all-domains-header";

              const name = document.createElement("div");
              name.className = "notes-domain-name";
              name.textContent = domainGroup.domain;

              const meta = document.createElement("div");
              meta.className = "notes-all-domains-meta";
              meta.textContent = `${domainGroup.noteCount} note${domainGroup.noteCount === 1 ? "" : "s"}`;

              header.appendChild(name);
              header.appendChild(meta);
              wrapper.appendChild(header);

              for (const page of domainGroup.pages.slice(0, 5)) {
                const pageBlock = document.createElement("div");
                pageBlock.className = "notes-page-block";

                const pageName = document.createElement("div");
                pageName.className = "notes-page-name";
                pageName.textContent = page.pageLabel;

                const pageMeta = document.createElement("div");
                pageMeta.className = "notes-page-meta";
                pageMeta.textContent = `${page.noteCount} note${page.noteCount === 1 ? "" : "s"}`;

                const preview = document.createElement("div");
                preview.className = "notes-preview";
                preview.textContent = page.latestNote.text;

                pageBlock.appendChild(pageName);
                pageBlock.appendChild(pageMeta);
                pageBlock.appendChild(preview);
                wrapper.appendChild(pageBlock);
              }

              if (domainGroup.pages.length > 5) {
                const more = document.createElement("div");
                more.className = "notes-page-meta";
                more.style.marginTop = "6px";
                more.textContent = `+${domainGroup.pages.length - 5} more page${domainGroup.pages.length - 5 === 1 ? "" : "s"}`;
                wrapper.appendChild(more);
              }

              allDomainsListElement.appendChild(wrapper);
            }
          }
        }
      } catch (error) {
        console.debug("Read Depth Tracker notes refresh failed:", error);
      }
    }

    function attach(parentElement) {
      ensureNotesViewStyles();

      if (panelElement) {
        return;
      }

      const panel = document.createElement("div");
      panel.id = "read-depth-notes-panel";

      const title = document.createElement("div");
      title.className = "notes-title";
      title.textContent = "Notes";

      const currentSection = document.createElement("div");
      currentSection.className = "notes-section";
      const currentTitle = document.createElement("div");
      currentTitle.className = "notes-section-title";
      currentTitle.textContent = "Current Page";
      const currentPageLabel = document.createElement("div");
      currentPageLabel.className = "notes-page-label";
      const compose = document.createElement("div");
      compose.className = "notes-compose";
      const textarea = document.createElement("textarea");
      textarea.className = "notes-textarea";
      textarea.placeholder = "Write a note about this page...";
      const actions = document.createElement("div");
      actions.className = "notes-actions";
      const addButton = document.createElement("button");
      addButton.className = "notes-button";
      addButton.textContent = "Save note";
      addButton.addEventListener("click", () => {
        void addCurrentPageNote();
      });
      const status = document.createElement("div");
      status.className = "notes-page-meta";
      status.style.alignSelf = "center";
      const currentPageList = document.createElement("div");
      currentPageList.className = "notes-list";

      actions.appendChild(addButton);
      actions.appendChild(status);
      compose.appendChild(textarea);
      compose.appendChild(actions);
      currentSection.appendChild(currentTitle);
      currentSection.appendChild(currentPageLabel);
      currentSection.appendChild(compose);
      currentSection.appendChild(currentPageList);

      const domainSection = document.createElement("div");
      domainSection.className = "notes-section";
      const domainTitle = document.createElement("div");
      domainTitle.className = "notes-section-title";
      domainTitle.textContent = "This Domain";
      const domainLabel = document.createElement("div");
      domainLabel.className = "notes-domain-label";
      domainLabel.textContent = getCurrentBaseDomain();
      const domainList = document.createElement("div");
      domainList.className = "notes-domain-list";
      domainSection.appendChild(domainTitle);
      domainSection.appendChild(domainLabel);
      domainSection.appendChild(domainList);

      const allDomainsSection = document.createElement("div");
      allDomainsSection.className = "notes-section";
      const allDomainsTitle = document.createElement("div");
      allDomainsTitle.className = "notes-section-title";
      allDomainsTitle.textContent = "All Domains";
      const toggleAllDomainsButton = document.createElement("button");
      toggleAllDomainsButton.className = "notes-toggle-button";
      toggleAllDomainsButton.addEventListener("click", () => {
        showingAllDomains = !showingAllDomains;
        void refresh();
      });
      const allDomainsList = document.createElement("div");
      allDomainsList.className = "notes-all-domains-list";
      allDomainsSection.appendChild(allDomainsTitle);
      allDomainsSection.appendChild(toggleAllDomainsButton);
      allDomainsSection.appendChild(allDomainsList);

      panel.appendChild(title);
      panel.appendChild(currentSection);
      panel.appendChild(domainSection);
      panel.appendChild(allDomainsSection);
      parentElement.appendChild(panel);

      panelElement = panel;
      currentPageLabelElement = currentPageLabel;
      textareaElement = textarea;
      currentPageListElement = currentPageList;
      domainListElement = domainList;
      allDomainsListElement = allDomainsList;
      toggleAllDomainsButtonElement = toggleAllDomainsButton;
      statusElement = status;
      void refresh();
    }

    function detach() {
      if (panelElement) {
        panelElement.remove();
      }

      panelElement = null;
      currentPageLabelElement = null;
      textareaElement = null;
      currentPageListElement = null;
      domainListElement = null;
      allDomainsListElement = null;
      toggleAllDomainsButtonElement = null;
      statusElement = null;
    }

    return {
      attach,
      detach,
      refresh
    };
  }

  window.ReadDepthNotesView = {
    createNotesView
  };
})();