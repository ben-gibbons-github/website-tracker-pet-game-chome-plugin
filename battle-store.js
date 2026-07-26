(() => {
  const BATTLE_ENTRY_TREATS = 3;

  const STORE_ITEMS = [
    {
      id: "potion",
      name: "Potion",
      cost: 30,
      description: "+18 HP in battle",
      effect: "heal"
    },
    {
      id: "bomb",
      name: "Spark Bomb",
      cost: 50,
      description: "Deal 20 damage instantly",
      effect: "damage"
    },
    {
      id: "guard_charm",
      name: "Guard Charm",
      cost: 40,
      description: "Block next enemy hit",
      effect: "shield"
    }
  ];

  const ENEMY_NAMES = ["Fanglet", "Mossbyte", "Zapcoon", "Nibblar", "Shadepup"];
  const ENEMY_MOVES = [
    { id: "claw", name: "Claw Swipe", damage: 12 },
    { id: "ram", name: "Pixel Ram", damage: 16 },
    { id: "focus", name: "Focus Drain", damage: 10 }
  ];

  function ensureBattleStoreStyles() {
    if (document.getElementById("read-depth-battle-store-style")) {
      return;
    }

    const style = document.createElement("style");
    style.id = "read-depth-battle-store-style";
    style.textContent = `
      #read-depth-battle-panel,
      #read-depth-store-panel {
        position: relative;
        z-index: 2;
        border: 1px solid rgba(255,255,255,0.18);
        border-radius: 10px;
        padding: 8px;
        background: rgba(0,0,0,0.2);
        backdrop-filter: blur(2px);
      }
      #read-depth-battle-panel .battle-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      #read-depth-battle-panel .battle-meta {
        font-size: 11px;
        color: rgba(255,255,255,0.82);
      }
      #read-depth-battle-panel .battle-btn,
      #read-depth-store-panel .store-btn,
      #read-depth-battle-overlay .battle-btn {
        border-radius: 8px;
        border: 1px solid rgba(255,255,255,0.28);
        background: rgba(255,255,255,0.16);
        color: #fff;
        font-size: 11px;
        font-weight: 700;
        padding: 6px 8px;
        cursor: pointer;
      }
      #read-depth-store-panel .store-list {
        display: grid;
        gap: 6px;
      }
      #read-depth-store-panel .store-item {
        border: 1px solid rgba(255,255,255,0.14);
        border-radius: 8px;
        padding: 6px;
        background: rgba(255,255,255,0.06);
      }
      #read-depth-store-panel .store-name {
        font-size: 11px;
        font-weight: 800;
        color: rgba(255,255,255,0.95);
      }
      #read-depth-store-panel .store-desc {
        font-size: 10px;
        color: rgba(255,255,255,0.72);
      }
      #read-depth-store-panel .store-row {
        margin-top: 4px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      #read-depth-battle-overlay {
        position: fixed;
        inset: 0;
        z-index: 2147483648;
        background-color: #06080f;
        background-image:
          radial-gradient(circle at 15% 20%, rgba(56, 189, 248, 0.32) 0%, rgba(56, 189, 248, 0) 42%),
          radial-gradient(circle at 82% 18%, rgba(244, 114, 182, 0.2) 0%, rgba(244, 114, 182, 0) 34%),
          linear-gradient(160deg, rgba(3, 7, 18, 0.94) 0%, rgba(8, 12, 24, 0.96) 46%, rgba(2, 6, 23, 0.98) 100%);
        backdrop-filter: blur(6px) saturate(120%);
        color: #fff;
        font-family: -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif;
        overflow: auto;
      }
      #read-depth-battle-overlay .battle-shell {
        display: flex;
        flex-direction: column;
        min-height: 100%;
        max-width: 1100px;
        margin: 0 auto;
        padding: 20px 16px 28px;
        gap: 14px;
        box-sizing: border-box;
      }
      #read-depth-battle-overlay .battle-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      #read-depth-battle-overlay .battle-arena {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 14px;
        align-items: center;
      }
      #read-depth-battle-overlay .fighter {
        border: 1px solid rgba(255,255,255,0.2);
        border-radius: 12px;
        padding: 12px;
        background: rgba(255,255,255,0.07);
      }
      #read-depth-battle-overlay .fighter pre {
        margin: 0;
        font-size: 10px;
        line-height: 1;
        white-space: pre;
      }
      #read-depth-battle-overlay .enemy-next {
        margin-bottom: 6px;
        font-size: 11px;
        color: rgba(253,224,71,0.95);
        font-weight: 800;
      }
      #read-depth-battle-overlay .hp-bar {
        width: 100%;
        height: 10px;
        border-radius: 999px;
        overflow: hidden;
        background: rgba(255,255,255,0.16);
        margin-top: 6px;
      }
      #read-depth-battle-overlay .hp-fill {
        height: 100%;
        background: linear-gradient(90deg, rgba(248,113,113,0.92), rgba(74,222,128,0.92));
      }
      #read-depth-battle-overlay .battle-controls {
        display: grid;
        gap: 8px;
        border: 1px solid rgba(255,255,255,0.22);
        border-radius: 12px;
        padding: 10px;
        background: rgba(255,255,255,0.08);
        backdrop-filter: blur(4px);
        width: min(760px, 100%);
        margin: 0 auto;
      }
      #read-depth-battle-overlay .counter {
        font-size: 26px;
        font-weight: 900;
        letter-spacing: 0.05em;
      }
      #read-depth-battle-overlay .inventory {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      #read-depth-battle-overlay .battle-log {
        min-height: 22px;
        font-size: 12px;
        color: rgba(255,255,255,0.85);
      }
      #read-depth-battle-overlay .post-battle-backdrop {
        position: absolute;
        inset: 0;
        z-index: 20;
        display: grid;
        place-items: center;
        padding: 16px;
        background: rgba(2, 6, 23, 0.55);
      }
      #read-depth-battle-overlay .post-battle-card {
        width: min(520px, 100%);
        border: 1px solid rgba(255,255,255,0.26);
        border-radius: 14px;
        background: rgba(15, 23, 42, 0.92);
        box-shadow: 0 18px 40px rgba(0,0,0,0.45);
        padding: 14px;
      }
      #read-depth-battle-overlay .post-battle-title {
        font-size: 18px;
        font-weight: 900;
      }
      #read-depth-battle-overlay .post-battle-desc {
        margin-top: 6px;
        font-size: 13px;
        color: rgba(255,255,255,0.88);
      }
      #read-depth-battle-overlay .post-battle-stats {
        margin-top: 10px;
        font-size: 12px;
        color: rgba(255,255,255,0.82);
      }
      #read-depth-battle-overlay .post-battle-actions {
        margin-top: 12px;
        display: flex;
        gap: 8px;
      }
      @media (max-width: 900px) {
        #read-depth-battle-overlay .battle-arena {
          grid-template-columns: 1fr;
        }
        #read-depth-battle-overlay .battle-controls {
          width: 100%;
        }
      }
    `;

    document.documentElement.appendChild(style);
  }

  function randomChoice(items) {
    return items[Math.floor(Math.random() * items.length)];
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function createBattleStore({ petGame }) {
    let battlePanelElement = null;
    let battleMetaElement = null;
    let battleMessageElement = null;

    let storePanelElement = null;
    let storeHeaderElement = null;
    let storeListElement = null;

    let battleOverlayElement = null;
    let counterValueElement = null;
    let logElement = null;
    let playerHpFillElement = null;
    let enemyHpFillElement = null;
    let enemyNextElement = null;
    let startStopButtonElement = null;
    let inventoryButtonsElement = null;
    let postBattleResultElement = null;

    let battleState = null;
    let counterTimerId = null;

    function renderPanels() {
      const state = petGame.getState();

      if (battleMetaElement) {
        battleMetaElement.textContent = `Lvl ${state.level} | Treats ${state.treats} | Gold ${state.gold}`;
      }

      if (storeHeaderElement) {
        storeHeaderElement.textContent = `Gold: ${state.gold}`;
      }

      if (storeListElement) {
        storeListElement.replaceChildren();

        for (const item of STORE_ITEMS) {
          const wrapper = document.createElement("div");
          wrapper.className = "store-item";

          const name = document.createElement("div");
          name.className = "store-name";
          name.textContent = `${item.name} (${item.cost}g)`;

          const desc = document.createElement("div");
          desc.className = "store-desc";
          const owned = state.inventory[item.id] || 0;
          desc.textContent = `${item.description} | Owned: ${owned}`;

          const row = document.createElement("div");
          row.className = "store-row";

          const buyButton = document.createElement("button");
          buyButton.className = "store-btn";
          buyButton.textContent = "Buy";
          buyButton.disabled = state.gold < item.cost;
          buyButton.addEventListener("click", async () => {
            const purchased = await petGame.purchaseItem(item.id, 1, item.cost);
            if (!purchased) {
              return;
            }
            renderPanels();
          });

          row.appendChild(document.createElement("span"));
          row.appendChild(buyButton);

          wrapper.appendChild(name);
          wrapper.appendChild(desc);
          wrapper.appendChild(row);
          storeListElement.appendChild(wrapper);
        }
      }
    }

    function evaluateCounterRoll(roll) {
      if (roll === 0 || roll === 100 || roll === 99) {
        return { type: "super", damage: 26, keepTurn: true, text: "Super attack! Extra action." };
      }

      if (roll === 7 || roll === 13 || roll === 42 || roll === 77) {
        return { type: "shield", damage: 0, keepTurn: true, grantShield: true, text: "Perfect guard! Shield up and act again." };
      }

      if (roll <= 20) {
        return { type: "miss", damage: 0, keepTurn: false, text: "Missed attack." };
      }

      if (roll <= 40) {
        return { type: "light", damage: 8, keepTurn: false, text: "Quick hit." };
      }

      if (roll <= 60) {
        return { type: "medium", damage: 12, keepTurn: roll >= 56, text: roll >= 56 ? "Combo window! Take another action." : "Solid strike." };
      }

      if (roll <= 85) {
        return { type: "heavy", damage: 18, keepTurn: false, text: "Heavy strike." };
      }

      return { type: "combo", damage: 10, keepTurn: true, text: "Combo hit! Keep attacking." };
    }

    function stopCounter() {
      if (counterTimerId) {
        window.clearInterval(counterTimerId);
        counterTimerId = null;
      }
    }

    function setBattleLog(text) {
      if (logElement) {
        logElement.textContent = text;
      }
    }

    function clearPostBattleResults() {
      if (postBattleResultElement) {
        postBattleResultElement.remove();
        postBattleResultElement = null;
      }
    }

    function showPostBattleResults({ won }) {
      if (!battleOverlayElement) {
        return;
      }

      clearPostBattleResults();

      const petState = petGame.getState();
      const backdrop = document.createElement("div");
      backdrop.className = "post-battle-backdrop";

      const card = document.createElement("div");
      card.className = "post-battle-card";

      const title = document.createElement("div");
      title.className = "post-battle-title";
      title.textContent = won ? "Victory!" : "Defeat";

      const desc = document.createElement("div");
      desc.className = "post-battle-desc";
      desc.textContent = won
        ? "Your critter won and gained a bonus level."
        : "No penalty this time. Gather treats and jump right back in.";

      const stats = document.createElement("div");
      stats.className = "post-battle-stats";
      stats.textContent = `Level ${petState.level} | Treats ${petState.treats} | Gold ${petState.gold}`;

      const actions = document.createElement("div");
      actions.className = "post-battle-actions";

      const replayButton = document.createElement("button");
      replayButton.className = "battle-btn";
      replayButton.textContent = `Battle Again (${BATTLE_ENTRY_TREATS} treats)`;
      replayButton.addEventListener("click", async () => {
        endBattle();
        await startBattle();
      });

      const closeButton = document.createElement("button");
      closeButton.className = "battle-btn";
      closeButton.textContent = "Close";
      closeButton.addEventListener("click", () => {
        endBattle();
      });

      actions.appendChild(replayButton);
      actions.appendChild(closeButton);

      card.appendChild(title);
      card.appendChild(desc);
      card.appendChild(stats);
      card.appendChild(actions);
      backdrop.appendChild(card);
      battleOverlayElement.appendChild(backdrop);

      postBattleResultElement = backdrop;
    }

    function updateBattleUi() {
      if (!battleState || !battleOverlayElement) {
        return;
      }

      if (counterValueElement) {
        counterValueElement.textContent = `${battleState.counterValue}`;
      }

      if (playerHpFillElement) {
        playerHpFillElement.style.width = `${battleState.playerHp}%`;
      }

      if (enemyHpFillElement) {
        enemyHpFillElement.style.width = `${battleState.enemyHp}%`;
      }

      if (enemyNextElement) {
        enemyNextElement.textContent = battleState.turn === "player"
          ? `Enemy plans: ${battleState.nextEnemyMove.name}`
          : "Enemy is moving...";
      }

      if (startStopButtonElement) {
        if (battleState.turn !== "player") {
          startStopButtonElement.disabled = true;
          startStopButtonElement.textContent = "Enemy Turn";
        } else {
          startStopButtonElement.disabled = false;
          startStopButtonElement.textContent = battleState.counterRunning ? "Stop Counter" : "Start Counter";
        }
      }

      if (inventoryButtonsElement) {
        const state = petGame.getState();
        inventoryButtonsElement.replaceChildren();

        for (const item of STORE_ITEMS) {
          const owned = state.inventory[item.id] || 0;
          const button = document.createElement("button");
          button.className = "battle-btn";
          button.textContent = `${item.name} (${owned})`;
          button.disabled = battleState.turn !== "player" || owned <= 0;
          button.addEventListener("click", async () => {
            if (battleState.turn !== "player") {
              return;
            }
            const used = await petGame.useItem(item.id);
            if (!used) {
              return;
            }

            if (item.effect === "heal") {
              battleState.playerHp = clamp(battleState.playerHp + 18, 0, 100);
              setBattleLog("Used Potion and restored HP.");
            } else if (item.effect === "damage") {
              battleState.enemyHp = clamp(battleState.enemyHp - 20, 0, 100);
              setBattleLog("Spark Bomb hit the enemy!");
            } else if (item.effect === "shield") {
              battleState.playerShield = true;
              setBattleLog("Guard Charm activated.");
            }

            renderPanels();
            updateBattleUi();
            await checkBattleEnd();
            if (battleState && battleState.turn === "player") {
              await runEnemyTurn();
            }
          });

          inventoryButtonsElement.appendChild(button);
        }
      }
    }

    async function checkBattleEnd() {
      if (!battleState) {
        return true;
      }

      if (battleState.enemyHp <= 0) {
        setBattleLog("Victory! Your critter leveled up.");
        await petGame.gainBattleLevel();
        renderPanels();
        stopCounter();
        if (battleState) {
          battleState.turn = "ended";
        }
        updateBattleUi();
        showPostBattleResults({ won: true });
        return true;
      }

      if (battleState.playerHp <= 0) {
        setBattleLog("Defeat... no penalty. Gather treats to battle again.");
        stopCounter();
        if (battleState) {
          battleState.turn = "ended";
        }
        updateBattleUi();
        showPostBattleResults({ won: false });
        return true;
      }

      return false;
    }

    async function runEnemyTurn() {
      if (!battleState) {
        return;
      }

      battleState.turn = "enemy";
      stopCounter();
      updateBattleUi();

      await new Promise((resolve) => {
        window.setTimeout(resolve, 650);
      });

      if (!battleState) {
        return;
      }

      const move = battleState.nextEnemyMove;
      battleState.nextEnemyMove = randomChoice(ENEMY_MOVES);

      let damage = move.damage;
      if (battleState.playerShield) {
        damage = 0;
        battleState.playerShield = false;
        setBattleLog(`Enemy used ${move.name}, but your shield blocked it.`);
      } else {
        battleState.playerHp = clamp(battleState.playerHp - damage, 0, 100);
        setBattleLog(`Enemy used ${move.name} for ${damage} damage.`);
      }

      updateBattleUi();

      const ended = await checkBattleEnd();
      if (ended || !battleState) {
        return;
      }

      battleState.turn = "player";
      updateBattleUi();
    }

    async function resolvePlayerRoll(roll) {
      if (!battleState) {
        return;
      }

      const result = evaluateCounterRoll(roll);
      if (result.damage > 0) {
        battleState.enemyHp = clamp(battleState.enemyHp - result.damage, 0, 100);
      }
      if (result.grantShield) {
        battleState.playerShield = true;
      }

      setBattleLog(`${result.text} (Roll: ${roll})`);
      updateBattleUi();

      const ended = await checkBattleEnd();
      if (ended || !battleState) {
        return;
      }

      if (!result.keepTurn) {
        await runEnemyTurn();
      }
    }

    function toggleCounter() {
      if (!battleState || battleState.turn !== "player") {
        return;
      }

      if (battleState.counterRunning) {
        battleState.counterRunning = false;
        stopCounter();
        void resolvePlayerRoll(battleState.counterValue);
        return;
      }

      battleState.counterRunning = true;
      counterTimerId = window.setInterval(() => {
        if (!battleState) {
          return;
        }

        battleState.counterValue = (battleState.counterValue + 1) % 101;
        if (counterValueElement) {
          counterValueElement.textContent = `${battleState.counterValue}`;
        }
      }, 30);

      updateBattleUi();
    }

    function buildBattleOverlay() {
      const overlay = document.createElement("div");
      overlay.id = "read-depth-battle-overlay";

      const shell = document.createElement("div");
      shell.className = "battle-shell";

      const top = document.createElement("div");
      top.className = "battle-top";
      const title = document.createElement("div");
      title.textContent = "Battle Arena";
      title.style.fontSize = "18px";
      title.style.fontWeight = "900";
      const closeButton = document.createElement("button");
      closeButton.className = "battle-btn";
      closeButton.textContent = "Quit";
      closeButton.addEventListener("click", () => endBattle());
      top.appendChild(title);
      top.appendChild(closeButton);

      const arena = document.createElement("div");
      arena.className = "battle-arena";

      const player = document.createElement("div");
      player.className = "fighter";
      const playerLabel = document.createElement("div");
      playerLabel.textContent = "Your Critter";
      playerLabel.style.fontWeight = "800";
      const playerSprite = document.createElement("pre");
      playerSprite.textContent = " /\\_/\\\n( o.o )\n > ^ <";
      const playerHpBar = document.createElement("div");
      playerHpBar.className = "hp-bar";
      const playerFill = document.createElement("div");
      playerFill.className = "hp-fill";
      playerHpBar.appendChild(playerFill);
      player.appendChild(playerLabel);
      player.appendChild(playerSprite);
      player.appendChild(playerHpBar);

      const enemy = document.createElement("div");
      enemy.className = "fighter";
      const enemyNext = document.createElement("div");
      enemyNext.className = "enemy-next";
      const enemyLabel = document.createElement("div");
      enemyLabel.style.fontWeight = "800";
      enemyLabel.textContent = battleState.enemyName;
      const enemySprite = document.createElement("pre");
      enemySprite.textContent = " /\\_/\\\n( >.< )\n /   \\\\";
      const enemyHpBar = document.createElement("div");
      enemyHpBar.className = "hp-bar";
      const enemyFill = document.createElement("div");
      enemyFill.className = "hp-fill";
      enemyHpBar.appendChild(enemyFill);
      enemy.appendChild(enemyNext);
      enemy.appendChild(enemyLabel);
      enemy.appendChild(enemySprite);
      enemy.appendChild(enemyHpBar);

      arena.appendChild(player);
      arena.appendChild(enemy);

      const controls = document.createElement("div");
      controls.className = "battle-controls";
      const counter = document.createElement("div");
      counter.className = "counter";
      counter.textContent = "0";
      const actionButton = document.createElement("button");
      actionButton.className = "battle-btn";
      actionButton.textContent = "Start Counter";
      actionButton.addEventListener("click", () => {
        toggleCounter();
      });

      const inventoryLabel = document.createElement("div");
      inventoryLabel.textContent = "Use item instead of attacking:";
      inventoryLabel.style.fontSize = "12px";
      inventoryLabel.style.color = "rgba(255,255,255,0.82)";

      const inventoryButtons = document.createElement("div");
      inventoryButtons.className = "inventory";

      const log = document.createElement("div");
      log.className = "battle-log";

      controls.appendChild(counter);
      controls.appendChild(actionButton);
      controls.appendChild(inventoryLabel);
      controls.appendChild(inventoryButtons);
      controls.appendChild(log);

      shell.appendChild(top);
      shell.appendChild(arena);
      shell.appendChild(controls);
      overlay.appendChild(shell);

      counterValueElement = counter;
      logElement = log;
      playerHpFillElement = playerFill;
      enemyHpFillElement = enemyFill;
      enemyNextElement = enemyNext;
      startStopButtonElement = actionButton;
      inventoryButtonsElement = inventoryButtons;

      return overlay;
    }

    async function startBattle() {
      if (battleState) {
        return;
      }

      clearPostBattleResults();

      const spent = await petGame.spendTreats(BATTLE_ENTRY_TREATS);
      if (!spent) {
        if (battleMessageElement) {
          battleMessageElement.textContent = "Need 3 treats to enter battle.";
        }
        renderPanels();
        return;
      }

      battleState = {
        playerHp: 100,
        enemyHp: 100,
        turn: "player",
        counterValue: 0,
        counterRunning: false,
        playerShield: false,
        enemyName: randomChoice(ENEMY_NAMES),
        nextEnemyMove: randomChoice(ENEMY_MOVES)
      };

      battleOverlayElement = buildBattleOverlay();
      document.documentElement.appendChild(battleOverlayElement);
      setBattleLog("Battle start! Time your roll.");
      updateBattleUi();
      renderPanels();
    }

    function endBattle() {
      stopCounter();
      clearPostBattleResults();
      battleState = null;
      if (battleOverlayElement) {
        battleOverlayElement.remove();
      }

      battleOverlayElement = null;
      counterValueElement = null;
      logElement = null;
      playerHpFillElement = null;
      enemyHpFillElement = null;
      enemyNextElement = null;
      startStopButtonElement = null;
      inventoryButtonsElement = null;

      renderPanels();
      if (battleMessageElement) {
        battleMessageElement.textContent = "Ready to battle again.";
      }
    }

    function attachBattlePanel(parentElement) {
      ensureBattleStoreStyles();
      if (battlePanelElement) {
        return;
      }

      const panel = document.createElement("div");
      panel.id = "read-depth-battle-panel";
      const row = document.createElement("div");
      row.className = "battle-row";
      const meta = document.createElement("div");
      meta.className = "battle-meta";
      const startButton = document.createElement("button");
      startButton.className = "battle-btn";
      startButton.textContent = `Battle (Cost ${BATTLE_ENTRY_TREATS} treats)`;
      startButton.addEventListener("click", () => {
        void startBattle();
      });

      const debugTreatsButton = document.createElement("button");
      debugTreatsButton.className = "battle-btn";
      debugTreatsButton.textContent = "+100 Treats (Temp)";
      debugTreatsButton.addEventListener("click", async () => {
        if (!petGame || typeof petGame.grantTreats !== "function") {
          if (battleMessageElement) {
            battleMessageElement.textContent = "Temp treats unavailable.";
          }
          return;
        }

        await petGame.grantTreats(100);
        if (battleMessageElement) {
          battleMessageElement.textContent = "Granted 100 treats for testing.";
        }
        renderPanels();
      });

      const message = document.createElement("div");
      message.className = "battle-meta";
      message.style.marginTop = "6px";
      message.textContent = "Win battles to gain bonus levels.";

      row.appendChild(meta);
      row.appendChild(startButton);
      row.appendChild(debugTreatsButton);
      panel.appendChild(row);
      panel.appendChild(message);
      parentElement.appendChild(panel);

      battlePanelElement = panel;
      battleMetaElement = meta;
      battleMessageElement = message;
      renderPanels();
    }

    function attachStorePanel(parentElement) {
      ensureBattleStoreStyles();
      if (storePanelElement) {
        return;
      }

      const panel = document.createElement("div");
      panel.id = "read-depth-store-panel";
      const header = document.createElement("div");
      header.className = "battle-meta";
      header.style.fontWeight = "800";
      header.style.marginBottom = "6px";

      const list = document.createElement("div");
      list.className = "store-list";

      panel.appendChild(header);
      panel.appendChild(list);
      parentElement.appendChild(panel);

      storePanelElement = panel;
      storeHeaderElement = header;
      storeListElement = list;
      renderPanels();
    }

    function detach() {
      endBattle();

      if (battlePanelElement) {
        battlePanelElement.remove();
      }
      if (storePanelElement) {
        storePanelElement.remove();
      }

      battlePanelElement = null;
      battleMetaElement = null;
      battleMessageElement = null;
      storePanelElement = null;
      storeHeaderElement = null;
      storeListElement = null;
    }

    async function refresh() {
      renderPanels();
      updateBattleUi();
    }

    function getBattleEntryTreatCost() {
      return BATTLE_ENTRY_TREATS;
    }

    return {
      attachBattlePanel,
      attachStorePanel,
      detach,
      refresh,
      startBattle,
      getBattleEntryTreatCost
    };
  }

  window.ReadDepthBattleStore = {
    createBattleStore
  };
})();
