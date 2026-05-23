// ================================
// draw.js — All Drawing Functions
// This file handles dots and lines
// ================================

// Finger joint connections (pairs of landmark indices)
const CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 4],          // Thumb
  [0, 5], [5, 6], [6, 7], [7, 8],          // Index finger
  [5, 9], [9, 10], [10, 11], [11, 12],     // Middle finger
  [9, 13], [13, 14], [14, 15], [15, 16],   // Ring finger
  [13, 17], [17, 18], [18, 19], [19, 20],  // Pinky
  [0, 17]                                   // Palm edge
];

// Fingertip landmark indices
const TIPS = [4, 8, 12, 16, 20];

// ----------------------------
// Draw all lines between joints
// ----------------------------
function drawLines(ctx, landmarks, W, H) {
  ctx.strokeStyle = CONFIG.colors.line;
  ctx.lineWidth   = CONFIG.sizes.lineWidth;

  for (const [a, b] of CONNECTIONS) {
    const p1 = landmarks[a];
    const p2 = landmarks[b];

    ctx.beginPath();
    ctx.moveTo(p1.x * W, p1.y * H);
    ctx.lineTo(p2.x * W, p2.y * H);
    ctx.stroke();
  }
}

// ----------------------------
// Draw all 21 landmark dots
// ----------------------------
function drawDots(ctx, landmarks, W, H) {
  for (let i = 0; i < landmarks.length; i++) {
    const lm    = landmarks[i];
    const x     = lm.x * W;
    const y     = lm.y * H;
    const isTip = TIPS.includes(i);

    // Glow effect on fingertips
    if (isTip) {
      ctx.beginPath();
      ctx.arc(x, y, CONFIG.sizes.tipGlow, 0, Math.PI * 2);
      ctx.fillStyle = CONFIG.colors.tipGlow;
      ctx.fill();
    }

    // Main dot
    ctx.beginPath();
    ctx.arc(x, y, isTip ? CONFIG.sizes.tipRadius : CONFIG.sizes.jointRadius, 0, Math.PI * 2);
    ctx.fillStyle = isTip ? CONFIG.colors.tipDot : CONFIG.colors.jointDot;
    ctx.fill();
  }
}

// ----------------------------
// Draw wrist label
// ----------------------------
function drawLabel(ctx, landmarks, W, H) {
  const wrist = landmarks[0];
  ctx.fillStyle = CONFIG.colors.label;
  ctx.font      = '11px Share Tech Mono';
  ctx.fillText('✋ wrist', wrist.x * W + 10, wrist.y * H);
}

// ----------------------------
// Main: draw one full hand
// ----------------------------
function drawHand(ctx, landmarks, W, H) {
  drawLines(ctx, landmarks, W, H);
  drawDots(ctx, landmarks, W, H);
  drawLabel(ctx, landmarks, W, H);
}
