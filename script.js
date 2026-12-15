const ideas = [
  'Start with one slow morning.',
  'Make room for a shared table.',
  'Find a quiet corner to call your own.'
];

const surpriseButton = document.querySelector('#surprise');
const surpriseMessage = document.querySelector('#surprise-message');

surpriseButton.addEventListener('click', () => {
  const current = surpriseMessage.textContent;
  const options = ideas.filter((idea) => idea !== current);
  surpriseMessage.textContent = options[Math.floor(Math.random() * options.length)];
});
