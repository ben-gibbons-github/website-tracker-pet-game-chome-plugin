(() => {
  function ensureDomainExplorerStyles() {
    if (document.getElementById("read-depth-domain-explorer-style")) {
      return;
    }

    const style = document.createElement("style");
    style.id = "read-depth-domain-explorer-style";
    style.textContent = `
      #read-depth-domain-explorer-panel {
        position: relative;
        z-index: 2;
        border: 1px solid rgba(255,255,255,0.18);
        border-radius: 10px;
        padding: 8px;
        background: rgba(0,0,0,0.18);
        backdrop-filter: blur(2px);
      }
      #read-depth-domain-explorer-panel .explorer-title {
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: rgba(255,255,255,0.72);
        margin-bottom: 6px;
      }
      #read-depth-domain-explorer-panel .explorer-empty {
        font-size: 11px;
        color: rgba(255,255,255,0.72);
      }
      #read-depth-domain-explorer-panel .explorer-tree,
      #read-depth-domain-explorer-panel .explorer-tree ul {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      #read-depth-domain-explorer-panel .explorer-tree ul {
        margin-top: 4px;
      }
      #read-depth-domain-explorer-panel .explorer-node {
        margin-top: 6px;
      }
      #read-depth-domain-explorer-panel .explorer-row {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        gap: 8px;
        align-items: center;
      }
      #read-depth-domain-explorer-panel .explorer-name {
        font-size: 11px;
        font-weight: 700;
        color: rgba(255,255,255,0.94);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      #read-depth-domain-explorer-panel .explorer-meta {
        font-size: 10px;
        color: rgba(255,255,255,0.68);
        white-space: nowrap;
      }
      #read-depth-domain-explorer-panel .explorer-bar {
        width: 100%;
        height: 6px;
        border-radius: 999px;
        background: rgba(255,255,255,0.1);
        overflow: hidden;
        margin-top: 4px;
      }
      #read-depth-domain-explorer-panel .explorer-section-title {
        margin-top: 10px;
        padding-top: 8px;
        border-top: 1px solid rgba(255,255,255,0.14);
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: rgba(255,255,255,0.78);
      }
      #read-depth-domain-explorer-panel .explorer-link-list {
        margin-top: 6px;
        display: grid;
        gap: 5px;
      }
      #read-depth-domain-explorer-panel .explorer-link-item {
        border: 1px solid rgba(255,255,255,0.2);
        border-radius: 8px;
        background: rgba(0,0,0,0.38);
        padding: 7px 8px;
        backdrop-filter: blur(4px);
      }
      #read-depth-domain-explorer-panel .explorer-link-anchor {
        display: block;
        text-decoration: none;
        overflow: hidden;
      }
      #read-depth-domain-explorer-panel .explorer-link-anchor:hover .explorer-link-url {
        text-decoration: underline;
        color: #ffffff;
      }
      #read-depth-domain-explorer-panel .explorer-link-url {
        display: block;
        font-size: 11px;
        font-weight: 700;
        color: rgba(255,255,255,0.97);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        line-height: 1.3;
      }
      #read-depth-domain-explorer-panel .explorer-link-path {
        display: block;
        font-size: 9px;
        font-weight: 400;
        color: rgba(255,255,255,0.6);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        margin-top: 1px;
      }
      #read-depth-domain-explorer-panel .explorer-link-meta {
        margin-top: 4px;
        font-size: 9px;
        color: rgba(255,255,255,0.56);
      }
      #read-depth-domain-explorer-panel .explorer-bar-fill {
        height: 100%;
        border-radius: 999px;
        background: linear-gradient(90deg, rgba(125,211,252,0.92), rgba(74,222,128,0.92));
      }
    `;

    document.documentElement.appendChild(style);
  }

  function createNode(label, pathKey) {
    return {
      label,
      pathKey,
      pageCount: 0,
      totalPercent: 0,
      maxPercent: 0,
      children: new Map()
    };
  }

  function decodeSegment(segment) {
    try {
      return decodeURIComponent(segment);
    } catch {
      return segment;
    }
  }

  function extractSegments(parsedUrl) {
    const pathSegments = parsedUrl.pathname
      .split("/")
      .filter(Boolean)
      .map(decodeSegment);

    const hash = parsedUrl.hash || "";
    const isHashRoute = hash.startsWith("#/") || hash.startsWith("#!/");
    const hashSegments = isHashRoute
      ? hash.replace(/^#!?\//, "").split("/").filter(Boolean).map(decodeSegment)
      : [];

    const segments = [...pathSegments, ...hashSegments];
    return segments.length > 0 ? segments : ["Home"];
  }

  function formatPageLabel(pageKey) {
    const rawUrl = pageKey.startsWith("page::") ? pageKey.slice(6) : pageKey;

    try {
      const parsed = new URL(rawUrl);
      const suffix = `${parsed.pathname}${parsed.search}${parsed.hash}`;
      return `${parsed.hostname}${suffix && suffix !== "/" ? suffix : "/"}`;
    } catch {
      return pageKey;
    }
  }

  function getUnvisitedTopLinks({
    discoveredLinks,
    readingHistory,
    currentBaseDomain,
    getBaseDomain,
    completionThresholdPercent
  }) {
    const candidates = [];

    for (const [pageKey, entry] of Object.entries(discoveredLinks || {})) {
      if (!entry || typeof entry !== "object") {
        continue;
      }

      const count = typeof entry.count === "number" ? entry.count : 0;
      if (count <= 0) {
        continue;
      }

      const visitedPercent = typeof readingHistory[pageKey] === "number" ? readingHistory[pageKey] : 0;
      if (visitedPercent >= completionThresholdPercent) {
        continue;
      }

      const rawUrl = pageKey.startsWith("page::") ? pageKey.slice(6) : pageKey;
      let parsed;
      try {
        parsed = new URL(rawUrl);
      } catch {
        continue;
      }

      if (getBaseDomain(parsed.hostname) !== currentBaseDomain) {
        continue;
      }

      candidates.push({
        pageKey,
        count,
        url: entry.url || rawUrl,
        domain: entry.domain || parsed.hostname,
        lastSeenAt: entry.lastSeenAt || ""
      });
    }

    candidates.sort((left, right) => {
      if (right.count !== left.count) {
        return right.count - left.count;
      }

      const rightTime = new Date(right.lastSeenAt || 0).getTime();
      const leftTime = new Date(left.lastSeenAt || 0).getTime();
      return rightTime - leftTime;
    });

    return candidates.slice(0, 8);
  }

  function createDomainExplorer({
    storageArea,
    storageKey,
    discoveredLinksStorageKey,
    completionThresholdPercent = 99.5,
    currentBaseDomain,
    getBaseDomain
  }) {
    let panelElement = null;
    let treeElement = null;

    function buildTree(readingHistory) {
      const root = createNode(currentBaseDomain, currentBaseDomain);

      for (const [key, percent] of Object.entries(readingHistory)) {
        if (typeof percent !== "number") {
          continue;
        }

        const rawUrl = key.startsWith("page::") ? key.slice(6) : key;
        let parsedUrl;
        try {
          parsedUrl = new URL(rawUrl);
        } catch {
          continue;
        }

        if (getBaseDomain(parsedUrl.hostname) !== currentBaseDomain) {
          continue;
        }

        const segments = extractSegments(parsedUrl);
        let node = root;
        node.pageCount += 1;
        node.totalPercent += percent;
        node.maxPercent = Math.max(node.maxPercent, percent);

        let pathKey = "";
        for (const segment of segments) {
          pathKey = pathKey ? `${pathKey}/${segment}` : segment;
          if (!node.children.has(segment)) {
            node.children.set(segment, createNode(segment, pathKey));
          }

          node = node.children.get(segment);
          node.pageCount += 1;
          node.totalPercent += percent;
          node.maxPercent = Math.max(node.maxPercent, percent);
        }
      }

      return root;
    }

    function renderNode(node, depth = 0) {
      const item = document.createElement("li");
      item.className = "explorer-node";
      item.style.marginLeft = depth === 0 ? "0" : `${depth * 12}px`;

      const row = document.createElement("div");
      row.className = "explorer-row";

      const name = document.createElement("div");
      name.className = "explorer-name";
      name.textContent = node.label;

      const meta = document.createElement("div");
      meta.className = "explorer-meta";
      const averagePercent = node.pageCount > 0 ? Math.round(node.totalPercent / node.pageCount) : 0;
      meta.textContent = `${averagePercent}% · ${node.pageCount} page${node.pageCount === 1 ? "" : "s"}`;

      const bar = document.createElement("div");
      bar.className = "explorer-bar";
      const barFill = document.createElement("div");
      barFill.className = "explorer-bar-fill";
      barFill.style.width = `${Math.max(4, averagePercent)}%`;
      bar.appendChild(barFill);

      item.appendChild(row);
      row.appendChild(name);
      row.appendChild(meta);
      item.appendChild(bar);

      if (node.children.size > 0) {
        const children = document.createElement("ul");
        const sortedChildren = [...node.children.values()].sort((left, right) => {
          if (right.maxPercent !== left.maxPercent) {
            return right.maxPercent - left.maxPercent;
          }
          return left.label.localeCompare(right.label);
        });

        for (const childNode of sortedChildren) {
          children.appendChild(renderNode(childNode, depth + 1));
        }

        item.appendChild(children);
      }

      return item;
    }

    async function refresh() {
      if (!treeElement) {
        return;
      }

      try {
        const result = await storageArea.get([storageKey, discoveredLinksStorageKey]);
        const readingHistory = result[storageKey] || {};
        const discoveredLinks = discoveredLinksStorageKey ? (result[discoveredLinksStorageKey] || {}) : {};
        const root = buildTree(readingHistory);
        const topUnvisitedLinks = getUnvisitedTopLinks({
          discoveredLinks,
          readingHistory,
          currentBaseDomain,
          getBaseDomain,
          completionThresholdPercent
        });

        treeElement.replaceChildren();

        if (root.pageCount === 0) {
          const empty = document.createElement("div");
          empty.className = "explorer-empty";
          empty.textContent = "Explore more pages on this domain to grow the map.";
          treeElement.appendChild(empty);
          return;
        } else {
          const list = document.createElement("ul");
          list.className = "explorer-tree";
          list.appendChild(renderNode(root));
          treeElement.appendChild(list);
        }

        const sectionTitle = document.createElement("div");
        sectionTitle.className = "explorer-section-title";
        sectionTitle.textContent = "Top Unvisited Links";
        treeElement.appendChild(sectionTitle);

        if (topUnvisitedLinks.length === 0) {
          const empty = document.createElement("div");
          empty.className = "explorer-empty";
          empty.textContent = "No unvisited link opportunities detected yet.";
          treeElement.appendChild(empty);
          return;
        }

        const linkList = document.createElement("div");
        linkList.className = "explorer-link-list";

        for (const link of topUnvisitedLinks) {
          const item = document.createElement("div");
          item.className = "explorer-link-item";

          const anchor = document.createElement("a");
          anchor.className = "explorer-link-anchor";
          anchor.href = link.url || (link.pageKey.startsWith("page::") ? link.pageKey.slice(6) : "#");
          anchor.title = "Open link";

          let labelDomain = "";
          let labelPath = "";
          try {
            const parsedLinkUrl = new URL(anchor.href);
            labelDomain = parsedLinkUrl.hostname;
            const rawPath = parsedLinkUrl.pathname + parsedLinkUrl.search + parsedLinkUrl.hash;
            labelPath = rawPath.length > 1 ? rawPath : "";
          } catch {
            labelDomain = formatPageLabel(link.pageKey);
          }

          const url = document.createElement("span");
          url.className = "explorer-link-url";
          url.textContent = labelDomain;

          const pathSpan = document.createElement("span");
          pathSpan.className = "explorer-link-path";
          pathSpan.textContent = labelPath;

          const meta = document.createElement("div");
          meta.className = "explorer-link-meta";
          meta.textContent = `Seen ${link.count} time${link.count === 1 ? "" : "s"}`;

          anchor.appendChild(url);
          if (labelPath) {
            anchor.appendChild(pathSpan);
          }
          anchor.appendChild(meta);
          item.appendChild(anchor);
          linkList.appendChild(item);
        }

        treeElement.appendChild(linkList);
      } catch (error) {
        console.debug("Read Depth Tracker domain explorer refresh failed:", error);
      }
    }

    function attach(parentElement) {
      ensureDomainExplorerStyles();

      if (panelElement) {
        return;
      }

      const panel = document.createElement("div");
      panel.id = "read-depth-domain-explorer-panel";

      const title = document.createElement("div");
      title.className = "explorer-title";
      title.textContent = "Domain Exploration";

      const tree = document.createElement("div");

      panel.appendChild(title);
      panel.appendChild(tree);
      parentElement.appendChild(panel);

      panelElement = panel;
      treeElement = tree;
      void refresh();
    }

    function detach() {
      if (panelElement) {
        panelElement.remove();
      }
      panelElement = null;
      treeElement = null;
    }

    return {
      attach,
      detach,
      refresh
    };
  }

  window.ReadDepthDomainExplorer = {
    createDomainExplorer
  };
})();
