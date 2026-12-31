import * as AsciinemaPlayer from 'asciinema-player';
import demoCastUrl from 'url:../assets/demo.cast';
import debugDemoCastUrl from 'url:../assets/debug-demo.cast';

const recordingPlayer = document.querySelector('#asciinema-player');
const demoPlayer = AsciinemaPlayer.create(demoCastUrl, recordingPlayer, {
  autoplay: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  loop: false,
  startAt: 15,
  fit: 'width',
  terminalFontFamily: "'Nkube Terminal Mono', 'JetBrains Mono', monospace",
});
demoPlayer.addEventListener('ended', async () => {
  await demoPlayer.seek(15);
  await demoPlayer.play();
});

const debugDemoSection = document.querySelector('#debug-demo');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const debugDemoPlayer = AsciinemaPlayer.create(debugDemoCastUrl, document.querySelector('#asciinema-player-debug'), {
  autoplay: false,
  loop: true,
  fit: 'width',
  terminalFontFamily: "'Nkube Terminal Mono', 'JetBrains Mono', monospace",
});
if (!reduceMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      debugDemoPlayer.play();
      observer.disconnect();
    }
  }, { threshold: 0.3 });
  observer.observe(debugDemoSection);
}

const copyButton = document.querySelector('.copy-button');
const commands = [...document.querySelectorAll('[data-command]')].map((element) => element.textContent).join('\n');
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(commands);
    copyButton.dataset.copied = '';
    copyButton.setAttribute('aria-label', 'Commands copied');
    setTimeout(() => {
      delete copyButton.dataset.copied;
      copyButton.setAttribute('aria-label', 'Copy example commands');
    }, 2000);
  } catch {
    copyButton.setAttribute('aria-label', 'Unable to copy commands');
  }
});
