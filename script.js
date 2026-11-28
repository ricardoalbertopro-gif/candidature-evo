const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('.nav-links');

function closeMenu() {
  menu.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-open');
}

menuButton.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  document.body.classList.toggle('menu-open', isOpen);
});

menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => event.key === 'Escape' && closeMenu());

const observer = new IntersectionObserver(
  (entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }),
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  observer.observe(element);
});

const musicToggle = document.querySelector('#music-toggle');
const musicVolume = document.querySelector('#music-volume');
let musicPlayer;
let musicReady = false;

window.onYouTubeIframeAPIReady = () => {
  musicPlayer = new YT.Player('music-player', {
    height: '200',
    width: '200',
    videoId: 'Z_5iAd7MKlw',
    playerVars: {
      autoplay: 0,
      controls: 0,
      disablekb: 1,
      fs: 0,
      loop: 1,
      origin: window.location.origin,
      playlist: 'Z_5iAd7MKlw',
      playsinline: 1,
      rel: 0,
    },
    events: {
      onReady(event) {
        musicReady = true;
        event.target.setVolume(Number(musicVolume.value));
      },
      onStateChange(event) {
        const isPlaying = event.data === YT.PlayerState.PLAYING;
        musicToggle.setAttribute('aria-pressed', String(isPlaying));
        musicToggle.textContent = isPlaying ? 'Couper la musique' : 'Activer la musique';
      },
      onError() {
        musicToggle.textContent = 'Musique indisponible';
        musicToggle.disabled = true;
      },
    },
  });
};

musicToggle.addEventListener('click', () => {
  if (!musicReady) {
    musicToggle.textContent = 'Chargement…';
    return;
  }

  if (musicPlayer.getPlayerState() === YT.PlayerState.PLAYING) {
    musicPlayer.pauseVideo();
  } else {
    musicPlayer.playVideo();
  }
});

musicVolume.addEventListener('input', () => {
  if (musicReady) musicPlayer.setVolume(Number(musicVolume.value));
});

const youtubeApi = document.createElement('script');
youtubeApi.src = 'https://www.youtube.com/iframe_api';
youtubeApi.async = true;
document.head.append(youtubeApi);
