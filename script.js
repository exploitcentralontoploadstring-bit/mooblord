const translations = {
    ru: {
        title: "Skill-Creator",
        subtitle: "Конструктор Тир-листов",
        themePromptPlaceholder: "Введите команду (например, 'neon')...",
        libraryTitle: "Библиотека Героев",
        statsTitle: "Статистика и Сравнение",
        selectToCompare: "Выберите героев для сравнения",
        addTier: "Добавить Тир",
        language: "Язык",
        theme: "Тема",
        themes: {
            abyssal: "Бездна",
            cyber: "Киберпанк",
            emerald: "Изумруд"
        }
    },
    en: {
        title: "Skill-Creator",
        subtitle: "Tier List Builder",
        themePromptPlaceholder: "Type a command (e.g., 'neon')...",
        libraryTitle: "Hero Library",
        statsTitle: "Stats & Comparison",
        selectToCompare: "Select heroes to compare",
        addTier: "Add Tier",
        language: "Language",
        theme: "Theme",
        themes: {
            abyssal: "Abyssal Blue",
            cyber: "Cyber Neon",
            emerald: "Emerald Shadow"
        }
    }
};

let currentLang = 'ru';
let currentTheme = 'abyssal';

const heroes = [
    { id: 'h1', name: 'Aegis', stats: { atk: 40, def: 90, spd: 30 }, icon: '🛡️' },
    { id: 'h2', name: 'Volt', stats: { atk: 85, def: 30, spd: 95 }, icon: '⚡' },
    { id: 'h3', name: 'Gaia', stats: { atk: 60, def: 70, spd: 40 }, icon: '🌿' },
    { id: 'h4', name: 'Pyro', stats: { atk: 95, def: 20, spd: 75 }, icon: '🔥' },
    { id: 'h5', name: 'Luna', stats: { atk: 70, def: 50, spd: 65 }, icon: '🌙' },
    { id: 'h6', name: 'Nova', stats: { atk: 100, def: 10, spd: 100 }, icon: '✨' }
];

function updateLocalization() {
    const t = translations[currentLang];
    document.querySelectorAll('[data-t]').forEach(el => {
        const key = el.getAttribute('data-t');
        if (key.includes('.')) {
            const keys = key.split('.');
            let val = t;
            keys.forEach(k => val = val[k]);
            el.textContent = val;
        } else {
            el.textContent = t[key];
        }
    });

    document.getElementById('theme-prompt').placeholder = t.themePromptPlaceholder;
}

// Drag and Drop Logic
function setupDragAndDrop() {
    const items = document.querySelectorAll('.character-item:not(.ready)');
    const zones = document.querySelectorAll('.drop-zone:not(.ready)');

    items.forEach(item => {
        item.classList.add('ready');
        item.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', item.id);
            item.classList.add('dragging');
        });

        item.addEventListener('dragend', () => {
            item.classList.remove('dragging');
        });

        item.addEventListener('click', () => {
            selectHero(item.id);
        });
    });

    zones.forEach(zone => {
        zone.classList.add('ready');
        zone.addEventListener('dragover', (e) => {
            e.preventDefault();
            zone.classList.add('drag-over');
        });

        zone.addEventListener('dragleave', () => {
            zone.classList.remove('drag-over');
        });

        zone.addEventListener('drop', (e) => {
            e.preventDefault();
            zone.classList.remove('drag-over');
            const id = e.dataTransfer.getData('text/plain');
            const draggable = document.getElementById(id);
            if (draggable) {
                zone.appendChild(draggable);
            }
        });
    });
}

function initItems() {
    const pool = document.getElementById('item-pool');
    pool.innerHTML = '';
    heroes.forEach(hero => {
        const div = document.createElement('div');
        div.className = 'character-item neon-border';
        div.id = hero.id;
        div.draggable = true;
        div.innerHTML = `<span>${hero.icon}</span><span class="item-name">${hero.name}</span>`;
        pool.appendChild(div);
    });
    setupDragAndDrop();
}

let selectedHeroes = [];

function selectHero(id) {
    const hero = heroes.find(h => h.id === id);
    if (!hero) return;

    if (selectedHeroes.includes(hero)) {
        selectedHeroes = selectedHeroes.filter(h => h.id !== id);
        document.getElementById(id).classList.remove('selected');
    } else {
        if (selectedHeroes.length >= 2) {
            const removed = selectedHeroes.shift();
            document.getElementById(removed.id).classList.remove('selected');
        }
        selectedHeroes.push(hero);
        document.getElementById(id).classList.add('selected');
    }
    renderStats();
}

function renderStats() {
    const display = document.getElementById('stat-charts');
    const msg = document.querySelector('[data-t="selectToCompare"]');

    if (selectedHeroes.length === 0) {
        display.innerHTML = '';
        msg.style.display = 'block';
        return;
    }

    msg.style.display = 'none';
    display.innerHTML = '';

    const radarSvg = createRadarChart(selectedHeroes);
    display.appendChild(radarSvg);

    selectedHeroes.forEach(hero => {
        const heroStats = document.createElement('div');
        heroStats.className = 'hero-stat-block';
        heroStats.innerHTML = `
            <h4 style="color: var(--accent)">${hero.icon} ${hero.name}</h4>
            <div class="stat-bars">
                ${Object.entries(hero.stats).map(([key, val]) => `
                    <div class="stat-row">
                        <span class="stat-label">${key.toUpperCase()}</span>
                        <div class="bar-bg">
                            <div class="bar-fill" style="width: ${val}%"></div>
                        </div>
                        <span class="stat-val">${val}</span>
                    </div>
                `).join('')}
            </div>
        `;
        display.appendChild(heroStats);
    });
}

