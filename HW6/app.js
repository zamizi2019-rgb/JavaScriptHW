// Домашняя работа 08. Формы: соберите данные
console.log('Старт! Файл подключён');

// Ваш код — ниже.
const form = document.forms.registration;
const result = document.querySelector('#result');

const nameInput = document.querySelector('#name');
const roleSelect = document.querySelector('#role');
const agreeCheckbox = document.querySelector('#agree');
const aboutTextarea = document.querySelector('#about');
const avatarInput = document.querySelector('#avatar');

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const agree = agreeCheckbox.checked;

    if (name === '') {
        result.textContent = 'Ошибка: введите имя';
        return;
    }

    if (!agree) {
        result.textContent = 'Ошибка: нужно согласиться с правилами';
        return;
    }

    const role = roleSelect.value;
    const about = aboutTextarea.value;
    const mode = document.querySelector('input[name="mode"]:checked').value;
    const group = document.querySelector('input[name="group"]').value;

    const file = avatarInput.files[0];
    let fileInfo = 'не выбран';

    if (file) {
        fileInfo = file.name + ', ' + file.type + ', ' + file.size + ' байт';
    }

    result.textContent =
        'Имя: ' + name + '\n' +
        'Роль: ' + role + '\n' +
        'Режим: ' + mode + '\n' +
        'О себе: ' + about + '\n' +
        'Группа: ' + group + '\n' +
        'Аватар: ' + fileInfo;
});

form.addEventListener('reset', () => {
    result.textContent = 'Форма готова';
});
