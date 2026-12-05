// Домашняя работа 10. JSON и сохранение данных
console.log('Старт! Файл подключён');

// Ваш код — ниже.
class Hero {
    constructor(name, hp) {
        this.name = name;
        this.hp = hp;
    }

    toJSON() {
        return { name: this.name, hp: this.hp };
    }
}

let team = [];

function parseTeam(text) {
    const data = JSON.parse(text);

    if (!Array.isArray(data)) {
        throw new Error('JSON должен быть массивом');
    }

    const heroes = [];

    for (const item of data) {
        if (typeof item.name !== 'string' || typeof item.hp !== 'number') {
            throw new Error('Неверный участник');
        }
        heroes.push(new Hero(item.name, item.hp));
    }

    return heroes;
}

const list = document.querySelector('#list');

function renderTeam() {
    list.replaceChildren();

    for (const hero of team) {
        const card = document.createElement('div');
        card.className = 'card';
        card.textContent = hero.name + ' - HP: ' + hero.hp;
        list.append(card);
    }
}

const jsonField = document.querySelector('#json');
const result = document.querySelector('#result');
const loadButton = document.querySelector('#load');

loadButton.addEventListener('click', () => {
    try {
        team = parseTeam(jsonField.value);
        renderTeam();
        result.textContent = 'Прочитано участников: ' + team.length;
    }
    catch (error) {
        result.textContent = 'Ошибка: ' + error.message;
    }
});

const exportButton = document.querySelector('#export');

exportButton.addEventListener('click', () => {
    jsonField.value = JSON.stringify(team, null, 2);
    result.textContent = 'JSON получен';
});

const saveButton = document.querySelector('#save');

saveButton.addEventListener('click', () => {
    localStorage.setItem('guild', JSON.stringify(team));
    result.textContent = 'Сохранено участников: ' + team.length;
});

const restoreButton = document.querySelector('#restore');

restoreButton.addEventListener('click', () => {
    const saved = localStorage.getItem('guild');

    if (saved === null) {
        result.textContent = 'Сохранения нет';
        return;
    }

    try {
        team = parseTeam(saved);
        renderTeam();
        result.textContent = 'Восстановлено участников: ' + team.length;
    }
    catch (error) {
        result.textContent = 'Сохранение повреждено: ' + error.message;
    }
});

const clearButton = document.querySelector('#clear');

clearButton.addEventListener('click', () => {
    localStorage.removeItem('guild');
    result.textContent = 'Сохранение удалено';
});
