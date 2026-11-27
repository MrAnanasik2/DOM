//Задача 1
const themeBtn = document.getElementById('theme-btn');
let isDark = false;

themeBtn.addEventListener('click', () => {
  isDark = !isDark;
  document.body.classList.toggle('dark', isDark);
  document.body.classList.toggle('light', !isDark);
  themeBtn.textContent = isDark ? 'Светлая тема' : 'Тёмная тема';
});

//Задача 2
const charInput = document.getElementById('char-input');
const counter = document.getElementById('counter');

charInput.addEventListener('input', () => {
  const len = charInput.value.length;
  counter.textContent = `Введено: ${len} / 100`;
  
});

//Задача 3
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

addBtn.addEventListener('click', () => {
  const text = todoInput.value.trim();
  if (text === '') return;

  const li = document.createElement('li');
  li.textContent = text;

  const delBtn = document.createElement('button');
  delBtn.textContent = 'Удалить';
  delBtn.addEventListener('click', () => li.remove());

  li.appendChild(delBtn);
  todoList.appendChild(li);
  todoInput.value = '';
});

//  Задача 6
const form = document.getElementById('form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const success = document.getElementById('success');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  nameError.textContent = '';
  emailError.textContent = '';
  success.textContent = '';
  let ok = true;

  if (nameInput.value.trim() === '') {
    nameError.textContent = 'Имя не может быть пустым';
    ok = false;
  }

  const email = emailInput.value.trim();
  if (!email.includes('@') || !email.includes('.')) {
    emailError.textContent = 'Email должен содержать @ и точку';
    ok = false;
  }

  if (ok) success.textContent = 'Успешно';
});

// Задача 7 
const items = document.querySelectorAll('.item');

items.forEach(item => {
  const btn = item.querySelector('.question');
  const icon = item.querySelector('.icon');

  btn.addEventListener('click', () => {
    const wasOpen = item.classList.contains('open');

    items.forEach(i => {
      i.classList.remove('open');
      i.querySelector('.icon').textContent = '+';
    });

    if (!wasOpen) {
      item.classList.add('open');
      icon.textContent = '−';
    }
  });
});

//Задача 8
const timeEl = document.getElementById('time');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');

let timeLeft = 10;
let timerId = null;

startBtn.addEventListener('click', () => {
  if (timerId !== null) return;

  timerId = setInterval(() => {
    timeLeft--;
    timeEl.textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timerId);
      timerId = null;
      timeEl.textContent = 'Время вышло!';
    }
  }, 1000);
});

stopBtn.addEventListener('click', () => {
  clearInterval(timerId);
  timerId = null;
});