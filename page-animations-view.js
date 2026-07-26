(() => {
  const PAGE_ANIMATION_CATALOG = [
    { id: "ember-frame", name: "Ember Frame", unlockLevel: 3, cost: 25, accent: "#fb923c", glow: "rgba(249,115,22,0.45)", mode: "embers" },
    { id: "comet-corners", name: "Comet Corners", unlockLevel: 10, cost: 40, accent: "#7dd3fc", glow: "rgba(56,189,248,0.42)", mode: "comets" },
    { id: "prism-ribbon", name: "Prism Ribbon", unlockLevel: 20, cost: 55, accent: "#f9a8d4", glow: "rgba(236,72,153,0.42)", mode: "ribbons" },
    { id: "aurora-veil", name: "Aurora Veil", unlockLevel: 35, cost: 75, accent: "#86efac", glow: "rgba(34,197,94,0.4)", mode: "veil" },
    { id: "glyph-lattice", name: "Glyph Lattice", unlockLevel: 50, cost: 95, accent: "#c4b5fd", glow: "rgba(139,92,246,0.42)", mode: "glyphs" },
    { id: "meteor-rails", name: "Meteor Rails", unlockLevel: 70, cost: 120, accent: "#fde68a", glow: "rgba(250,204,21,0.42)", mode: "meteors" },
    { id: "halo-bloom", name: "Halo Bloom", unlockLevel: 95, cost: 145, accent: "#f0abfc", glow: "rgba(217,70,239,0.42)", mode: "halo" },
    { id: "tidal-signal", name: "Tidal Signal", unlockLevel: 120, cost: 175, accent: "#67e8f9", glow: "rgba(34,211,238,0.42)", mode: "tide" },
    { id: "nebula-vines", name: "Nebula Vines", unlockLevel: 150, cost: 210, accent: "#a5b4fc", glow: "rgba(99,102,241,0.42)", mode: "vines" },
    { id: "crown-storm", name: "Crown Storm", unlockLevel: 180, cost: 260, accent: "#fca5a5", glow: "rgba(239,68,68,0.42)", mode: "storm" }
  ];

  function ensurePageAnimationStyles() {
    if (document.getElementById("read-depth-page-animations-style")) {
      return;
    }

    const style = document.createElement("style");
    style.id = "read-depth-page-animations-style";
    style.textContent = `
      @keyframes readDepthEdgeFlow {
        0% { transform: translateX(-30%); opacity: 0.12; }
        50% { opacity: 0.4; }
        100% { transform: translateX(30%); opacity: 0.12; }
      }
      @keyframes readDepthEdgePulse {
        0% { opacity: 0.18; transform: scale(1); }
        50% { opacity: 0.42; transform: scale(1.03); }
        100% { opacity: 0.18; transform: scale(1); }
      }
      @keyframes readDepthEdgeDrift {
        0% { transform: translate3d(0, 0, 0); opacity: 0; }
        20% { opacity: 0.85; }
        100% { transform: translate3d(var(--dx, 0), var(--dy, 0), 0); opacity: 0; }
      }
      @keyframes readDepthEdgeSweep {
        0% { transform: translateX(-110%); opacity: 0; }
        35% { opacity: 0.75; }
        100% { transform: translateX(110%); opacity: 0; }
      }
      @keyframes readDepthEdgeTwinkle {
        0% { transform: scale(0.7); opacity: 0; }
        30% { transform: scale(1); opacity: 0.95; }
        70% { transform: scale(1.1); opacity: 0.7; }
        100% { transform: scale(0.72); opacity: 0; }
      }
      @keyframes readDepthModeSpin {
        0% { transform: translate(-50%, -50%) rotate(0deg); }
        100% { transform: translate(-50%, -50%) rotate(360deg); }
      }
      @keyframes readDepthModePulse {
        0% { opacity: 0.25; transform: scale(0.9); }
        50% { opacity: 0.78; transform: scale(1.06); }
        100% { opacity: 0.25; transform: scale(0.9); }
      }
      @keyframes readDepthModeDriftY {
        0% { transform: translateY(0px); opacity: 0; }
        20% { opacity: 0.9; }
        100% { transform: translateY(-70px); opacity: 0; }
      }
      @keyframes readDepthModeArc {
        0% { opacity: 0; transform: scale(0.8); }
        30% { opacity: 0.9; }
        100% { opacity: 0; transform: scale(1.2); }
      }
      @keyframes readDepthModeSway {
        0% { transform: rotate(-6deg); }
        50% { transform: rotate(6deg); }
        100% { transform: rotate(-6deg); }
      }
      @keyframes readDepthModeSlide {
        0% { transform: translateX(-20px); opacity: 0.2; }
        50% { transform: translateX(20px); opacity: 0.8; }
        100% { transform: translateX(-20px); opacity: 0.2; }
      }
      @keyframes readDepthModeRiseSpin {
        0% { transform: translateY(10px) rotate(0deg); opacity: 0; }
        25% { opacity: 0.95; }
        100% { transform: translateY(-44px) rotate(210deg); opacity: 0; }
      }
      @keyframes readDepthModeWaveY {
        0% { transform: translateY(-12px); opacity: 0.22; }
        50% { transform: translateY(12px); opacity: 0.88; }
        100% { transform: translateY(-12px); opacity: 0.22; }
      }
      @keyframes readDepthModeExpandFade {
        0% { transform: scale(0.6); opacity: 0; }
        35% { opacity: 0.9; }
        100% { transform: scale(1.25); opacity: 0; }
      }
      @keyframes readDepthModeFlash {
        0% { opacity: 0.15; }
        20% { opacity: 1; }
        100% { opacity: 0.15; }
      }
      @keyframes readDepthModeOrbit {
        0% { transform: rotate(0deg) translateX(var(--radius, 30px)) rotate(0deg); opacity: 0.35; }
        50% { opacity: 0.92; }
        100% { transform: rotate(360deg) translateX(var(--radius, 30px)) rotate(-360deg); opacity: 0.35; }
      }
      @keyframes readDepthModeDiagonal {
        0% { transform: translate3d(-18px, 18px, 0); opacity: 0; }
        25% { opacity: 0.95; }
        100% { transform: translate3d(18px, -18px, 0); opacity: 0; }
      }
      @keyframes readDepthModeBreath {
        0% { transform: scale(0.86); opacity: 0.2; }
        50% { transform: scale(1.14); opacity: 0.86; }
        100% { transform: scale(0.86); opacity: 0.2; }
      }
      @keyframes readDepthModeEdgeTravel {
        0% { transform: translate3d(0, 0, 0); opacity: 0; }
        20% { opacity: 0.95; }
        100% { transform: translate3d(var(--ex, 0), var(--ey, 0), 0); opacity: 0; }
      }
      @keyframes readDepthModeEdgeFlicker {
        0% { opacity: 0.15; }
        30% { opacity: 1; }
        100% { opacity: 0.15; }
      }
      #read-depth-page-animation-overlay {
        position: fixed;
        inset: 0;
        z-index: 2147483644;
        pointer-events: none;
        overflow: hidden;
      }
      #read-depth-page-animation-overlay .page-fx-band {
        position: absolute;
        pointer-events: none;
      }
      #read-depth-page-animation-overlay .page-fx-band.top,
      #read-depth-page-animation-overlay .page-fx-band.bottom {
        left: 0;
        width: 100%;
        height: 56px;
        animation: readDepthEdgeFlow 9s ease-in-out infinite alternate;
      }
      #read-depth-page-animation-overlay .page-fx-band.left,
      #read-depth-page-animation-overlay .page-fx-band.right {
        top: 0;
        width: 56px;
        height: 100%;
        animation: readDepthEdgePulse 7s ease-in-out infinite;
      }
      #read-depth-page-animation-overlay .page-fx-band.top { top: 0; }
      #read-depth-page-animation-overlay .page-fx-band.bottom { bottom: 0; }
      #read-depth-page-animation-overlay .page-fx-band.left { left: 0; }
      #read-depth-page-animation-overlay .page-fx-band.right { right: 0; }
      #read-depth-page-animation-overlay .page-fx-corner {
        position: absolute;
        width: 200px;
        height: 200px;
        border-radius: 999px;
        animation: readDepthEdgePulse 6.5s ease-in-out infinite;
        filter: blur(22px);
      }
      #read-depth-page-animation-overlay .page-fx-particle {
        position: absolute;
        width: var(--size, 5px);
        height: var(--size, 5px);
        border-radius: 999px;
        background: var(--color, rgba(255,255,255,0.8));
        box-shadow: 0 0 14px var(--glow, rgba(255,255,255,0.45));
        animation: readDepthEdgeDrift var(--dur, 4.5s) linear infinite;
        animation-delay: var(--delay, 0s);
        opacity: var(--opacity, 0.9);
      }
      #read-depth-page-animation-overlay .page-fx-spark {
        position: absolute;
        width: var(--size, 4px);
        height: var(--size, 4px);
        border-radius: 999px;
        background: var(--color, rgba(255,255,255,0.9));
        box-shadow: 0 0 18px var(--glow, rgba(255,255,255,0.55));
        animation: readDepthEdgeTwinkle var(--dur, 2.6s) ease-in-out infinite;
        animation-delay: var(--delay, 0s);
      }
      #read-depth-page-animation-overlay .page-fx-border-orb {
        position: absolute;
        width: var(--size, 14px);
        height: var(--size, 14px);
        border-radius: 999px;
        background: var(--color, rgba(255,255,255,0.95));
        border: 1px solid rgba(255,255,255,0.35);
        box-shadow:
          0 0 20px var(--glow, rgba(255,255,255,0.55)),
          0 0 38px var(--glow, rgba(255,255,255,0.42));
        animation: readDepthEdgePulse var(--dur, 3.8s) ease-in-out infinite;
        animation-delay: var(--delay, 0s);
        opacity: var(--opacity, 0.92);
      }
      #read-depth-page-animation-overlay .page-fx-sweep {
        position: absolute;
        top: 0;
        left: -25%;
        width: 50%;
        height: 100%;
        transform: skewX(-16deg);
        animation: readDepthEdgeSweep var(--sweepDur, 8s) linear infinite;
        opacity: 0.4;
        filter: blur(8px);
      }
      #read-depth-page-animation-overlay .page-fx-badge {
        position: absolute;
        top: 16px;
        left: 16px;
        border-radius: 999px;
        border: 1px solid rgba(255,255,255,0.36);
        padding: 8px 12px;
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 0.02em;
        color: #ffffff;
        background: linear-gradient(120deg, rgba(2,6,23,0.75) 0%, rgba(15,23,42,0.5) 100%);
        box-shadow: 0 0 20px var(--badgeGlow, rgba(255,255,255,0.5)), inset 0 0 0 1px rgba(255,255,255,0.08);
        text-shadow: 0 0 10px var(--badgeGlow, rgba(255,255,255,0.6));
        backdrop-filter: blur(4px);
      }
      #read-depth-page-animation-overlay .page-fx-mode-node {
        position: absolute;
        pointer-events: none;
      }
      #read-depth-page-animation-overlay .page-fx-mode-node.embers {
        width: var(--size, 6px);
        height: var(--size, 6px);
        border-radius: 999px;
        background: var(--modeColor, rgba(255,255,255,0.9));
        box-shadow: 0 0 16px var(--modeGlow, rgba(255,255,255,0.5));
        animation: readDepthModeDriftY var(--dur, 2.8s) linear infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-node.comets {
        width: 22px;
        height: 3px;
        border-radius: 999px;
        background: linear-gradient(90deg, transparent 0%, var(--modeColor, rgba(255,255,255,0.95)) 100%);
        box-shadow: 0 0 12px var(--modeGlow, rgba(255,255,255,0.5));
        animation: readDepthModeSlide var(--dur, 1.9s) ease-in-out infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-node.ribbons {
        width: 56px;
        height: 8px;
        border-radius: 999px;
        background: linear-gradient(90deg, transparent 0%, var(--modeColor, rgba(255,255,255,0.9)) 50%, transparent 100%);
        filter: blur(1px) saturate(1.2);
        animation: readDepthModeSlide var(--dur, 3.2s) ease-in-out infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-node.veil {
        width: 180px;
        height: 34px;
        border-radius: 999px;
        background: linear-gradient(90deg, transparent 0%, var(--modeGlow, rgba(255,255,255,0.4)) 50%, transparent 100%);
        filter: blur(6px);
        animation: readDepthModeSlide var(--dur, 5.2s) ease-in-out infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-node.glyphs {
        font-size: var(--size, 14px);
        font-weight: 800;
        color: var(--modeColor, rgba(255,255,255,0.9));
        text-shadow: 0 0 12px var(--modeGlow, rgba(255,255,255,0.55));
        animation: readDepthModePulse var(--dur, 2.5s) ease-in-out infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-node.meteors {
        width: 3px;
        height: 26px;
        border-radius: 999px;
        background: linear-gradient(180deg, var(--modeColor, rgba(255,255,255,0.95)) 0%, transparent 100%);
        box-shadow: 0 0 14px var(--modeGlow, rgba(255,255,255,0.5));
        animation: readDepthModeDriftY var(--dur, 2.2s) linear infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-node.halo {
        width: var(--size, 120px);
        height: var(--size, 120px);
        border-radius: 999px;
        border: 2px solid var(--modeColor, rgba(255,255,255,0.8));
        box-shadow: 0 0 16px var(--modeGlow, rgba(255,255,255,0.5));
        animation: readDepthModeArc var(--dur, 3.4s) ease-out infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-node.tide {
        width: 100%;
        height: 6px;
        background: linear-gradient(90deg, transparent 0%, var(--modeColor, rgba(255,255,255,0.9)) 50%, transparent 100%);
        filter: blur(1px);
        animation: readDepthModeSlide var(--dur, 3.6s) ease-in-out infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-node.vines {
        width: 5px;
        height: var(--size, 110px);
        border-radius: 999px;
        background: linear-gradient(180deg, var(--modeColor, rgba(255,255,255,0.9)) 0%, transparent 100%);
        transform-origin: top center;
        animation: readDepthModeSway var(--dur, 2.8s) ease-in-out infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-node.storm {
        width: 46px;
        height: 3px;
        border-radius: 999px;
        background: linear-gradient(90deg, transparent 0%, var(--modeColor, rgba(255,255,255,0.95)) 40%, transparent 100%);
        box-shadow: 0 0 18px var(--modeGlow, rgba(255,255,255,0.65));
        transform: rotate(var(--rot, 18deg));
        animation: readDepthModePulse var(--dur, 1.3s) ease-in-out infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-aux {
        position: absolute;
        pointer-events: none;
      }
      #read-depth-page-animation-overlay .page-fx-mode-aux.embers {
        width: var(--size, 8px);
        height: var(--size, 8px);
        border-radius: 3px;
        background: var(--modeColor, rgba(255,255,255,0.9));
        box-shadow: 0 0 14px var(--modeGlow, rgba(255,255,255,0.55));
        animation: readDepthModeRiseSpin var(--dur, 2.1s) linear infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-aux.comets {
        width: 58px;
        height: 2px;
        border-radius: 999px;
        background: linear-gradient(90deg, transparent 0%, var(--modeColor, rgba(255,255,255,0.95)) 60%, transparent 100%);
        box-shadow: 0 0 14px var(--modeGlow, rgba(255,255,255,0.65));
        animation: readDepthModeFlash var(--dur, 1.1s) linear infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-aux.ribbons {
        width: 14px;
        height: 120px;
        border-radius: 999px;
        background: linear-gradient(180deg, var(--modeColor, rgba(255,255,255,0.92)) 0%, transparent 100%);
        filter: blur(2px);
        animation: readDepthModeWaveY var(--dur, 2.8s) ease-in-out infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-aux.veil {
        width: var(--size, 120px);
        height: var(--size, 120px);
        border-radius: 999px;
        background: radial-gradient(circle, var(--modeGlow, rgba(255,255,255,0.45)) 0%, transparent 70%);
        filter: blur(10px);
        animation: readDepthModeExpandFade var(--dur, 4.4s) ease-out infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-aux.glyphs {
        font-size: var(--size, 16px);
        font-weight: 700;
        color: var(--modeColor, rgba(255,255,255,0.95));
        text-shadow: 0 0 14px var(--modeGlow, rgba(255,255,255,0.6));
        animation: readDepthModeFlash var(--dur, 1.6s) linear infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-aux.meteors {
        width: 2px;
        height: 44px;
        border-radius: 999px;
        background: linear-gradient(180deg, var(--modeColor, rgba(255,255,255,0.95)) 0%, transparent 100%);
        box-shadow: 0 0 16px var(--modeGlow, rgba(255,255,255,0.6));
        animation: readDepthModeRiseSpin var(--dur, 1.6s) linear infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-aux.halo {
        width: var(--size, 180px);
        height: var(--size, 180px);
        border-radius: 999px;
        border: 2px dashed var(--modeColor, rgba(255,255,255,0.85));
        box-shadow: 0 0 20px var(--modeGlow, rgba(255,255,255,0.55));
        animation: readDepthModeSpin var(--dur, 9s) linear infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-aux.tide {
        width: 14px;
        height: 14px;
        border-radius: 999px;
        background: var(--modeColor, rgba(255,255,255,0.9));
        box-shadow: 0 0 16px var(--modeGlow, rgba(255,255,255,0.5));
        animation: readDepthModeWaveY var(--dur, 2.2s) ease-in-out infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-aux.vines {
        width: 12px;
        height: 12px;
        border-radius: 999px;
        background: var(--modeColor, rgba(255,255,255,0.92));
        box-shadow: 0 0 14px var(--modeGlow, rgba(255,255,255,0.55));
        animation: readDepthModePulse var(--dur, 1.9s) ease-in-out infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-aux.storm {
        width: 64px;
        height: 2px;
        border-radius: 999px;
        background: linear-gradient(90deg, transparent 0%, var(--modeColor, rgba(255,255,255,0.98)) 50%, transparent 100%);
        box-shadow: 0 0 20px var(--modeGlow, rgba(255,255,255,0.7));
        transform: rotate(var(--rot, 0deg));
        animation: readDepthModeFlash var(--dur, 0.9s) linear infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-scene {
        position: absolute;
        pointer-events: none;
      }
      #read-depth-page-animation-overlay .page-fx-mode-scene.embers {
        width: var(--size, 16px);
        height: var(--size, 16px);
        border-radius: 999px;
        border: 2px solid var(--modeColor, rgba(255,255,255,0.9));
        box-shadow: 0 0 20px var(--modeGlow, rgba(255,255,255,0.6));
        animation: readDepthModeBreath var(--dur, 2.2s) ease-in-out infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-scene.comets {
        width: 88px;
        height: 2px;
        border-radius: 999px;
        background: linear-gradient(90deg, transparent 0%, var(--modeColor, rgba(255,255,255,0.98)) 35%, transparent 100%);
        box-shadow: 0 0 20px var(--modeGlow, rgba(255,255,255,0.72));
        transform: rotate(var(--rot, 0deg));
        animation: readDepthModeDiagonal var(--dur, 1.1s) linear infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-scene.ribbons {
        width: 140px;
        height: 12px;
        border-radius: 999px;
        background: linear-gradient(90deg, transparent 0%, var(--modeColor, rgba(255,255,255,0.95)) 50%, transparent 100%);
        filter: blur(1.5px) saturate(1.35);
        animation: readDepthModeSlide var(--dur, 2.4s) ease-in-out infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-scene.veil {
        width: var(--size, 220px);
        height: var(--size, 220px);
        border-radius: 999px;
        background: radial-gradient(circle, var(--modeGlow, rgba(255,255,255,0.45)) 0%, transparent 68%);
        filter: blur(12px);
        animation: readDepthModeBreath var(--dur, 4.8s) ease-in-out infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-scene.glyphs {
        font-size: var(--size, 22px);
        font-weight: 800;
        color: var(--modeColor, rgba(255,255,255,0.95));
        text-shadow: 0 0 16px var(--modeGlow, rgba(255,255,255,0.72));
        animation: readDepthModeOrbit var(--dur, 4.8s) linear infinite;
        transform-origin: center center;
      }
      #read-depth-page-animation-overlay .page-fx-mode-scene.meteors {
        width: 4px;
        height: 68px;
        border-radius: 999px;
        background: linear-gradient(180deg, var(--modeColor, rgba(255,255,255,0.98)) 0%, transparent 100%);
        box-shadow: 0 0 22px var(--modeGlow, rgba(255,255,255,0.75));
        transform: rotate(var(--rot, 12deg));
        animation: readDepthModeDiagonal var(--dur, 0.95s) linear infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-scene.halo {
        width: var(--size, 230px);
        height: var(--size, 230px);
        border-radius: 999px;
        border: 2px solid var(--modeColor, rgba(255,255,255,0.9));
        box-shadow: 0 0 26px var(--modeGlow, rgba(255,255,255,0.7));
        animation: readDepthModeOrbit var(--dur, 7.8s) linear infinite;
        transform-origin: center center;
      }
      #read-depth-page-animation-overlay .page-fx-mode-scene.tide {
        width: 100%;
        height: 10px;
        background: linear-gradient(90deg, transparent 0%, var(--modeColor, rgba(255,255,255,0.95)) 50%, transparent 100%);
        filter: blur(2px);
        animation: readDepthModeWaveY var(--dur, 2.6s) ease-in-out infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-scene.vines {
        width: 8px;
        height: var(--size, 160px);
        border-radius: 999px;
        background: linear-gradient(180deg, var(--modeColor, rgba(255,255,255,0.95)) 0%, transparent 100%);
        box-shadow: 0 0 18px var(--modeGlow, rgba(255,255,255,0.65));
        transform-origin: top center;
        animation: readDepthModeSway var(--dur, 2.1s) ease-in-out infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-scene.storm {
        width: 110px;
        height: 3px;
        border-radius: 999px;
        background: linear-gradient(90deg, transparent 0%, var(--modeColor, rgba(255,255,255,1)) 45%, transparent 100%);
        box-shadow: 0 0 26px var(--modeGlow, rgba(255,255,255,0.82));
        transform: rotate(var(--rot, 0deg));
        animation: readDepthModeFlash var(--dur, 0.62s) linear infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-edge {
        position: absolute;
        pointer-events: none;
      }
      #read-depth-page-animation-overlay .page-fx-mode-edge.embers {
        width: var(--size, 10px);
        height: var(--size, 10px);
        border-radius: 999px;
        background: var(--modeColor, rgba(255,255,255,0.95));
        box-shadow: 0 0 18px var(--modeGlow, rgba(255,255,255,0.7));
        animation: readDepthModeEdgeTravel var(--dur, 2s) linear infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-edge.comets {
        width: 72px;
        height: 2px;
        border-radius: 999px;
        background: linear-gradient(90deg, transparent 0%, var(--modeColor, rgba(255,255,255,0.98)) 50%, transparent 100%);
        box-shadow: 0 0 18px var(--modeGlow, rgba(255,255,255,0.72));
        transform: rotate(var(--rot, 0deg));
        animation: readDepthModeEdgeTravel var(--dur, 1s) linear infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-edge.ribbons {
        width: 24px;
        height: 72px;
        border-radius: 999px;
        background: linear-gradient(180deg, var(--modeColor, rgba(255,255,255,0.95)) 0%, transparent 100%);
        filter: blur(1.2px);
        animation: readDepthModeEdgeTravel var(--dur, 2.4s) ease-in-out infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-edge.veil {
        width: 160px;
        height: 28px;
        border-radius: 999px;
        background: linear-gradient(90deg, transparent 0%, var(--modeGlow, rgba(255,255,255,0.5)) 50%, transparent 100%);
        filter: blur(6px);
        animation: readDepthModeEdgeTravel var(--dur, 4s) ease-in-out infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-edge.glyphs {
        font-size: var(--size, 16px);
        font-weight: 800;
        color: var(--modeColor, rgba(255,255,255,0.98));
        text-shadow: 0 0 16px var(--modeGlow, rgba(255,255,255,0.8));
        animation: readDepthModeEdgeFlicker var(--dur, 1.4s) linear infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-edge.meteors {
        width: 3px;
        height: 58px;
        border-radius: 999px;
        background: linear-gradient(180deg, var(--modeColor, rgba(255,255,255,1)) 0%, transparent 100%);
        box-shadow: 0 0 20px var(--modeGlow, rgba(255,255,255,0.8));
        transform: rotate(var(--rot, 10deg));
        animation: readDepthModeEdgeTravel var(--dur, 0.9s) linear infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-edge.halo {
        width: var(--size, 26px);
        height: var(--size, 26px);
        border-radius: 999px;
        border: 2px solid var(--modeColor, rgba(255,255,255,0.95));
        box-shadow: 0 0 20px var(--modeGlow, rgba(255,255,255,0.8));
        animation: readDepthModeBreath var(--dur, 2.6s) ease-in-out infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-edge.tide {
        width: 90px;
        height: 4px;
        border-radius: 999px;
        background: linear-gradient(90deg, transparent 0%, var(--modeColor, rgba(255,255,255,0.98)) 50%, transparent 100%);
        filter: blur(1px);
        animation: readDepthModeWaveY var(--dur, 1.8s) ease-in-out infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-edge.vines {
        width: 6px;
        height: var(--size, 96px);
        border-radius: 999px;
        background: linear-gradient(180deg, var(--modeColor, rgba(255,255,255,0.95)) 0%, transparent 100%);
        box-shadow: 0 0 14px var(--modeGlow, rgba(255,255,255,0.65));
        transform-origin: top center;
        animation: readDepthModeSway var(--dur, 1.9s) ease-in-out infinite;
      }
      #read-depth-page-animation-overlay .page-fx-mode-edge.storm {
        width: 120px;
        height: 3px;
        border-radius: 999px;
        background: linear-gradient(90deg, transparent 0%, var(--modeColor, rgba(255,255,255,1)) 45%, transparent 100%);
        box-shadow: 0 0 26px var(--modeGlow, rgba(255,255,255,0.86));
        transform: rotate(var(--rot, 0deg));
        animation: readDepthModeEdgeFlicker var(--dur, 0.5s) linear infinite;
      }
      #read-depth-page-animation-panel .page-fx-title {
        font-size: 11px;
        font-weight: 800;
        margin-bottom: 6px;
        color: rgba(255,255,255,0.96);
      }
      #read-depth-page-animation-panel .page-fx-summary {
        font-size: 10px;
        color: rgba(255,255,255,0.82);
        margin-bottom: 8px;
        line-height: 1.4;
      }
      #read-depth-page-animation-panel .page-fx-list {
        display: grid;
        gap: 6px;
      }
      #read-depth-page-animation-panel .page-fx-card {
        border: 1px solid rgba(255,255,255,0.14);
        border-radius: 10px;
        background: rgba(255,255,255,0.06);
        padding: 8px;
      }
      #read-depth-page-animation-panel .page-fx-card.current {
        border-color: rgba(255,255,255,0.34);
        background: rgba(255,255,255,0.12);
      }
      #read-depth-page-animation-panel .page-fx-card-head {
        display: flex;
        justify-content: space-between;
        gap: 8px;
        font-size: 10px;
        font-weight: 800;
        color: rgba(255,255,255,0.95);
      }
      #read-depth-page-animation-panel .page-fx-meta {
        margin-top: 4px;
        font-size: 10px;
        color: rgba(255,255,255,0.72);
      }
      #read-depth-page-animation-panel .page-fx-button {
        margin-top: 6px;
        width: 100%;
        border-radius: 8px;
        border: 1px solid rgba(255,255,255,0.22);
        background: rgba(255,255,255,0.14);
        color: #ffffff;
        padding: 6px 8px;
        font-size: 10px;
        font-weight: 800;
        cursor: pointer;
      }
      #read-depth-page-animation-panel .page-fx-button:disabled {
        cursor: not-allowed;
        opacity: 0.55;
      }
    `;

    document.documentElement.appendChild(style);
  }

  function createPageAnimationsView({ storageArea, storageKey, getCurrentPageKey, getCurrentUrl, petGame }) {
    let panelElement = null;
    let summaryElement = null;
    let listElement = null;
    let overlayElement = null;

    function ensureOverlay() {
      if (overlayElement) {
        return;
      }

      const overlay = document.createElement("div");
      overlay.id = "read-depth-page-animation-overlay";
      overlay.style.display = "none";
      document.documentElement.appendChild(overlay);
      overlayElement = overlay;
    }

    function getCurrentEntry(storedDecorations) {
      const pageKey = getCurrentPageKey();
      return pageKey ? storedDecorations[pageKey] || null : null;
    }

    function clearOverlay() {
      if (!overlayElement) {
        return;
      }

      overlayElement.replaceChildren();
      overlayElement.style.display = "none";
    }

    function renderModeSignature(decoration, intensity) {
      if (!overlayElement || !decoration) {
        return;
      }

      const mode = decoration.mode;
      const countByMode = {
        embers: 40,
        comets: 26,
        ribbons: 18,
        veil: 12,
        glyphs: 22,
        meteors: 34,
        halo: 10,
        tide: 12,
        vines: 16,
        storm: 44
      };
      const glyphChars = ["✦", "✧", "✶", "✹", "✺", "❈"];
      const count = countByMode[mode] || 18;

      for (let index = 0; index < count; index += 1) {
        const node = document.createElement("span");
        node.className = `page-fx-mode-node ${mode}`;
        node.style.setProperty("--modeColor", decoration.accent);
        node.style.setProperty("--modeGlow", decoration.glow);

        if (mode === "embers") {
          node.style.left = `${(index * 7 + 5) % 100}%`;
          node.style.top = `${92 + (index % 8)}%`;
          node.style.setProperty("--size", `${4 + (index % 5)}px`);
          node.style.setProperty("--dur", `${1.8 + (index % 6) * 0.26}s`);
        } else if (mode === "comets") {
          node.style.left = `${(index * 13 + 7) % 100}%`;
          node.style.top = `${(index * 11 + 3) % 100}%`;
          node.style.transform = `rotate(${(index * 17) % 360}deg)`;
          node.style.setProperty("--dur", `${1.4 + (index % 5) * 0.18}s`);
        } else if (mode === "ribbons") {
          node.style.left = `${(index * 9 + 4) % 100}%`;
          node.style.top = `${(index % 2 === 0 ? 6 : 94)}%`;
          node.style.setProperty("--dur", `${2.4 + (index % 6) * 0.22}s`);
        } else if (mode === "veil") {
          node.style.left = `${(index * 9 + 2) % 100}%`;
          node.style.top = `${12 + (index * 7) % 76}%`;
          node.style.opacity = `${0.24 + intensity * 0.8}`;
          node.style.setProperty("--dur", `${4 + (index % 5) * 0.45}s`);
        } else if (mode === "glyphs") {
          node.textContent = glyphChars[index % glyphChars.length];
          node.style.left = `${(index * 17 + 8) % 100}%`;
          node.style.top = `${(index * 13 + 5) % 100}%`;
          node.style.setProperty("--size", `${11 + (index % 5)}px`);
          node.style.setProperty("--dur", `${1.7 + (index % 7) * 0.2}s`);
        } else if (mode === "meteors") {
          node.style.left = `${(index * 11 + 6) % 100}%`;
          node.style.top = `${(index % 3) * 18}%`;
          node.style.setProperty("--dur", `${1.5 + (index % 6) * 0.18}s`);
        } else if (mode === "halo") {
          node.style.left = `${(index * 37) % 100}%`;
          node.style.top = `${(index * 23) % 100}%`;
          node.style.setProperty("--size", `${80 + (index % 5) * 24}px`);
          node.style.setProperty("--dur", `${2.5 + (index % 6) * 0.35}s`);
        } else if (mode === "tide") {
          node.style.left = "0%";
          node.style.top = `${(index * 9 + 4) % 100}%`;
          node.style.opacity = `${0.2 + (index % 4) * 0.14}`;
          node.style.setProperty("--dur", `${2.2 + (index % 5) * 0.28}s`);
        } else if (mode === "vines") {
          node.style.left = `${(index * 9 + 3) % 100}%`;
          node.style.top = "0%";
          node.style.setProperty("--size", `${84 + (index % 5) * 24}px`);
          node.style.setProperty("--dur", `${2.2 + (index % 6) * 0.26}s`);
        } else if (mode === "storm") {
          node.style.left = `${(index * 7 + 2) % 100}%`;
          node.style.top = `${(index * 19 + 6) % 100}%`;
          node.style.setProperty("--rot", `${-40 + (index % 9) * 10}deg`);
          node.style.setProperty("--dur", `${0.9 + (index % 5) * 0.14}s`);
        } else {
          node.style.left = `${(index * 13) % 100}%`;
          node.style.top = `${(index * 9) % 100}%`;
        }

        overlayElement.appendChild(node);
      }
    }

    function renderModeOverdrive(decoration, intensity) {
      if (!overlayElement || !decoration) {
        return;
      }

      const mode = decoration.mode;
      const countByMode = {
        embers: 54,
        comets: 30,
        ribbons: 30,
        veil: 24,
        glyphs: 36,
        meteors: 48,
        halo: 14,
        tide: 40,
        vines: 36,
        storm: 62
      };
      const auxGlyphChars = ["◇", "◆", "▣", "✣", "✤", "✺"];
      const count = countByMode[mode] || 24;

      for (let index = 0; index < count; index += 1) {
        const node = document.createElement("span");
        node.className = `page-fx-mode-aux ${mode}`;
        node.style.setProperty("--modeColor", decoration.accent);
        node.style.setProperty("--modeGlow", decoration.glow);

        if (mode === "embers") {
          node.style.left = `${(index * 9 + 4) % 100}%`;
          node.style.top = `${94 + (index % 6)}%`;
          node.style.setProperty("--size", `${5 + (index % 6)}px`);
          node.style.setProperty("--dur", `${1.3 + (index % 6) * 0.18}s`);
        } else if (mode === "comets") {
          const edgeType = index % 4;
          if (edgeType === 0) {
            node.style.left = `${(index * 13 + 7) % 100}%`;
            node.style.top = "1%";
          } else if (edgeType === 1) {
            node.style.left = "99%";
            node.style.top = `${(index * 11 + 5) % 100}%`;
          } else if (edgeType === 2) {
            node.style.left = `${(index * 17 + 3) % 100}%`;
            node.style.top = "99%";
          } else {
            node.style.left = "1%";
            node.style.top = `${(index * 19 + 1) % 100}%`;
          }
          node.style.transform = `rotate(${(index * 23) % 360}deg)`;
          node.style.setProperty("--dur", `${0.8 + (index % 5) * 0.12}s`);
        } else if (mode === "ribbons") {
          node.style.left = `${(index * 7 + 2) % 100}%`;
          node.style.top = `${index % 2 === 0 ? 2 : 98}%`;
          node.style.setProperty("--dur", `${2 + (index % 6) * 0.22}s`);
        } else if (mode === "veil") {
          node.style.left = `${(index * 11 + 5) % 100}%`;
          node.style.top = `${(index * 13 + 9) % 100}%`;
          node.style.setProperty("--size", `${90 + (index % 5) * 30}px`);
          node.style.setProperty("--dur", `${3.4 + (index % 6) * 0.3}s`);
          node.style.opacity = `${0.16 + intensity * 0.65}`;
        } else if (mode === "glyphs") {
          node.textContent = auxGlyphChars[index % auxGlyphChars.length];
          node.style.left = `${(index * 11 + 7) % 100}%`;
          node.style.top = `${(index * 17 + 2) % 100}%`;
          node.style.setProperty("--size", `${13 + (index % 4)}px`);
          node.style.setProperty("--dur", `${1 + (index % 6) * 0.16}s`);
        } else if (mode === "meteors") {
          node.style.left = `${(index * 7 + 8) % 100}%`;
          node.style.top = `${(index % 4) * 14}%`;
          node.style.transform = `rotate(${8 + (index % 6) * 6}deg)`;
          node.style.setProperty("--dur", `${1 + (index % 7) * 0.14}s`);
        } else if (mode === "halo") {
          const ringIndex = index % 3;
          node.style.left = `${(index * 29 + ringIndex * 17) % 100}%`;
          node.style.top = `${(index * 31 + ringIndex * 23) % 100}%`;
          node.style.setProperty("--size", `${140 + ringIndex * 52 + (index % 4) * 14}px`);
          node.style.setProperty("--dur", `${6 + (index % 5) * 0.55}s`);
        } else if (mode === "tide") {
          node.style.left = `${(index * 9 + 3) % 100}%`;
          node.style.top = `${(index * 5 + 10) % 100}%`;
          node.style.setProperty("--dur", `${1.7 + (index % 6) * 0.18}s`);
        } else if (mode === "vines") {
          node.style.left = `${(index * 9 + 2) % 100}%`;
          node.style.top = `${8 + (index * 7) % 84}%`;
          node.style.setProperty("--dur", `${1.4 + (index % 6) * 0.2}s`);
        } else if (mode === "storm") {
          node.style.left = `${(index * 5 + 4) % 100}%`;
          node.style.top = `${(index * 13 + 6) % 100}%`;
          node.style.setProperty("--rot", `${-65 + (index % 14) * 10}deg`);
          node.style.setProperty("--dur", `${0.55 + (index % 5) * 0.08}s`);
        } else {
          node.style.left = `${(index * 13) % 100}%`;
          node.style.top = `${(index * 9) % 100}%`;
        }

        overlayElement.appendChild(node);
      }
    }

    function renderModeScene(decoration, intensity) {
      if (!overlayElement || !decoration) {
        return;
      }

      const mode = decoration.mode;
      const counts = {
        embers: 24,
        comets: 26,
        ribbons: 22,
        veil: 16,
        glyphs: 18,
        meteors: 30,
        halo: 12,
        tide: 18,
        vines: 20,
        storm: 36
      };
      const sceneGlyphs = ["⟡", "✴", "✦", "✧", "✶", "❈"];
      const count = counts[mode] || 16;

      for (let index = 0; index < count; index += 1) {
        const node = document.createElement("span");
        node.className = `page-fx-mode-scene ${mode}`;
        node.style.setProperty("--modeColor", decoration.accent);
        node.style.setProperty("--modeGlow", decoration.glow);

        if (mode === "embers") {
          node.style.left = `${(index * 11 + 6) % 100}%`;
          node.style.top = `${86 + (index % 12)}%`;
          node.style.setProperty("--size", `${10 + (index % 6)}px`);
          node.style.setProperty("--dur", `${1.4 + (index % 5) * 0.18}s`);
        } else if (mode === "comets") {
          const side = index % 4;
          node.style.setProperty("--dur", `${0.7 + (index % 4) * 0.1}s`);
          node.style.setProperty("--rot", `${-55 + (index % 10) * 12}deg`);
          if (side === 0) {
            node.style.left = `${(index * 9 + 4) % 100}%`;
            node.style.top = "2%";
          } else if (side === 1) {
            node.style.left = "98%";
            node.style.top = `${(index * 11 + 7) % 100}%`;
          } else if (side === 2) {
            node.style.left = `${(index * 13 + 2) % 100}%`;
            node.style.top = "98%";
          } else {
            node.style.left = "2%";
            node.style.top = `${(index * 15 + 9) % 100}%`;
          }
        } else if (mode === "ribbons") {
          node.style.left = `${(index * 7 + 3) % 100}%`;
          node.style.top = `${index % 2 === 0 ? 10 : 90}%`;
          node.style.setProperty("--dur", `${1.7 + (index % 6) * 0.2}s`);
        } else if (mode === "veil") {
          node.style.left = `${(index * 17 + 5) % 100}%`;
          node.style.top = `${(index * 13 + 7) % 100}%`;
          node.style.setProperty("--size", `${150 + (index % 4) * 40}px`);
          node.style.setProperty("--dur", `${3.6 + (index % 5) * 0.3}s`);
          node.style.opacity = `${0.14 + intensity * 0.52}`;
        } else if (mode === "glyphs") {
          node.textContent = sceneGlyphs[index % sceneGlyphs.length];
          node.style.left = "50%";
          node.style.top = "50%";
          node.style.setProperty("--radius", `${34 + (index % 6) * 18}px`);
          node.style.setProperty("--size", `${16 + (index % 5)}px`);
          node.style.setProperty("--dur", `${3.2 + (index % 6) * 0.4}s`);
          node.style.animationDelay = `${(index * 0.11) % 1.8}s`;
        } else if (mode === "meteors") {
          node.style.left = `${(index * 7 + 4) % 100}%`;
          node.style.top = `${(index % 5) * 12}%`;
          node.style.setProperty("--rot", `${8 + (index % 6) * 7}deg`);
          node.style.setProperty("--dur", `${0.62 + (index % 5) * 0.1}s`);
        } else if (mode === "halo") {
          node.style.left = "50%";
          node.style.top = "50%";
          node.style.setProperty("--size", `${170 + (index % 6) * 26}px`);
          node.style.setProperty("--radius", `${20 + (index % 5) * 12}px`);
          node.style.setProperty("--dur", `${5.2 + (index % 6) * 0.45}s`);
          node.style.animationDelay = `${(index * 0.13) % 2.2}s`;
        } else if (mode === "tide") {
          node.style.left = "0%";
          node.style.top = `${(index * 6 + 10) % 100}%`;
          node.style.setProperty("--dur", `${1.5 + (index % 6) * 0.16}s`);
        } else if (mode === "vines") {
          node.style.left = `${(index * 9 + 5) % 100}%`;
          node.style.top = "0%";
          node.style.setProperty("--size", `${112 + (index % 5) * 22}px`);
          node.style.setProperty("--dur", `${1.4 + (index % 6) * 0.16}s`);
        } else if (mode === "storm") {
          node.style.left = `${(index * 5 + 3) % 100}%`;
          node.style.top = `${(index * 11 + 8) % 100}%`;
          node.style.setProperty("--rot", `${-72 + (index % 16) * 9}deg`);
          node.style.setProperty("--dur", `${0.4 + (index % 5) * 0.08}s`);
        }

        overlayElement.appendChild(node);
      }
    }

    function renderModeEdgeSignature(decoration, intensity) {
      if (!overlayElement || !decoration) {
        return;
      }

      const mode = decoration.mode;
      const edgeCounts = {
        embers: 56,
        comets: 42,
        ribbons: 40,
        veil: 32,
        glyphs: 38,
        meteors: 48,
        halo: 34,
        tide: 44,
        vines: 40,
        storm: 62
      };
      const edgeGlyphs = ["✦", "✶", "✷", "✹", "❈", "⟡"];
      const count = edgeCounts[mode] || 30;

      for (let index = 0; index < count; index += 1) {
        const node = document.createElement("span");
        node.className = `page-fx-mode-edge ${mode}`;
        node.style.setProperty("--modeColor", decoration.accent);
        node.style.setProperty("--modeGlow", decoration.glow);

        const edgeType = index % 4;
        if (edgeType === 0) {
          node.style.left = `${(index * 9 + 4) % 100}%`;
          node.style.top = "1%";
          node.style.setProperty("--ex", `${-20 + (index % 7) * 6}px`);
          node.style.setProperty("--ey", `${10 + (index % 6) * 5}px`);
        } else if (edgeType === 1) {
          node.style.left = "99%";
          node.style.top = `${(index * 11 + 6) % 100}%`;
          node.style.setProperty("--ex", `${-10 - (index % 6) * 6}px`);
          node.style.setProperty("--ey", `${-18 + (index % 7) * 6}px`);
        } else if (edgeType === 2) {
          node.style.left = `${(index * 13 + 2) % 100}%`;
          node.style.top = "99%";
          node.style.setProperty("--ex", `${-16 + (index % 8) * 5}px`);
          node.style.setProperty("--ey", `${-10 - (index % 6) * 6}px`);
        } else {
          node.style.left = "1%";
          node.style.top = `${(index * 15 + 8) % 100}%`;
          node.style.setProperty("--ex", `${10 + (index % 6) * 6}px`);
          node.style.setProperty("--ey", `${-16 + (index % 8) * 5}px`);
        }

        if (mode === "embers") {
          node.style.setProperty("--size", `${7 + (index % 6)}px`);
          node.style.setProperty("--dur", `${1.2 + (index % 6) * 0.14}s`);
        } else if (mode === "comets") {
          node.style.setProperty("--rot", `${-60 + (index % 12) * 10}deg`);
          node.style.setProperty("--dur", `${0.7 + (index % 5) * 0.1}s`);
        } else if (mode === "ribbons") {
          node.style.setProperty("--dur", `${1.6 + (index % 6) * 0.18}s`);
        } else if (mode === "veil") {
          node.style.setProperty("--dur", `${2.8 + (index % 5) * 0.22}s`);
          node.style.opacity = `${0.2 + intensity * 0.45}`;
        } else if (mode === "glyphs") {
          node.textContent = edgeGlyphs[index % edgeGlyphs.length];
          node.style.setProperty("--size", `${13 + (index % 4)}px`);
          node.style.setProperty("--dur", `${0.9 + (index % 6) * 0.14}s`);
        } else if (mode === "meteors") {
          node.style.setProperty("--rot", `${8 + (index % 8) * 7}deg`);
          node.style.setProperty("--dur", `${0.62 + (index % 5) * 0.08}s`);
        } else if (mode === "halo") {
          node.style.setProperty("--size", `${18 + (index % 6) * 3}px`);
          node.style.setProperty("--dur", `${1.8 + (index % 6) * 0.2}s`);
        } else if (mode === "tide") {
          node.style.setProperty("--dur", `${1.3 + (index % 5) * 0.14}s`);
        } else if (mode === "vines") {
          node.style.setProperty("--size", `${72 + (index % 6) * 11}px`);
          node.style.setProperty("--dur", `${1.4 + (index % 6) * 0.16}s`);
        } else if (mode === "storm") {
          node.style.setProperty("--rot", `${-75 + (index % 18) * 8}deg`);
          node.style.setProperty("--dur", `${0.35 + (index % 6) * 0.06}s`);
        }

        overlayElement.appendChild(node);
      }
    }

    function renderOverlayForDecoration(entry) {
      ensureOverlay();
      if (!overlayElement) {
        return;
      }

      overlayElement.replaceChildren();
      if (!entry) {
        overlayElement.style.display = "none";
        return;
      }

      const decoration = PAGE_ANIMATION_CATALOG.find((item) => item.id === entry.id);
      if (!decoration) {
        overlayElement.style.display = "none";
        return;
      }

      overlayElement.style.display = "block";
      const intensity = 0.2 + (Math.min(PAGE_ANIMATION_CATALOG.length, PAGE_ANIMATION_CATALOG.indexOf(decoration) + 1) / PAGE_ANIMATION_CATALOG.length) * 0.38;

      const badge = document.createElement("div");
      badge.className = "page-fx-badge";
      badge.textContent = `Page FX: ${decoration.name}`;
      badge.style.setProperty("--badgeGlow", decoration.glow);
      overlayElement.appendChild(badge);

      const bandGradients = {
        top: `linear-gradient(180deg, ${decoration.glow} 0%, transparent 100%)`,
        bottom: `linear-gradient(0deg, ${decoration.glow} 0%, transparent 100%)`,
        left: `linear-gradient(90deg, ${decoration.glow} 0%, transparent 100%)`,
        right: `linear-gradient(270deg, ${decoration.glow} 0%, transparent 100%)`
      };

      for (const side of ["top", "bottom", "left", "right"]) {
        const band = document.createElement("div");
        band.className = `page-fx-band ${side}`;
        band.style.background = bandGradients[side];
        band.style.opacity = `${Math.min(0.96, 0.48 + intensity)}`;
        overlayElement.appendChild(band);
      }

      const corners = [
        { top: "-60px", left: "-60px" },
        { top: "-60px", right: "-60px" },
        { bottom: "-60px", left: "-60px" },
        { bottom: "-60px", right: "-60px" }
      ];
      for (const cornerPos of corners) {
        const corner = document.createElement("div");
        corner.className = "page-fx-corner";
        Object.assign(corner.style, cornerPos, {
          background: `radial-gradient(circle, ${decoration.glow} 0%, transparent 72%)`,
          opacity: `${0.22 + intensity}`
        });
        overlayElement.appendChild(corner);
      }

      const sweep = document.createElement("div");
      sweep.className = "page-fx-sweep";
      sweep.style.background = `linear-gradient(90deg, transparent 0%, ${decoration.accent} 50%, transparent 100%)`;
      sweep.style.setProperty("--sweepDur", `${8 - intensity * 6}s`);
      overlayElement.appendChild(sweep);

      renderModeSignature(decoration, intensity);
      renderModeOverdrive(decoration, intensity);
      renderModeScene(decoration, intensity);
      renderModeEdgeSignature(decoration, intensity);

      const particleCount = decoration.mode === "storm"
        ? 120
        : decoration.mode === "meteors"
          ? 96
          : 72 + Math.round(intensity * 64);
      for (let index = 0; index < particleCount; index += 1) {
        const particle = document.createElement("span");
        particle.className = "page-fx-particle";
        const edgeType = index % 4;
        if (edgeType === 0) {
          particle.style.left = `${(index * 11) % 100}%`;
          particle.style.top = "2%";
        } else if (edgeType === 1) {
          particle.style.left = "98%";
          particle.style.top = `${(index * 13) % 100}%`;
        } else if (edgeType === 2) {
          particle.style.left = `${(index * 17) % 100}%`;
          particle.style.top = "98%";
        } else {
          particle.style.left = "2%";
          particle.style.top = `${(index * 19) % 100}%`;
        }

        particle.style.setProperty("--size", `${3 + (index % 4)}px`);
        particle.style.setProperty("--color", decoration.accent);
        particle.style.setProperty("--glow", decoration.glow);
        particle.style.setProperty("--opacity", `${0.72 + (index % 5) * 0.05}`);
        particle.style.setProperty("--dur", `${3 + (index % 8) * 0.35}s`);
        particle.style.setProperty("--delay", `${(index * 0.13) % 2.4}s`);
        const dx = -34 + ((index * 7) % 68);
        const dy = -34 + ((index * 9) % 68);
        particle.style.setProperty("--dx", `${dx}px`);
        particle.style.setProperty("--dy", `${dy}px`);
        overlayElement.appendChild(particle);
      }

      const sparkCount = 26 + Math.round(intensity * 56);
      for (let index = 0; index < sparkCount; index += 1) {
        const spark = document.createElement("span");
        spark.className = "page-fx-spark";
        const edgeType = index % 4;
        if (edgeType === 0) {
          spark.style.left = `${(index * 9 + 5) % 100}%`;
          spark.style.top = "1%";
        } else if (edgeType === 1) {
          spark.style.left = "99%";
          spark.style.top = `${(index * 7 + 8) % 100}%`;
        } else if (edgeType === 2) {
          spark.style.left = `${(index * 5 + 12) % 100}%`;
          spark.style.top = "99%";
        } else {
          spark.style.left = "1%";
          spark.style.top = `${(index * 11 + 3) % 100}%`;
        }

        spark.style.setProperty("--size", `${2 + (index % 3)}px`);
        spark.style.setProperty("--color", decoration.accent);
        spark.style.setProperty("--glow", decoration.glow);
        spark.style.setProperty("--dur", `${1.8 + (index % 7) * 0.28}s`);
        spark.style.setProperty("--delay", `${(index * 0.09) % 2.1}s`);
        overlayElement.appendChild(spark);
      }

      const borderOrbCount = 54 + Math.round(intensity * 70);
      for (let index = 0; index < borderOrbCount; index += 1) {
        const orb = document.createElement("span");
        orb.className = "page-fx-border-orb";

        const edgeType = index % 4;
        if (edgeType === 0) {
          orb.style.left = `${(index * 7 + 3) % 100}%`;
          orb.style.top = "0%";
          orb.style.transform = "translate(-50%, -36%)";
        } else if (edgeType === 1) {
          orb.style.left = "100%";
          orb.style.top = `${(index * 9 + 6) % 100}%`;
          orb.style.transform = "translate(36%, -50%)";
        } else if (edgeType === 2) {
          orb.style.left = `${(index * 11 + 9) % 100}%`;
          orb.style.top = "100%";
          orb.style.transform = "translate(-50%, 36%)";
        } else {
          orb.style.left = "0%";
          orb.style.top = `${(index * 13 + 12) % 100}%`;
          orb.style.transform = "translate(-36%, -50%)";
        }

        orb.style.setProperty("--size", `${9 + (index % 8)}px`);
        orb.style.setProperty("--color", decoration.accent);
        orb.style.setProperty("--glow", decoration.glow);
        orb.style.setProperty("--dur", `${2.4 + (index % 7) * 0.32}s`);
        orb.style.setProperty("--delay", `${(index * 0.07) % 1.9}s`);
        orb.style.setProperty("--opacity", `${0.72 + (index % 5) * 0.05}`);

        overlayElement.appendChild(orb);
      }
    }

    async function purchaseDecoration(decoration) {
      if (!petGame || typeof petGame.getState !== "function" || typeof petGame.spendGold !== "function") {
        return;
      }

      const state = petGame.getState();
      if ((state.level || 1) < decoration.unlockLevel) {
        return;
      }

      const didSpend = await petGame.spendGold(decoration.cost);
      if (!didSpend) {
        await refresh();
        return;
      }

      const pageKey = getCurrentPageKey();
      if (!pageKey) {
        await refresh();
        return;
      }

      const result = await storageArea.get([storageKey]);
      const storedDecorations = result[storageKey] && typeof result[storageKey] === "object"
        ? { ...result[storageKey] }
        : {};

      storedDecorations[pageKey] = {
        id: decoration.id,
        name: decoration.name,
        url: getCurrentUrl(),
        purchasedAt: new Date().toISOString()
      };

      await storageArea.set({
        [storageKey]: storedDecorations
      });

      await refresh();
    }

    async function refresh() {
      ensureOverlay();
      if (!panelElement || !summaryElement || !listElement) {
        return;
      }

      const result = await storageArea.get([storageKey]);
      const storedDecorations = result[storageKey] && typeof result[storageKey] === "object"
        ? result[storageKey]
        : {};
      const currentEntry = getCurrentEntry(storedDecorations);
      const currentEffect = currentEntry
        ? PAGE_ANIMATION_CATALOG.find((item) => item.id === currentEntry.id) || null
        : null;
      const petState = petGame && typeof petGame.getState === "function"
        ? petGame.getState()
        : { level: 1, gold: 0 };

      summaryElement.textContent = currentEffect
        ? `Gold: ${petState.gold || 0} | Level: ${petState.level || 1} | Current page effect: ${currentEffect.name}`
        : `Gold: ${petState.gold || 0} | Level: ${petState.level || 1} | No effect purchased for this page`;

      listElement.replaceChildren();
      for (const decoration of PAGE_ANIMATION_CATALOG) {
        const card = document.createElement("div");
        const isCurrent = currentEffect && currentEffect.id === decoration.id;
        card.className = `page-fx-card${isCurrent ? " current" : ""}`;

        const head = document.createElement("div");
        head.className = "page-fx-card-head";
        const name = document.createElement("span");
        name.textContent = decoration.name;
        const cost = document.createElement("span");
        cost.textContent = `${decoration.cost}g`;
        head.appendChild(name);
        head.appendChild(cost);

        const meta = document.createElement("div");
        meta.className = "page-fx-meta";
        meta.textContent = `Unlock Lvl ${decoration.unlockLevel} • Edge animation`;

        const button = document.createElement("button");
        button.type = "button";
        button.className = "page-fx-button";
        const isUnlocked = (petState.level || 1) >= decoration.unlockLevel;
        button.disabled = !isUnlocked || isCurrent;
        button.textContent = isCurrent
          ? "Applied to this page"
          : isUnlocked
            ? `Apply to this page for ${decoration.cost}g`
            : `Unlocks at Level ${decoration.unlockLevel}`;
        button.addEventListener("click", () => {
          void purchaseDecoration(decoration);
        });

        card.appendChild(head);
        card.appendChild(meta);
        card.appendChild(button);
        listElement.appendChild(card);
      }

      renderOverlayForDecoration(currentEntry);
    }

    function attach(parentElement) {
      ensurePageAnimationStyles();
      ensureOverlay();
      if (panelElement) {
        return;
      }

      const panel = document.createElement("div");
      panel.id = "read-depth-page-animation-panel";
      const title = document.createElement("div");
      title.className = "page-fx-title";
      title.textContent = "Page FX";
      const summary = document.createElement("div");
      summary.className = "page-fx-summary";
      const list = document.createElement("div");
      list.className = "page-fx-list";

      panel.appendChild(title);
      panel.appendChild(summary);
      panel.appendChild(list);
      parentElement.appendChild(panel);

      panelElement = panel;
      summaryElement = summary;
      listElement = list;

      void refresh();
    }

    function detach() {
      if (panelElement) {
        panelElement.remove();
      }
      panelElement = null;
      summaryElement = null;
      listElement = null;
      clearOverlay();
    }

    return {
      attach,
      detach,
      refresh
    };
  }

  window.ReadDepthPageAnimationsView = {
    createPageAnimationsView
  };
})();