const video = document.getElementById('heroVideo');
let isReversing = false;
let reverseFrame;

const reverseStep = () => {
  if (!isReversing) {
    return;
  }

  if (video.currentTime <= 0.03) {
    video.currentTime = 0;
    isReversing = false;
    video.play();
    return;
  }

  video.currentTime = Math.max(0, video.currentTime - 0.033);
  reverseFrame = requestAnimationFrame(reverseStep);
};

const startReverse = () => {
  if (isReversing) {
    return;
  }

  isReversing = true;
  video.pause();
  cancelAnimationFrame(reverseFrame);
  reverseFrame = requestAnimationFrame(reverseStep);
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
    if (document.hidden && !isReversing) {
      video.pause();
    } else if (!document.hidden && !isReversing) {
      video.play().catch(() => {
        /* Autoplay might be blocked */
      });
    }
  });
}
