const screen = document.querySelector('.phone');
const choices = document.querySelector('.choices');
const buttons = choices.querySelectorAll('button');

for (const button of buttons) {
  button.addEventListener('click', () => {
    screen.src = button.dataset.src;
    screen.alt = button.dataset.description;
    for (const item of buttons) {
      item.setAttribute('aria-pressed', String(item === button));
    }
  });
}
choices.hidden = false;
