const video = document.getElementById('heroVideo');
let isReversing = false;

const playForward = () => {
  if (!video) return;

  isReversing = false;
  video.playbackRate = 1;
  if (video.currentTime <= 0.05) {
    video.currentTime = 0;
  }

  video.play().catch(() => {
    /* Autoplay might be blocked; user interaction required */
  });
};

const playReverse = () => {
  if (!video) return;

  isReversing = true;
  video.playbackRate = -1;
  if (video.currentTime >= video.duration - 0.05) {
    video.currentTime = video.duration - 0.001;
  }

  video.play().catch(() => {
    /* Autoplay might be blocked; user interaction required */
  });
};

if (video) {
  video.addEventListener('loadedmetadata', () => {
    video.currentTime = 0;
    playForward();
  });

  video.addEventListener('ended', () => {
    if (!isReversing) {
      playReverse();
    }
  });

  video.addEventListener('timeupdate', () => {
    if (isReversing && video.currentTime <= 0.05) {
      video.pause();
      playForward();
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (!video) return;

    if (document.hidden) {
      video.pause();
    } else if (isReversing) {
      playReverse();
    } else {
      playForward();
    }
  });
}
