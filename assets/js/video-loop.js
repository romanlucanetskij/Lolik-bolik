const video = document.getElementById('heroVideo');

const Direction = {
  FORWARD: 1,
  REVERSE: -1,
};

const SPEED = 1; // playback speed multiplier
let direction = Direction.FORWARD;
let rafId = null;
let lastTimestamp = null;

const stopLoop = () => {
  if (rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
};

const step = (timestamp) => {
  if (!video || !video.duration) {
    lastTimestamp = timestamp;
    rafId = requestAnimationFrame(step);
    return;
  }

  if (lastTimestamp === null) {
    lastTimestamp = timestamp;
    rafId = requestAnimationFrame(step);
    return;
  }

  const deltaSeconds = (timestamp - lastTimestamp) / 1000;
  lastTimestamp = timestamp;

  const duration = video.duration;
  let nextTime = video.currentTime + deltaSeconds * direction * SPEED;

  if (nextTime >= duration) {
    const overflow = nextTime - duration;
    direction = Direction.REVERSE;
    nextTime = duration - overflow;
  } else if (nextTime <= 0) {
    const overflow = -nextTime;
    direction = Direction.FORWARD;
    nextTime = overflow;
  }

  nextTime = Math.min(Math.max(nextTime, 0), duration);

  if (Math.abs(nextTime - video.currentTime) > 0.0001) {
    video.currentTime = nextTime;
  }

  rafId = requestAnimationFrame(step);
};

const startLoop = () => {
  if (!video) return;

  stopLoop();
  video.pause();
  lastTimestamp = null;
  rafId = requestAnimationFrame(step);
};

if (video) {
  video.addEventListener('loadedmetadata', () => {
    direction = Direction.FORWARD;
    video.currentTime = 0;
    startLoop();
  });

  if (video.readyState >= 1) {
    direction = Direction.FORWARD;
    video.currentTime = 0;
    startLoop();
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopLoop();
      lastTimestamp = null;
    } else if (video.readyState >= 1 && rafId === null) {
      lastTimestamp = null;
      rafId = requestAnimationFrame(step);
    }
  });

  window.addEventListener('beforeunload', stopLoop);
}