function createRadarChart(heroes) {
    const size = 300;
    const center = size / 2;
    const radius = size * 0.4;
    const stats = ['atk', 'def', 'spd'];
    const angleStep = (Math.PI * 2) / stats.length;

    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", `0 0 ${size} ${size}`);
    svg.setAttribute("class", "radar-chart");

    // Grid
    [0.5, 1].forEach(level => {
        const poly = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
        const points = stats.map((_, i) => {
            const x = center + radius * level * Math.cos(i * angleStep - Math.PI / 2);
            const y = center + radius * level * Math.sin(i * angleStep - Math.PI / 2);
            return `${x},${y}`;
        }).join(" ");
        poly.setAttribute("points", points);
        poly.setAttribute("fill", "none");
        poly.setAttribute("stroke", "rgba(255,255,255,0.1)");
        svg.appendChild(poly);
    });

    // Axes
    stats.forEach((stat, i) => {
        const x = center + radius * Math.cos(i * angleStep - Math.PI / 2);
        const y = center + radius * Math.sin(i * angleStep - Math.PI / 2);
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", center);
        line.setAttribute("y1", center);
        line.setAttribute("x2", x);
        line.setAttribute("y2", y);
        line.setAttribute("stroke", "rgba(255,255,255,0.2)");
        svg.appendChild(line);

        const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("x", x + (x > center ? 5 : -25));
        text.setAttribute("y", y + (y > center ? 15 : -5));
        text.setAttribute("fill", "rgba(255,255,255,0.5)");
        text.setAttribute("font-size", "10px");
        text.textContent = stat.toUpperCase();
        svg.appendChild(text);
    });

    // Polygons
    heroes.forEach((hero, index) => {
        const poly = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
        const points = stats.map((stat, i) => {
            const val = hero.stats[stat] / 100;
            const x = center + radius * val * Math.cos(i * angleStep - Math.PI / 2);
            const y = center + radius * val * Math.sin(i * angleStep - Math.PI / 2);
            return `${x},${y}`;
        }).join(" ");
        poly.setAttribute("points", points);
        poly.setAttribute("fill", index === 0 ? "rgba(0, 242, 255, 0.3)" : "rgba(255, 0, 255, 0.3)");
        poly.setAttribute("stroke", index === 0 ? "var(--accent)" : "var(--accent-secondary)");
        poly.setAttribute("stroke-width", "2");
        svg.appendChild(poly);
    });

    return svg;
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initItems();
    updateLocalization();

    document.getElementById('lang-select').addEventListener('change', (e) => {
        currentLang = e.target.value;
        updateLocalization();
    });

    document.getElementById('theme-select').addEventListener('change', (e) => {
        currentTheme = e.target.value;
        applyTheme(currentTheme);
    });

    document.getElementById('theme-prompt').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const cmd = e.target.value.toLowerCase();
            const status = document.getElementById('prompt-status');

            status.textContent = currentLang === 'ru' ? 'Анализ...' : 'Analyzing...';

            setTimeout(() => {
                let themeFound = false;
                if (cmd.includes('cyber') || cmd.includes('neon') || cmd.includes('purple')) {
                    applyTheme('cyber');
                    document.getElementById('theme-select').value = 'cyber';
                    themeFound = true;
                } else if (cmd.includes('emerald') || cmd.includes('green') || cmd.includes('nature')) {
                    applyTheme('emerald');
                    document.getElementById('theme-select').value = 'emerald';
                    themeFound = true;
                } else if (cmd.includes('abyss') || cmd.includes('blue') || cmd.includes('dark')) {
                    applyTheme('abyssal');
                    document.getElementById('theme-select').value = 'abyssal';
                    themeFound = true;
                }

                if (themeFound) {
                    status.textContent = currentLang === 'ru' ? 'Тема обновлена!' : 'Theme updated!';
                } else {
                    status.textContent = currentLang === 'ru' ? 'Команда не распознана' : 'Command not recognized';
                }

                setTimeout(() => status.textContent = '', 2000);
            }, 500);

            e.target.value = '';
        }
    });

    function applyTheme(theme) {
        currentTheme = theme;
        document.body.setAttribute('data-theme', theme);
        renderStats(); // Refresh radar colors
    }

    document.getElementById('add-tier-btn').addEventListener('click', () => {
        const label = prompt('Tier Label?', 'E');
        if (label) {
            const container = document.getElementById('tier-list-container');
            const row = document.createElement('div');
            row.className = 'tier-row';
            row.innerHTML = `
                <div class="tier-label" style="background-color: #555;">${label}</div>
                <div class="tier-content drop-zone"></div>
            `;
            container.appendChild(row);
            setupDragAndDrop();
        }
    });
});
