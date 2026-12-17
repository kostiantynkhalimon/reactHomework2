# React Homework 2 — Stateful, Stateless та Class компоненти

## Короткий опис проєкту

Навчальний React-проєкт на базі **Vite**, який демонструє розділення компонентів на **stateful** (зі станом) та **stateless** (без стану), а також містить додаткову реалізацію тієї ж функціональності через класовий компонент.

### Структура проєкту

```text
reactHomework2/
├── src/
│   ├── components/
│   │   ├── StatefulComponent.jsx
│   │   ├── StatelessComponent.jsx
│   │   └── ClassComponent.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── eslint.config.js
├── vite.config.js
├── package.json
└── README.md
```

### Компоненти

- **`StatefulComponent`** (`src/components/StatefulComponent.jsx`) — функціональний компонент із хуками `useState` та `useEffect`, який зберігає стан лічильника, оновлює `document.title` та передає дані й обробники у презентаційний компонент.
- **`StatelessComponent`** (`src/components/StatelessComponent.jsx`) — презентаційний компонент без власного стану; приймає деструктуровані `props` (`title`, `subtitle`, `count`, `lastAction`, `onIncrement`, `onDecrement`, `onReset`) та відповідає лише за відображення.
- **`ClassComponent`** (`src/components/ClassComponent.jsx`) — додатковий класовий компонент із `this.state`, `this.setState` та методами життєвого циклу `componentDidMount` і `componentDidUpdate`.

## Порівняння функціональних та класових компонентів

| Аспект | Функціональні компоненти (хуки) | Класові компоненти |
| --- | --- | --- |
| **Зручність розробки** | Менше шаблонного коду, не потрібно працювати з `this` і `constructor`; логіку легко виносити у власні хуки. | Потребують `constructor`, `super(props)` і прив'язки контексту `this` (або стрілочних полів класу). |
| **Читабельність коду** | Компактний код, чітке розділення на stateful (логіка) і stateless (UI), зручна деструктуризація `props`. | Більший обсяг коду через структуру класу та метод `render()`, логіка й відображення частіше змішуються. |
| **Життєвий цикл компонента** | Керується одним хуком `useEffect` із масивом залежностей — пов'язана логіка тримається поруч. | Розбитий на окремі методи (`componentDidMount`, `componentDidUpdate`, `componentWillUnmount`), що змушує розносити пов'язаний код по різних методах. |

## Інструкції зі встановлення та запуску

1. Клонуйте репозиторій та перейдіть у каталог проєкту:

```bash
git clone <посилання-на-репозиторій>
cd reactHomework2
```

2. Встановіть залежності:

```bash
npm install
```

3. Запустіть проєкт локально:

```bash
npm run dev
```

4. Додаткові команди:

```bash
npm run build   # Збірка для продакшену
npm run preview # Перегляд зібраної версії
npm run lint    # Перевірка коду за допомогою ESLint
```

## Посилання на демо-версію

- **Демо (Vercel / Netlify):** _[Додайте посилання після деплою]_
