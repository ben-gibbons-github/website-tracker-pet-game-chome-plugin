(() => {
	const PET_STAGES = [
		{ name: "Nib", art: ["  xx  ", " xoo x ", "x o  ox", "x  -- x", " xx  xx"] },
		{ name: "Sprig", art: ["  xxxx  ", " xxoo xx ", "xx o  oxx", "xx  -- xx", " xxx  xxx", "  x xx x "] },
		{ name: "Bytepaw", art: ["   xxxxxx   ", "  xxooooxx  ", " xx o  o xx ", "xx   --   xx", "xx xxxxxx xx", " xxx xx xxx ", "  xx    xx  "] },
		{ name: "Glyphon", art: ["   xxxxxxxx   ", "  xxooooooxx  ", " xx oo  oo xx ", "xx   ----   xx", "xx  xxxxxx  xx", "xx xxx  xxx xx", " xxx x  x xxx ", "  xx      xx  "] },
		{ name: "Megabyte Beast", art: ["   xxxxxxxxxx   ", "  xxoooooooo xx ", " xx oo  oo  o xx", "xx   ------   xx", "xx  xxxxxxxx  xx", "xx xxxx  xxxx xx", " xxx xx  xx xxx ", "  xx  xxxx  xx  ", "   xxx    xxx   "] },
		{ name: "Runehowl", art: ["    xxxxxxxxxx    ", "   xxooooooooxx   ", "  xx oo oo oo xx  ", " xx   ------   xx ", "xx  xxxxxxxxxx  xx", "xx xxxx xx xxxx xx", "xx xxx  xx  xxx xx", " xxx   xxxx   xxx ", "  xxx xx  xx xxx  ", "   xxxx    xxxx   "] },
		{ name: "Starfang", art: ["     xxxxxxxxxxxx     ", "   xxxooooooooooxxx   ", "  xx oo  oo oo  oo xx ", " xx   ---====---   xx ", "xx  xxxxxxxxxxxxxx  xx", "xx xxxx  xxxx  xxxx xx", "xx xxx   xxxx   xxx xx", " xxx xx xxxxxx xx xxx ", "  xxxx xx    xx xxxx  ", "   xxxx        xxxx   "] },
		{ name: "Prismaw", art: ["      xxxxxxxxxxxxxx      ", "    xxxoooooooooooo xxx   ", "   xx oo  oooooo  oo xx   ", "  xx  oo  ------  oo  xx  ", " xx  xxxxxxxxxxxxxxxx  xx ", "xx  xxxx  xxxxxxxx xxxx xx", "xx xxxx   xx  xx   xxxx xx", "xxx xxx  xxxx  xxxx xxx xx", " xxx xx xxxx    xxxx xx xx ", "  xxxxxx xx      xx xxxxxx ", "   xxxxxxx        xxxxxxx  "] },
		{ name: "Nebulisk", art: ["       xxxxxxxxxxxxxxxx       ", "     xxxxoooooooooooo xxxx    ", "   xxx oo  oooooooo  oo xxx   ", "  xx  oo   --------   oo  xx  ", " xx  xxxxxxxxxxxxxxxxxx  xx   ", "xx  xxxx  xxxx  xxxx xxxx  xx ", "xx xxxx  xxxx xx xxxx  xxxx xx", "xxxx xxx xxxx    xxxx xxx xxxx", " xxx xxxx xx      xx xxxx xxx ", "  xxxxxxx xx      xx xxxxxxx  ", "   xxxxxxxx        xxxxxxxx   ", "    xxxxxx          xxxxxx    "] },
		{ name: "Omniscroll Prime", art: ["        xxxxxxxxxxxxxxxxxx        ", "      xxxxoooooooooooooo xxxx     ", "    xxx oo oooooooooooo oo xxx    ", "   xx  oo  ----====----  oo  xx   ", "  xx  xxxxxxxxxxxxxxxxxxxx  xx    ", " xx  xxxx  xxxxx  xxxxx  xxxx xx  ", "xx  xxxx  xxxx xx xx xxxx  xxxx xx", "xx xxxx  xxxx  xxxx  xxxx  xxxx xx", "xxxx xxx xxxx   xx   xxxx xxx xxxx", " xxx xxxx xx    xx    xx xxxx xxx ", "  xxxxxxxx xx   xx   xx xxxxxxxx  ", "   xxxxxxxx  xx    xx  xxxxxxxx   ", "    xxxxxxx          xxxxxxx      ", "      xxxxx          xxxxx        "] }
	];

	const MAX_PET_LEVEL = 200;
	const PET_NAME_PREFIXES = ["Amber", "Arc", "Astral", "Aurora", "Binary", "Bloom", "Circuit", "Cloud", "Comet", "Cosmic", "Crystal", "Data", "Delta", "Dream", "Echo", "Ember", "Flux", "Frost", "Glimmer", "Halo"];
	const PET_NAME_SUFFIXES = ["Pup", "Cub", "Scout", "Strider", "Fox", "Lynx", "Drake", "Raptor", "Sphinx", "Sentinel"];
	const PET_DECORATIONS = ["-- twig crown --", "== comet scarf ==", "++ circuit anklet ++", "~~ rune collar ~~", "## prism mantle ##", "// aurora band //", "<< nova visor >>", "** signal plume **", ":: glyph ribbon ::", "[[ halo harness ]]", "<> meteor tassel <>", "{{ velvet cape }}", "|| thunder sash ||", "^^ orbit tiara ^^", ".. shimmer braid ..", "== nebula pins ==", "// ember crest //", "## frost lantern ##", "++ archive bells ++", "~~ auric tailring ~~"];
	const PET_PALETTES = [
		{ border: "rgba(125,211,252,0.45)", panelA: "rgba(8,47,73,0.58)", panelB: "rgba(15,23,42,0.72)", sprite: "#e0f2fe", glow: "rgba(125,211,252,0.35)", accent: "rgba(191,219,254,0.72)" },
		{ border: "rgba(110,231,183,0.45)", panelA: "rgba(6,78,59,0.58)", panelB: "rgba(15,23,42,0.72)", sprite: "#d1fae5", glow: "rgba(16,185,129,0.35)", accent: "rgba(167,243,208,0.72)" },
		{ border: "rgba(253,224,71,0.5)", panelA: "rgba(113,63,18,0.55)", panelB: "rgba(28,25,23,0.72)", sprite: "#fef9c3", glow: "rgba(250,204,21,0.4)", accent: "rgba(254,240,138,0.76)" },
		{ border: "rgba(244,114,182,0.45)", panelA: "rgba(131,24,67,0.55)", panelB: "rgba(30,27,75,0.7)", sprite: "#fce7f3", glow: "rgba(236,72,153,0.35)", accent: "rgba(251,207,232,0.74)" },
		{ border: "rgba(196,181,253,0.45)", panelA: "rgba(76,29,149,0.58)", panelB: "rgba(30,41,59,0.72)", sprite: "#ede9fe", glow: "rgba(139,92,246,0.35)", accent: "rgba(221,214,254,0.74)" },
		{ border: "rgba(251,146,60,0.48)", panelA: "rgba(124,45,18,0.58)", panelB: "rgba(28,25,23,0.72)", sprite: "#ffedd5", glow: "rgba(249,115,22,0.38)", accent: "rgba(254,215,170,0.74)" },
		{ border: "rgba(52,211,153,0.45)", panelA: "rgba(6,95,70,0.56)", panelB: "rgba(17,24,39,0.72)", sprite: "#ccfbf1", glow: "rgba(20,184,166,0.35)", accent: "rgba(153,246,228,0.74)" },
		{ border: "rgba(248,113,113,0.45)", panelA: "rgba(127,29,29,0.56)", panelB: "rgba(17,24,39,0.72)", sprite: "#fee2e2", glow: "rgba(239,68,68,0.35)", accent: "rgba(254,202,202,0.74)" },
		{ border: "rgba(129,140,248,0.45)", panelA: "rgba(49,46,129,0.56)", panelB: "rgba(15,23,42,0.72)", sprite: "#e0e7ff", glow: "rgba(99,102,241,0.35)", accent: "rgba(199,210,254,0.74)" },
		{ border: "rgba(216,180,254,0.48)", panelA: "rgba(88,28,135,0.56)", panelB: "rgba(15,23,42,0.72)", sprite: "#f5d0fe", glow: "rgba(192,132,252,0.38)", accent: "rgba(233,213,255,0.76)" },
		{ border: "rgba(103,232,249,0.48)", panelA: "rgba(8,51,68,0.56)", panelB: "rgba(22,78,99,0.72)", sprite: "#cffafe", glow: "rgba(34,211,238,0.38)", accent: "rgba(165,243,252,0.76)" },
		{ border: "rgba(163,230,53,0.46)", panelA: "rgba(54,83,20,0.56)", panelB: "rgba(24,39,14,0.72)", sprite: "#ecfccb", glow: "rgba(132,204,22,0.38)", accent: "rgba(190,242,100,0.76)" }
	];
	const PET_IDLE_ANIMATIONS = ["petPulse 2.1s steps(2, end) infinite", "petBob 1.9s ease-in-out infinite", "petSway 2.6s ease-in-out infinite", "petGlint 1.8s linear infinite", "petSurge 2.4s ease-in-out infinite", "petBounce 2.2s ease-in-out infinite", "petOrbit 3.4s ease-in-out infinite", "petTilt 2.3s ease-in-out infinite", "petShimmer 2.7s linear infinite", "petFloat 3.1s ease-in-out infinite"];
	const PET_ACTIONS = [
		{ id: "spark-burst", name: "Spark Burst", unlockLevel: 3, effectType: "flash", danceClass: "pet-action-jolt" },
		{ id: "focus-wave", name: "Focus Wave", unlockLevel: 5, effectType: "wave", danceClass: "pet-action-sway" },
		{ id: "aurora-rain", name: "Aurora Rain", unlockLevel: 7, effectType: "rain", danceClass: "pet-action-glow" },
		{ id: "twinkle-hop", name: "Twinkle Hop", unlockLevel: 10, effectType: "sparkles", danceClass: "pet-action-hop" },
		{ id: "ribbon-spin", name: "Ribbon Spin", unlockLevel: 15, effectType: "ribbons", danceClass: "pet-action-spin" },
		{ id: "prism-bloom", name: "Prism Bloom", unlockLevel: 20, effectType: "prism", danceClass: "pet-action-flare" },
		{ id: "confetti-kick", name: "Confetti Kick", unlockLevel: 28, effectType: "confetti", danceClass: "pet-action-kick" },
		{ id: "nova-dance", name: "Nova Dance", unlockLevel: 36, effectType: "danceGrid", danceClass: "pet-action-dance" },
		{ id: "meteor-trail", name: "Meteor Trail", unlockLevel: 45, effectType: "meteors", danceClass: "pet-action-lean" },
		{ id: "halo-orbit", name: "Halo Orbit", unlockLevel: 55, effectType: "orbit", danceClass: "pet-action-glow" },
		{ id: "petal-shower", name: "Petal Shower", unlockLevel: 68, effectType: "petals", danceClass: "pet-action-bloom" },
		{ id: "signal-stomp", name: "Signal Stomp", unlockLevel: 82, effectType: "shockwave", danceClass: "pet-action-stomp" },
		{ id: "lattice-waltz", name: "Lattice Waltz", unlockLevel: 98, effectType: "lattice", danceClass: "pet-action-waltz" },
		{ id: "orbit-finale", name: "Orbit Finale", unlockLevel: 115, effectType: "orbitStorm", danceClass: "pet-action-spin" },
		{ id: "sunflare-step", name: "Sunflare Step", unlockLevel: 132, effectType: "sunflare", danceClass: "pet-action-flare" },
		{ id: "dreamstream", name: "Dreamstream", unlockLevel: 148, effectType: "streamers", danceClass: "pet-action-float" },
		{ id: "constellation-hop", name: "Constellation Hop", unlockLevel: 165, effectType: "constellation", danceClass: "pet-action-hop" },
		{ id: "crown-parade", name: "Crown Parade", unlockLevel: 182, effectType: "crowns", danceClass: "pet-action-dance" },
		{ id: "omniscroll-rave", name: "Omniscroll Rave", unlockLevel: 200, effectType: "grandFinale", danceClass: "pet-action-rave" }
	];
	const GOLD_PER_LEVEL = 25;
	const STARTER_INVENTORY = { potion: 0, bomb: 0, guard_charm: 0 };

	function ensurePetStyles() {
		if (document.getElementById("read-depth-pet-game-style")) return;
		const style = document.createElement("style");
		style.id = "read-depth-pet-game-style";
		style.textContent = `
			@keyframes petPulse { 0% { transform: scale(1); } 50% { transform: scale(1.03); } 100% { transform: scale(1); } }
			@keyframes petBob { 0% { transform: translateY(0px) scale(1); } 50% { transform: translateY(-3px) scale(1.02); } 100% { transform: translateY(0px) scale(1); } }
			@keyframes petSway { 0% { transform: rotate(-1.1deg) translateX(0px); } 50% { transform: rotate(1.1deg) translateX(1px); } 100% { transform: rotate(-1.1deg) translateX(0px); } }
			@keyframes petGlint { 0% { filter: drop-shadow(0 0 0 rgba(255,255,255,0)); } 50% { filter: drop-shadow(0 0 8px rgba(255,255,255,0.45)); } 100% { filter: drop-shadow(0 0 0 rgba(255,255,255,0)); } }
			@keyframes petSurge { 0% { transform: scale(0.99); letter-spacing: 0; } 50% { transform: scale(1.025); letter-spacing: 0.2px; } 100% { transform: scale(0.99); letter-spacing: 0; } }
			@keyframes petBounce { 0% { transform: translateY(0); } 30% { transform: translateY(-4px); } 60% { transform: translateY(1px); } 100% { transform: translateY(0); } }
			@keyframes petOrbit { 0% { transform: translateX(0) rotate(0deg); } 25% { transform: translateX(1px) rotate(1deg); } 75% { transform: translateX(-1px) rotate(-1deg); } 100% { transform: translateX(0) rotate(0deg); } }
			@keyframes petTilt { 0% { transform: rotate(0deg); } 25% { transform: rotate(1.4deg); } 75% { transform: rotate(-1.4deg); } 100% { transform: rotate(0deg); } }
			@keyframes petShimmer { 0% { opacity: 0.86; } 50% { opacity: 1; } 100% { opacity: 0.86; } }
			@keyframes petFloat { 0% { transform: translateY(0px); } 50% { transform: translateY(-5px); } 100% { transform: translateY(0px); } }
			@keyframes petAmbientFloat { 0% { transform: translate3d(0, 8px, 0) scale(0.7); opacity: 0; } 20% { opacity: 0.8; } 100% { transform: translate3d(var(--dx, 0), var(--dy, -40px), 0) scale(1.05); opacity: 0; } }
			@keyframes screenFlash { 0% { opacity: 0; transform: scale(0.9); } 15% { opacity: 0.45; } 100% { opacity: 0; transform: scale(1.15); } }
			@keyframes waveSweep { 0% { transform: translateX(-130%); } 100% { transform: translateX(130%); } }
			@keyframes auroraDrop { 0% { transform: translateY(-120%); opacity: 0; } 20% { opacity: 0.5; } 100% { transform: translateY(120%); opacity: 0; } }
			@keyframes petActionHop { 0% { transform: translateY(0); } 30% { transform: translateY(-7px); } 60% { transform: translateY(1px); } 100% { transform: translateY(0); } }
			@keyframes petActionSpin { 0% { transform: rotate(0deg) scale(1); } 100% { transform: rotate(360deg) scale(1.04); } }
			@keyframes petActionDance { 0% { transform: translateX(-2px) rotate(-2deg); } 25% { transform: translateX(2px) rotate(2deg); } 50% { transform: translateX(-1px) rotate(-1deg); } 75% { transform: translateX(2px) rotate(1deg); } 100% { transform: translateX(-2px) rotate(-2deg); } }
			@keyframes petActionGlow { 0% { filter: drop-shadow(0 0 0 rgba(255,255,255,0)); } 50% { filter: drop-shadow(0 0 10px rgba(255,255,255,0.65)); } 100% { filter: drop-shadow(0 0 0 rgba(255,255,255,0)); } }
			@keyframes petActionStomp { 0% { transform: translateY(0); } 20% { transform: translateY(3px) scaleX(1.03); } 40% { transform: translateY(-2px); } 100% { transform: translateY(0); } }
			#read-depth-pet-panel .pet-pixel { position: relative; z-index: 2; image-rendering: pixelated; animation: petPulse 2.2s steps(2, end) infinite; }
			#read-depth-pet-panel .pet-decoration, #read-depth-pet-panel .pet-stage-note, #read-depth-pet-panel .pet-actions-title { position: relative; z-index: 2; }
			#read-depth-pet-panel .pet-decoration { margin-top: 4px; font-size: 10px; font-weight: 700; letter-spacing: 0.3px; color: rgba(255,255,255,0.84); }
			#read-depth-pet-panel .pet-stage-note { margin-top: 4px; font-size: 10px; color: rgba(255,255,255,0.72); }
			#read-depth-pet-panel .pet-actions-title { margin-top: 8px; font-size: 10px; font-weight: 800; color: rgba(255,255,255,0.9); text-transform: uppercase; letter-spacing: 0.4px; }
			#read-depth-pet-panel .pet-action-button { min-height: 28px; }
			#read-depth-pet-panel .pet-ambient-layer { position: absolute; inset: 0; overflow: hidden; pointer-events: none; border-radius: inherit; }
			#read-depth-pet-panel .pet-ambient-particle { position: absolute; width: var(--size, 4px); height: var(--size, 4px); border-radius: 999px; background: var(--color, rgba(255,255,255,0.8)); box-shadow: 0 0 8px var(--glow, rgba(255,255,255,0.45)); animation: petAmbientFloat var(--dur, 4s) linear infinite; animation-delay: var(--delay, 0s); }
			#read-depth-pet-panel .pet-action-hop { animation: petActionHop 0.6s ease-out 1; }
			#read-depth-pet-panel .pet-action-spin { animation: petActionSpin 0.9s linear 1; }
			#read-depth-pet-panel .pet-action-dance { animation: petActionDance 0.9s ease-in-out 1; }
			#read-depth-pet-panel .pet-action-glow { animation: petActionGlow 0.9s ease-in-out 1; }
			#read-depth-pet-panel .pet-action-stomp, #read-depth-pet-panel .pet-action-jolt { animation: petActionStomp 0.55s ease-out 1; }
			#read-depth-pet-panel .pet-action-sway { animation: petSway 0.7s ease-in-out 1; }
			#read-depth-pet-panel .pet-action-flare { animation: petSurge 0.75s ease-in-out 1; }
			#read-depth-pet-panel .pet-action-kick { animation: petBounce 0.58s ease-out 1; }
			#read-depth-pet-panel .pet-action-lean { animation: petTilt 0.7s ease-in-out 1; }
			#read-depth-pet-panel .pet-action-bloom, #read-depth-pet-panel .pet-action-float { animation: petFloat 0.9s ease-in-out 1; }
			#read-depth-pet-panel .pet-action-waltz { animation: petOrbit 0.9s ease-in-out 1; }
			#read-depth-pet-panel .pet-action-rave { animation: petActionDance 0.45s ease-in-out 2; }
		`;
		document.documentElement.appendChild(style);
	}

	function getPetStage(level) {
		const normalized = Math.max(1, Math.min(MAX_PET_LEVEL, level));
		return PET_STAGES[Math.min(PET_STAGES.length - 1, Math.floor((normalized - 1) / 20))];
	}

	function getPetName(level) {
		const normalized = Math.max(1, Math.min(MAX_PET_LEVEL, level)) - 1;
		return `${PET_NAME_PREFIXES[normalized % PET_NAME_PREFIXES.length]} ${PET_NAME_SUFFIXES[Math.floor(normalized / PET_NAME_PREFIXES.length)]}`;
	}

	function getPetVisualTheme(level) {
		const normalized = Math.max(1, Math.min(MAX_PET_LEVEL, level));
		return {
			...PET_PALETTES[(normalized - 1) % PET_PALETTES.length],
			decoration: PET_DECORATIONS[(normalized - 1) % PET_DECORATIONS.length],
			animation: PET_IDLE_ANIMATIONS[Math.floor((normalized - 1) / 20) % PET_IDLE_ANIMATIONS.length]
		};
	}

	function normalizeStageArt(stage, level) {
		const tier = Math.floor((Math.max(1, level) - 1) / 20);
		const eyeGlyph = tier >= 7 ? "@" : tier >= 4 ? "0" : "O";
		const shellGlyph = tier >= 8 ? "=" : tier >= 5 ? "%" : "#";
		const mouthGlyph = tier >= 6 ? "~" : "-";
		return stage.art.join("\n").replace(/x/g, shellGlyph).replace(/o/g, eyeGlyph).replace(/-/g, mouthGlyph);
	}

	function createPetGame({ storageArea, storageKey, treatsPerLevel = 2 }) {
		let state = { level: 1, treats: 0, gold: 0, pagesFed: 0, bonusLevels: 0, inventory: { ...STARTER_INVENTORY }, lastFedAt: "" };
		let panelElement = null;
		let ambientLayerElement = null;
		let spriteElement = null;
		let statsElement = null;
		let decorationElement = null;
		let stageNoteElement = null;
		let actionsTitleElement = null;
		let actionsElement = null;
		let feedTreatButtonElement = null;
		let activeEffectTimeoutId = null;
		let activeSpriteActionTimeoutId = null;
		let activeTheme = null;

		function computeLevelFromState() {
			const feedLevels = Math.floor(state.pagesFed / treatsPerLevel) + 1;
			return Math.max(1, Math.min(MAX_PET_LEVEL, feedLevels + state.bonusLevels));
		}

		function awardGoldForLevelGain(previousLevel, nextLevel) {
			if (nextLevel <= previousLevel) {
				return;
			}

			state.gold += (nextLevel - previousLevel) * GOLD_PER_LEVEL;
		}

		function getFeedsToNextLevel(feeds) {
			if (state.level >= MAX_PET_LEVEL) return 0;
			return treatsPerLevel - (feeds % treatsPerLevel || treatsPerLevel);
		}

		function normalizeInventory(inventoryCandidate) {
			const inventory = { ...STARTER_INVENTORY };
			if (!inventoryCandidate || typeof inventoryCandidate !== "object") return inventory;
			for (const [itemId, count] of Object.entries(inventoryCandidate)) {
				if (typeof count === "number" && count > 0) inventory[itemId] = Math.floor(count);
			}
			return inventory;
		}

		async function load() {
			try {
				const result = await storageArea.get([storageKey]);
				const stored = result[storageKey];
				if (stored && typeof stored === "object") {
					state = {
						level: typeof stored.level === "number" ? Math.max(1, stored.level) : 1,
						treats: typeof stored.treats === "number" ? Math.max(0, stored.treats) : 0,
						gold: typeof stored.gold === "number" ? Math.max(0, stored.gold) : 0,
						pagesFed: typeof stored.pagesFed === "number" ? Math.max(0, stored.pagesFed) : 0,
						bonusLevels: typeof stored.bonusLevels === "number" ? Math.max(0, stored.bonusLevels) : 0,
						inventory: normalizeInventory(stored.inventory),
						lastFedAt: typeof stored.lastFedAt === "string" ? stored.lastFedAt : ""
					};
				}
				state.level = computeLevelFromState();
			} catch (error) {
				console.debug("Read Depth Tracker pet state load failed:", error);
			}
		}

		async function save() {
			try {
				await storageArea.set({ [storageKey]: state });
			} catch (error) {
				console.debug("Read Depth Tracker pet state save failed:", error);
			}
		}

		function clearPageEffect() {
			const existing = document.getElementById("read-depth-pet-effect");
			if (existing) existing.remove();
			if (activeEffectTimeoutId) {
				window.clearTimeout(activeEffectTimeoutId);
				activeEffectTimeoutId = null;
			}
		}

		function clearSpriteAction() {
			if (!spriteElement) return;
			spriteElement.classList.remove("pet-action-hop", "pet-action-spin", "pet-action-dance", "pet-action-glow", "pet-action-stomp", "pet-action-jolt", "pet-action-sway", "pet-action-flare", "pet-action-kick", "pet-action-lean", "pet-action-bloom", "pet-action-float", "pet-action-waltz", "pet-action-rave");
			if (activeSpriteActionTimeoutId) {
				window.clearTimeout(activeSpriteActionTimeoutId);
				activeSpriteActionTimeoutId = null;
			}
		}

		function triggerSpriteAction(actionClass) {
			if (!spriteElement || !actionClass) return;
			clearSpriteAction();
			spriteElement.classList.add(actionClass);
			activeSpriteActionTimeoutId = window.setTimeout(() => {
				if (spriteElement) spriteElement.classList.remove(actionClass);
				activeSpriteActionTimeoutId = null;
			}, 1000);
		}

		function appendParticles(effect, count, options) {
			for (let i = 0; i < count; i += 1) {
				const particle = document.createElement("div");
				Object.assign(particle.style, {
					position: "absolute",
					left: `${(i * 17 + options.hueShift * 9) % 100}%`,
					top: `${options.startTop + ((i * 11) % options.topRange)}%`,
					width: `${options.baseSize + (i % options.sizeRange)}px`,
					height: `${options.baseSize + (i % options.sizeRange)}px`,
					borderRadius: options.square ? "4px" : "999px",
					background: options.colorA,
					boxShadow: `0 0 10px ${options.colorB}`,
					opacity: "0",
					animation: `${options.animationName} ${options.baseDuration + (i % options.durationRange) * 0.22}s ${options.timing} ${i * 0.04}s 1`
				});
				effect.appendChild(particle);
			}
		}

		function playAbilityEffect(action) {
			clearPageEffect();
			const theme = activeTheme || getPetVisualTheme(state.level);
			const effect = document.createElement("div");
			effect.id = "read-depth-pet-effect";
			Object.assign(effect.style, { position: "fixed", inset: "0", zIndex: "2147483645", pointerEvents: "none", overflow: "hidden" });
			const flash = document.createElement("div");
			Object.assign(flash.style, { position: "absolute", inset: "-20%", opacity: "0", background: `radial-gradient(circle, ${theme.accent} 0%, ${theme.glow} 24%, rgba(0,0,0,0) 70%)`, animation: "screenFlash 1s ease-out forwards" });
			if (["flash", "prism", "sunflare", "grandFinale"].includes(action.effectType)) effect.appendChild(flash);
			if (["wave", "shockwave"].includes(action.effectType)) {
				for (let i = 0; i < (action.effectType === "shockwave" ? 5 : 3); i += 1) {
					const wave = document.createElement("div");
					Object.assign(wave.style, { position: "absolute", top: `${18 + i * 16}%`, left: "-35%", width: "70%", height: `${action.effectType === "shockwave" ? 18 : 14}%`, borderRadius: "999px", background: `linear-gradient(90deg, rgba(255,255,255,0), ${theme.accent}, rgba(255,255,255,0))`, filter: "blur(8px)", animation: `waveSweep ${1.1 + i * 0.2}s ease-out ${i * 0.08}s 1` });
					effect.appendChild(wave);
				}
			}
			if (["rain", "streamers"].includes(action.effectType)) {
				for (let i = 0; i < (action.effectType === "streamers" ? 28 : 18); i += 1) {
					const drop = document.createElement("div");
					Object.assign(drop.style, { position: "absolute", top: "-20%", left: `${(i * 13) % 100}%`, width: `${action.effectType === "streamers" ? 4 : 2}px`, height: `${24 + (i % 7) * 10}px`, borderRadius: "999px", background: `linear-gradient(180deg, rgba(255,255,255,0), ${theme.accent}, rgba(255,255,255,0))`, animation: `auroraDrop ${1.2 + (i % 5) * 0.2}s linear ${i * 0.04}s 1` });
					effect.appendChild(drop);
				}
			}
			if (["sparkles", "confetti", "petals", "crowns"].includes(action.effectType)) {
				appendParticles(effect, action.effectType === "confetti" ? 34 : 22, { hueShift: state.level, startTop: action.effectType === "crowns" ? 6 : 14, topRange: action.effectType === "crowns" ? 32 : 56, baseSize: action.effectType === "petals" ? 7 : 5, sizeRange: action.effectType === "confetti" ? 4 : 3, baseDuration: action.effectType === "confetti" ? 1.6 : 2, durationRange: 6, square: action.effectType === "confetti", colorA: theme.accent, colorB: theme.glow, animationName: "auroraDrop", timing: "ease-out" });
			}
			if (["ribbons", "orbit", "orbitStorm"].includes(action.effectType)) {
				for (let i = 0; i < (action.effectType === "orbitStorm" ? 10 : 6); i += 1) {
					const ring = document.createElement("div");
					Object.assign(ring.style, { position: "absolute", left: `${35 + (i % 3) * 8}%`, top: `${20 + i * 4}%`, width: `${140 + i * 18}px`, height: `${140 + i * 18}px`, borderRadius: "999px", border: `1px solid ${theme.accent}`, opacity: "0.35", transformOrigin: "center", animation: `petOrbit ${1.8 + i * 0.12}s linear ${i * 0.04}s 1` });
					effect.appendChild(ring);
				}
			}
			if (["danceGrid", "lattice"].includes(action.effectType)) {
				for (let i = 0; i < 8; i += 1) {
					const row = document.createElement("div");
					Object.assign(row.style, { position: "absolute", left: "0", right: "0", top: `${12 + i * 10}%`, height: "2px", background: `linear-gradient(90deg, transparent 0%, ${theme.accent} 50%, transparent 100%)`, opacity: "0.25", animation: `waveSweep ${1.8 + i * 0.09}s linear ${i * 0.05}s 1` });
					effect.appendChild(row);
				}
			}
			if (["meteors", "constellation"].includes(action.effectType)) {
				for (let i = 0; i < (action.effectType === "constellation" ? 18 : 12); i += 1) {
					const meteor = document.createElement("div");
					Object.assign(meteor.style, { position: "absolute", top: `${(i * 7) % 50}%`, left: `${(i * 11) % 100}%`, width: `${36 + (i % 4) * 12}px`, height: "2px", borderRadius: "999px", background: `linear-gradient(90deg, rgba(255,255,255,0), ${theme.accent})`, transform: "rotate(-28deg)", opacity: "0", animation: `waveSweep ${1.2 + i * 0.08}s ease-out ${i * 0.05}s 1` });
					effect.appendChild(meteor);
				}
			}
			document.documentElement.appendChild(effect);
			activeEffectTimeoutId = window.setTimeout(() => { effect.remove(); activeEffectTimeoutId = null; }, action.effectType === "grandFinale" ? 2600 : 1800);
		}

		function renderAmbientParticles(theme) {
			if (!ambientLayerElement) return;
			ambientLayerElement.replaceChildren();
			const count = 6 + Math.floor(state.level / 10);
			for (let index = 0; index < count; index += 1) {
				const particle = document.createElement("span");
				particle.className = "pet-ambient-particle";
				particle.style.left = `${(index * 17 + state.level * 3) % 100}%`;
				particle.style.top = `${75 + (index * 7) % 25}%`;
				particle.style.setProperty("--size", `${2 + ((index + state.level) % 4)}px`);
				particle.style.setProperty("--dx", `${-12 + ((index * 9 + state.level) % 24)}px`);
				particle.style.setProperty("--dy", `${-(18 + (index * 5) % 50)}px`);
				particle.style.setProperty("--dur", `${3.2 + ((index + state.level) % 7) * 0.35}s`);
				particle.style.setProperty("--delay", `${(index * 0.16) % 2.2}s`);
				particle.style.setProperty("--color", theme.accent);
				particle.style.setProperty("--glow", theme.glow);
				ambientLayerElement.appendChild(particle);
			}
		}

		function render() {
			if (!panelElement || !spriteElement || !statsElement || !actionsElement) return;
			const stage = getPetStage(state.level);
			const theme = getPetVisualTheme(state.level);
			activeTheme = theme;
			const feedsToNext = getFeedsToNextLevel(state.pagesFed);
			const unlockedCount = PET_ACTIONS.filter((action) => state.level >= action.unlockLevel).length;
			const nextUnlock = PET_ACTIONS.find((action) => state.level < action.unlockLevel) || null;
			spriteElement.textContent = normalizeStageArt(stage, state.level);
			statsElement.textContent = `${getPetName(state.level)} | Form ${stage.name} | Lvl ${state.level}/${MAX_PET_LEVEL} | Treats ${state.treats} | Gold ${state.gold} | ${feedsToNext > 0 ? `Next in ${feedsToNext} feed${feedsToNext === 1 ? "" : "s"}` : "MAX"}`;
			panelElement.style.border = `1px solid ${theme.border}`;
			panelElement.style.background = `linear-gradient(160deg, ${theme.panelA} 0%, ${theme.panelB} 100%)`;
			panelElement.style.boxShadow = `0 0 0 1px ${theme.border}, 0 10px 24px ${theme.glow}`;
			spriteElement.style.color = theme.sprite;
			spriteElement.style.textShadow = `0 0 8px ${theme.glow}`;
			spriteElement.style.animation = theme.animation;
			decorationElement.textContent = `Decoration: ${theme.decoration}`;
			stageNoteElement.textContent = `Page FX unlocked: ${unlockedCount}/${PET_ACTIONS.length} | Form band ${Math.floor((state.level - 1) / 20) + 1}/10`;
			actionsTitleElement.textContent = "Page FX Shop";
			if (feedTreatButtonElement) {
				const canFeed = state.treats > 0 && state.level < MAX_PET_LEVEL;
				feedTreatButtonElement.disabled = !canFeed;
				feedTreatButtonElement.textContent = state.level >= MAX_PET_LEVEL ? "Feed Treat (MAX level reached)" : canFeed ? `Feed Treat (-1) | Have ${state.treats}` : "Feed Treat (need treats)";
				feedTreatButtonElement.style.opacity = canFeed ? "1" : "0.6";
				feedTreatButtonElement.style.cursor = canFeed ? "pointer" : "not-allowed";
			}
			renderAmbientParticles(theme);
			actionsElement.replaceChildren();
			const helper = document.createElement("div");
			Object.assign(helper.style, {
				border: `1px solid ${theme.border}`,
				background: "rgba(255,255,255,0.08)",
				borderRadius: "8px",
				padding: "7px 8px",
				fontSize: "10px",
				lineHeight: "1.45",
				color: "rgba(255,255,255,0.82)"
			});
			helper.textContent = nextUnlock
				? `Use the Page FX tab to buy edge animations for this page. Next unlock: ${nextUnlock.name} at Level ${nextUnlock.unlockLevel}.`
				: "All page effects unlocked. Use the Page FX tab to apply premium edge animations to individual pages.";
			actionsElement.appendChild(helper);
		}

		function attach(parentElement) {
			ensurePetStyles();
			if (panelElement) return;
			const panel = document.createElement("div");
			const ambientLayer = document.createElement("div");
			const sprite = document.createElement("pre");
			const stats = document.createElement("div");
			const decoration = document.createElement("div");
			const stageNote = document.createElement("div");
			const feedTreatButton = document.createElement("button");
			const actionsTitle = document.createElement("div");
			const actions = document.createElement("div");
			panel.id = "read-depth-pet-panel";
			ambientLayer.className = "pet-ambient-layer";
			Object.assign(panel.style, { position: "relative", zIndex: "2", border: "1px solid rgba(255,255,255,0.18)", borderRadius: "10px", padding: "8px", background: "rgba(0,0,0,0.22)", backdropFilter: "blur(2px)", overflow: "hidden" });
			Object.assign(sprite.style, { margin: "0", fontSize: "8px", lineHeight: "1", fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace", letterSpacing: "0", whiteSpace: "pre", color: "rgba(255,255,255,0.95)" });
			sprite.className = "pet-pixel";
			Object.assign(stats.style, { position: "relative", zIndex: "2", marginTop: "4px", fontSize: "10px", fontWeight: "700", color: "rgba(255,255,255,0.9)" });
			decoration.className = "pet-decoration";
			stageNote.className = "pet-stage-note";
			feedTreatButton.type = "button";
			feedTreatButton.textContent = "Feed Treat";
			Object.assign(feedTreatButton.style, { position: "relative", zIndex: "2", marginTop: "6px", width: "100%", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.28)", background: "rgba(255,255,255,0.16)", color: "#ffffff", fontSize: "10px", fontWeight: "800", padding: "6px 8px", cursor: "pointer" });
			feedTreatButton.addEventListener("click", () => { void feed(); });
			actionsTitle.className = "pet-actions-title";
			Object.assign(actions.style, { position: "relative", zIndex: "2", marginTop: "6px", display: "grid", gridTemplateColumns: "1fr", gap: "4px" });
			panel.appendChild(ambientLayer);
			panel.appendChild(sprite);
			panel.appendChild(stats);
			panel.appendChild(decoration);
			panel.appendChild(stageNote);
			panel.appendChild(feedTreatButton);
			panel.appendChild(actionsTitle);
			panel.appendChild(actions);
			parentElement.appendChild(panel);
			panelElement = panel;
			ambientLayerElement = ambientLayer;
			spriteElement = sprite;
			statsElement = stats;
			decorationElement = decoration;
			stageNoteElement = stageNote;
			actionsTitleElement = actionsTitle;
			actionsElement = actions;
			feedTreatButtonElement = feedTreatButton;
			render();
		}

		function detach() {
			clearPageEffect();
			clearSpriteAction();
			if (panelElement) panelElement.remove();
			panelElement = null;
			ambientLayerElement = null;
			spriteElement = null;
			statsElement = null;
			decorationElement = null;
			stageNoteElement = null;
			actionsTitleElement = null;
			actionsElement = null;
			feedTreatButtonElement = null;
			activeTheme = null;
		}

		async function feed() {
			if (state.treats <= 0 || state.level >= MAX_PET_LEVEL) {
				render();
				return false;
			}
			const previousLevel = state.level;
			state.treats -= 1;
			state.pagesFed += 1;
			state.level = computeLevelFromState();
			awardGoldForLevelGain(previousLevel, state.level);
			state.lastFedAt = new Date().toISOString();
			await save();
			render();
			return true;
		}

		async function spendTreats(cost) {
			if (state.treats < cost) return false;
			state.treats -= cost;
			await save();
			render();
			return true;
		}

		async function spendGold(cost) {
			if (state.gold < cost) return false;
			state.gold -= cost;
			await save();
			render();
			return true;
		}

		async function purchaseItem(itemId, quantity, totalCost) {
			const canSpend = await spendGold(totalCost);
			if (!canSpend) return false;
			state.inventory[itemId] = (state.inventory[itemId] || 0) + quantity;
			await save();
			render();
			return true;
		}

		async function useItem(itemId) {
			const currentCount = state.inventory[itemId] || 0;
			if (currentCount <= 0) return false;
			state.inventory[itemId] = currentCount - 1;
			await save();
			render();
			return true;
		}

		async function gainBattleLevel() {
			const previousLevel = state.level;
			state.bonusLevels += 1;
			state.level = computeLevelFromState();
			awardGoldForLevelGain(previousLevel, state.level);
			await save();
			render();
		}

		async function grantTreats(amount) {
			const safeAmount = Math.max(0, Math.floor(amount));
			if (safeAmount <= 0) return;
			state.treats += safeAmount;
			await save();
			render();
		}

		async function resetPet() {
			state = { level: 1, treats: 0, gold: 0, pagesFed: 0, bonusLevels: 0, inventory: { ...STARTER_INVENTORY }, lastFedAt: "" };
			await save();
			render();
		}

		function getState() {
			return { ...state, inventory: { ...state.inventory } };
		}

		return { load, save, render, attach, detach, feed, spendTreats, spendGold, purchaseItem, useItem, gainBattleLevel, grantTreats, resetPet, getState };
	}

	window.ReadDepthPetGame = { createPetGame };
})();
