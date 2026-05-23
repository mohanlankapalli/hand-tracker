// ================================
// main.js — App Entry Point
// Camera setup + MediaPipe init
// ================================

const video     = document.getElementById('video');
const canvas    = document.getElementById('canvas');
const ctx       = canvas.getContext('2d');
const statusEl  = document.getElementById('status');
const handCount = document.getElementById('handCount');

// ----------------------------
// Update status message
// ----------------------------
function setStatus(message) {
  statusEl.innerHTML = `<span class="dot"></span> <span>${message}</span>`;
}

// ----------------------------
// Called every frame by MediaPipe
// results = what the model detected
// ----------------------------
function onResults(results) {

  // Match canvas size to video
  canvas.width  = video.videoWidth  || CONFIG.camera.width;
  canvas.height = video.videoHeight || CONFIG.camera.height;

  // Clear previous frame
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const detected = results.multiHandLandmarks || [];

  // Update hand count display
  handCount.textContent = detected.length;

  // Update status text
  if (detected.length > 0) {
    setStatus(`${detected.length} hand${detected.length > 1 ? 's' : ''} detected ✅`);
  } else {
    setStatus('Show your hand to the camera 🖐️');
  }

  // Draw each detected hand
  for (const landmarks of detected) {
    drawHand(ctx, landmarks, canvas.width, canvas.height);
  }
}

// ----------------------------
// Set up MediaPipe Hands model
// ----------------------------
const hands = new Hands({
  locateFile: (file) =>
    `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
});

hands.setOptions({
  maxNumHands:            CONFIG.model.maxNumHands,
  modelComplexity:        CONFIG.model.modelComplexity,
  minDetectionConfidence: CONFIG.model.minDetectionConfidence,
  minTrackingConfidence:  CONFIG.model.minTrackingConfidence
});

hands.onResults(onResults);

// ----------------------------
// Start the webcam
// ----------------------------
const camera = new Camera(video, {
  onFrame: async () => {
    await hands.send({ image: video });
  },
  width:  CONFIG.camera.width,
  height: CONFIG.camera.height
});

camera.start()
  .then(() => {
    setStatus('Camera ready — show your hand! 🖐️');
  })
  .catch((err) => {
    setStatus(`❌ Camera error: ${err.message}`);
  });
