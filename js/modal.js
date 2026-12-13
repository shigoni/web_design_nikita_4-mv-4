const modal = document.getElementById('requestModal');
const modalWindow = modal.querySelector('.request-window');
const openButtons = document.querySelectorAll('.open-request-modal');
const closeBtn = document.getElementById('closeRequestModal');
const form = document.getElementById('requestForm');
const nameInput = document.getElementById('userName');
const emailInput = document.getElementById('userEmail');
const directionInput = document.getElementById('userDirection');
const taskInput = document.getElementById('userTask');

const fields = [nameInput, emailInput, directionInput, taskInput];
const placeholders = ['Введите имя', 'Введите email', 'Введите направление', 'Опишите задачу'];
let closeTimer;

function resetErrors() {
  for (let i = 0; i < fields.length; i++) {
    fields[i].classList.remove('is-error');
    fields[i].placeholder = placeholders[i];
  }
}

function setError(field) {
  field.classList.add('is-error');
  field.value = '';
  field.placeholder = 'Некорректный ввод';
}

function closeModal() {
  clearTimeout(closeTimer);
  modal.classList.remove('is-open');
  modalWindow.classList.remove('is-sent');
  form.reset();
  resetErrors();
}

for (let i = 0; i < openButtons.length; i++) {
  openButtons[i].addEventListener('click', function () {
    clearTimeout(closeTimer);
    modalWindow.classList.remove('is-sent');
    resetErrors();
    const dir = this.getAttribute('data-direction');
    if (dir) {
      directionInput.value = dir;
    }
    modal.classList.add('is-open');
  });
}

for (let i = 0; i < fields.length; i++) {
  fields[i].addEventListener('focus', function () {
    fields[i].classList.remove('is-error');
    fields[i].placeholder = placeholders[i];
  });
}

closeBtn.addEventListener('click', closeModal);

modal.addEventListener('click', function (e) {
  if (e.target === modal) {
    closeModal();
  }
});

form.addEventListener('submit', function (e) {
  e.preventDefault();
  let error = false;

  if (nameInput.value.trim() === '') {
    setError(nameInput);
    error = true;
  }
  if (emailInput.value.indexOf('@') === -1 || emailInput.value.indexOf('.') === -1) {
    setError(emailInput);
    error = true;
  }
  if (directionInput.value.trim() === '') {
    setError(directionInput);
    error = true;
  }
  if (taskInput.value.trim() === '') {
    setError(taskInput);
    error = true;
  }

  if (!error) {
    modalWindow.classList.add('is-sent');
    closeTimer = setTimeout(closeModal, 3000);
  }
});
