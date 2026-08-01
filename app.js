const screen = document.querySelector('#screen');
const artwork = document.querySelector('#artwork');

const assets = {
  frame14: './frame-14.svg',
  frame15: './frame-15.png',
  frame17: './frame-17.svg',
  retry: './reselect-options.jpg',
  meal: './meal-result.jpg',
  fish: './fish-result.jpg',
  mealShare: './meal-share-result.jpg',
  fishShare: './share-result.jpg'
};

function show(src, ...states) {
  artwork.src = src;
  screen.className = `screen ${states.join(' ')}`;
}

show(assets.frame14, 'home-page');

document.querySelectorAll('.mood').forEach((button) => {
  button.addEventListener('click', () => {
    if (button.dataset.mood === 'left') show(assets.meal, 'result-page', 'meal-page');
  });
});

document.querySelector('.help').addEventListener('click', () => show(assets.frame17, 'frame17'));
document.querySelector('.frame17-back').addEventListener('click', () => show(assets.frame14, 'home-page'));
document.querySelector('.frame17-reselect').addEventListener('click', () => show(assets.retry, 'retry-page'));

document.querySelectorAll('.retry').forEach((button) => {
  button.addEventListener('click', () => {
    if (button.dataset.retry === 'left') show(assets.meal, 'result-page', 'meal-page');
  });
});

document.querySelector('.result-reselect').addEventListener('click', () => show(assets.fish, 'result-page', 'fish-page'));
document.querySelector('.result-back').addEventListener('click', () => show(assets.frame15, 'home-page', 'frame15'));
document.querySelector('.result-share').addEventListener('click', () => {
  const src = screen.classList.contains('fish-page') ? assets.fishShare : assets.mealShare;
  show(src, 'share-page');
});
