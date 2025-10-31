const video = document.getElementById('heroVideo');
const LOOP_DURATION = 5;

if (video) {
  const playVideo = () => {
    video.play().catch(() => {
      /* Autoplay might be blocked; user interaction required */
    });
  };

  const restartVideo = () => {
    video.currentTime = 0;
    playVideo();
  };

  video.loop = false;

  video.addEventListener('loadedmetadata', () => {
    video.currentTime = 0;
    playVideo();
  });

  video.addEventListener('timeupdate', () => {
    if (video.currentTime >= LOOP_DURATION) {
      restartVideo();
    }
  });

  video.addEventListener('ended', restartVideo);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      video.pause();
    } else if (video.paused) {
      playVideo();
    }
  });
}
