// ================================
// config.js — All Settings Here
// Change values to customize easily
// ================================

const CONFIG = {

  // --- Camera ---
  camera: {
    width: 640,
    height: 480
  },

  // --- MediaPipe Model ---
  model: {
    maxNumHands: 2,          // 1 or 2
    modelComplexity: 0,      // 0 = fast/lite, 1 = accurate
    minDetectionConfidence: 0.7,  // 0.0 to 1.0
    minTrackingConfidence: 0.5    // 0.0 to 1.0
  },

  // --- Drawing Colors ---
  colors: {
    jointDot:   '#8d18e6',    // normal joint dots
    tipDot:     '#5bcb15',    // fingertip dots
    tipGlow:    '#3a0ed533',  // glow around fingertips
    line:       '#f17d3555',  // connecting lines
    label:      '#ebee1ecc'   // wrist label text
  },

  // --- Drawing Sizes ---
  sizes: {
    jointRadius: 4,   // size of joint dots
    tipRadius:   7,   // size of fingertip dots
    tipGlow:     12,  // size of glow circle
    lineWidth:   2    // thickness of lines
  }

};
