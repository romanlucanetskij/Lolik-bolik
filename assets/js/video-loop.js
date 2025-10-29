const video = document.getElementById('heroVideo');

let isReversing = false;
let lastFrameTime = null;
let reverseFrameRequest = null;

const cancelReverse = () => {
  if (reverseFrameRequest) {
    cancelAnimationFrame(reverseFrameRequest);
    reverseFrameRequest = null;
  }
};

const reverseStep = (timestamp) => {
  if (!isReversing) {
    return;
  }

  if (lastFrameTime === null) {
    lastFrameTime = timestamp;
    reverseFrameRequest = requestAnimationFrame(reverseStep);
    return;
  }

  const deltaSeconds = (timestamp - lastFrameTime) / 1000;
  lastFrameTime = timestamp;

  if (video.currentTime <= deltaSeconds) {
    video.currentTime = 0;
    isReversing = false;
    lastFrameTime = null;
    cancelReverse();
    video.play().catch(() => {
      /* Autoplay might be blocked; user interaction required */
    });
    return;
  }

  video.currentTime = Math.max(0, video.currentTime - deltaSeconds);
  reverseFrameRequest = requestAnimationFrame(reverseStep);
};

const startReverse = () => {
  if (isReversing) {
    return;
  }

  isReversing = true;
  lastFrameTime = null;
  video.pause();
  cancelReverse();
  reverseFrameRequest = requestAnimationFrame(reverseStep);
};

if (video) {
  video.addEventListener('ended', startReverse);

  video.addEventListener('loadedmetadata', () => {
    video.currentTime = 0;
    video.play().catch(() => {
      /* Autoplay might be blocked; user interaction required */
    });
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (!isReversing) {
        video.pause();
      }
    } else if (!isReversing && video.paused) {
      video.play().catch(() => {
        /* Autoplay might be blocked */
      });
    }
  });
}
