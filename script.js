const menuButton = document.querySelector('.menu-button');
const menuPanel = document.querySelector('.menu-panel');
menuButton.addEventListener('click', () => {
  const open = menuPanel.classList.toggle('open');
  menuButton.textContent = open ? 'CLOSE ×' : 'INDEX +';
  menuButton.setAttribute('aria-expanded', String(open));
});
menuPanel.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuPanel.classList.remove('open'); menuButton.textContent = 'INDEX +'; menuButton.setAttribute('aria-expanded', 'false');
}));

const equalizer = document.querySelector('.equalizer');
for (let i = 0; i < 36; i += 1) { const bar = document.createElement('i'); bar.style.setProperty('--i', i); equalizer.appendChild(bar); }
const playButton = document.querySelector('.play-disc');
playButton.addEventListener('click', () => {
  const playing = playButton.classList.toggle('playing');
  equalizer.classList.toggle('active', playing);
  playButton.querySelector('span').innerHTML = `${playing ? 'PAUSE' : 'PLAY'}<br>THE BEAT`;
});

const skills = ['SIGNAL FLOW','GAIN STAGING','SYSTEMS QA','MIC PLACEMENT','ROOT-CAUSE','SESSION CONTROL','COMMISSIONING','AUDIO NETWORKS'];
document.querySelector('.ticker-content').innerHTML = skills.concat(skills).map(skill => `<span>${skill} ✦ </span>`).join('');
const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.isIntersecting && entry.target.classList.add('is-visible')), {threshold: 0.14});
document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
