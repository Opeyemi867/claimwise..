// LANGUAGE SWITCH
const languageBtns = document.querySelectorAll('.language button');

languageBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    languageBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    alert(`Language switched to ${btn.textContent}`); // Optional demo feedback
  });
});

// INSURANCE CARD CLICK (optional highlight effect)
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
  card.addEventListener('click', () => {
    cards.forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
  });
});
