const video = document.getElementById('heroVideo');

const Direction = {
  FORWARD: 1,
  REVERSE: -1,
};

let direction = Direction.FORWARD;
let switching = false;

const ensurePlayback = () => {
  if (!video) return;

  video.play().catch(() => {
    /* Autoplay might be blocked; user interaction required */
  });
};

const setDirection = (nextDirection) => {
  if (!video) return;

  direction = nextDirection;
  switching = true;

  if (direction === Direction.FORWARD && video.currentTime <= 0.05) {
    video.currentTime = 0;
  } else if (direction === Direction.REVERSE && video.duration) {
    if (video.currentTime >= video.duration - 0.05) {
      video.currentTime = Math.max(video.duration - 0.001, 0);
    }
  }

  video.playbackRate = direction;
  ensurePlayback();

  // Allow timeupdate to run before another switch
  setTimeout(() => {
    switching = false;
  }, 0);
};

if (video) {
  video.addEventListener('loadedmetadata', () => {
    video.currentTime = 0;
    setDirection(Direction.FORWARD);
  });

  video.addEventListener('timeupdate', () => {
    if (!video.duration || switching) {
      return;
    }

    const nearStart = video.currentTime <= 0.05;
    const nearEnd = video.currentTime >= video.duration - 0.05;

    if (direction === Direction.FORWARD && nearEnd) {
      setDirection(Direction.REVERSE);
    } else if (direction === Direction.REVERSE && nearStart) {
      setDirection(Direction.FORWARD);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (!video) return;

    if (document.hidden) {
      video.pause();
      return;
    }

    video.playbackRate = direction;
    ensurePlayback();
  });
}
