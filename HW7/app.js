// Домашняя работа 09. Валидация, RegExp и cookie
console.log('Старт! Файл подключён');

// Ваш код — ниже.
const form = document.querySelector('#form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const passwordInput = document.querySelector('#password');
const result = document.querySelector('#result');

function validName(value) {
    return value.trim().length >= 4; // min имя
}

function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function validPassword(value) {
    return value.length >= 8 && /\d/.test(value) && /[A-Za-z]/.test(value) && !/\s/.test(value);//минимум 8 символов, есть цифра и буква, но без пробелов
}

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = nameInput.value;
    const email = emailInput.value;
    const password = passwordInput.value;

    if (!validName(name)) {
        result.textContent = 'Ошибка: имя должно быть не короче 2 символов';
        return;
    }

    if (!validEmail(email)) {
        result.textContent = 'Ошибка: введите корректный email';
        return;
    }

    if (!validPassword(password)) {
        result.textContent = 'Ошибка: пароль минимум 8 символов, с буквой и цифрой, без пробелов';
        return;
    }

    result.textContent = 'Всё верно';
});

//Cookie
document.querySelector('#save').addEventListener('click', () => {
    const name = nameInput.value.trim();

    if (!validName(name)) {
        result.textContent = 'Ошибка: сначала введите корректное имя';
        return;
    }

    document.cookie = 'guildName=' + encodeURIComponent(name) + '; Max-Age=3600; Path=/';
    result.textContent = 'Имя сохранено';
});

document.querySelector('#load').addEventListener('click', () => {
    const cookies = document.cookie.split('; ');
    let value = '';

    for (const cookie of cookies) {
        if (cookie.startsWith('guildName=')) {
            value = decodeURIComponent(cookie.split('=')[1]);
        }
    }

    if (value === '') {
        result.textContent = 'Cookie не найдена';
    } 
    else {
        nameInput.value = value;
        result.textContent = 'Имя из cookie: ' + value;
    }
});

document.querySelector('#remove').addEventListener('click', () => {
    document.cookie = 'guildName=; Max-Age=0; Path=/';
    result.textContent = 'Имя удалено';
});
