// Домашняя работа 08. Формы: соберите данные
console.log('Старт! Файл подключён');

// Ваш код — ниже.
const form = document.forms.registration;
const result = document.querySelector('#result');

form.addEventListener('submit', (event) => {
    event.preventDefault();
	const name = form.elements.name.value.trim();
	const agree = form.elements.agree.checked;

	if (name === '') {
		result.textContent = 'Ошибка: введите имя';
		return;
	}

	if (!agree) {
		result.textContent = 'Ошибка: нужно согласиться с правилами';
		return;
	}

	const role = form.elements.role.value;
	const mode = form.elements.mode.value;
	const about = form.elements.about.value;
	const group = form.elements.group.value;
	const file = form.elements.avatar.files[0];
	let fileInfo = 'не выбран';

	if (file) {
		fileInfo = `${file.name}, ${file.type}, ${file.size} байт`;
	}

	result.textContent =
		`Имя: ${name}\n` +
		`Роль: ${role}\n` +
		`Режим: ${mode}\n` +
		`О себе: ${about}\n` +
		`Группа: ${group}\n` +
		`Аватар: ${fileInfo}`;
});

form.addEventListener('reset', () => {
	result.textContent = 'Форма готова';
});
