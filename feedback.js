const form = document.querySelector('#feedback');
const status = document.querySelector('#feedback-status');

form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get('name').trim();
  const message = data.get('message').trim();

  if (name.length < 2 || message.length < 5) {
    status.textContent = 'Укажи имя от 2 символов и сообщение от 5 символов без учёта пробелов по краям.';
    form.elements[name.length < 2 ? 'name' : 'message'].focus();
    return;
  }

  const text = [
    'Отзыв о сайте «Дружковка»',
    'Имя: ' + name,
    'Электронная почта: ' + data.get('email'),
    '',
    message
  ].join('\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF', text], { type: 'text/plain;charset=utf-8' }));
  const download = document.createElement('a');
  download.href = url;
  download.download = 'feedback.txt';
  document.body.append(download);
  download.click();
  download.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = 'Сообщение подготовлено. Проверь файл feedback.txt в загрузках.';
});

form.addEventListener('reset', () => {
  status.textContent = '';
});
