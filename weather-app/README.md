# Simple Weather App

Веб-приложение для просмотра текущей погоды в выбранных городах. Разработано на Vanilla JavaScript с использованием OpenWeatherMap API.

## Описание

Пользователь вводит название города (опционально с кодом страны, например `Moscow` или `Paris,fr`), получает карточку с температурой, иконкой и описанием погоды. Можно добавить несколько городов; повторный запрос блокируется.

## Стек технологий

| Слой | Технологии |
|------|------------|
| Frontend | HTML5, CSS3 (CSS Grid, Flexbox, CSS Variables), Vanilla JavaScript (ES6+) |
| Backend | — (клиентское приложение) |
| База данных | — (данные хранятся в DOM на время сессии) |
| Внешний API | [OpenWeatherMap Current Weather API](https://openweathermap.org/current) |
| Шрифты | Google Fonts (Roboto) |

## Быстрый старт

1. Клонируйте репозиторий или скачайте папку `weather-app`.
2. Зарегистрируйтесь на [openweathermap.org](https://openweathermap.org/api) и получите бесплатный API-ключ.
3. Откройте `script.js` и замените `YOUR_OWN_KEY` на ваш ключ:

```javascript
const apiKey = "ваш_ключ_здесь";
```

4. Откройте `index.html` в браузере (двойной клик или Live Server в VS Code).

> **Важно:** ключ в клиентском JS виден в исходниках. Для учебного проекта это допустимо; для продакшена ключ выносят на сервер.

## Структура проекта

```
weather-app/
├── index.html      # Разметка: форма поиска, список карточек
├── style.css       # Стили и адаптивная сетка
├── script.js       # Логика: Fetch API, OpenWeatherMap, проверка дубликатов
├── docs/
│   ├── architecture.md    # Архитектурные схемы (Mermaid)
│   └── test-scenarios.md  # Тестовые сценарии
├── ОТЧЕТ_ПМ02.md   # Заполненный отчёт по практике
└── README.md
```

## Деплой (GitHub Pages)

1. Создайте репозиторий на GitHub и загрузите содержимое `weather-app`.
2. **Settings → Pages → Source:** Deploy from branch `main`, folder `/ (root)`.
3. Сайт будет доступен по адресу: `https://<username>.github.io/<repo>/`

## Демонстрация

Запишите GIF или видео (до 2 минут), показывающее:
- поиск города `London`;
- добавление второго города `Tokyo,jp`;
- сообщение при повторном поиске того же города;
- сообщение об ошибке при вводе `asdfgh123`.

Сохраните файл в `docs/demo.gif` или загрузите на Google Drive / YouTube и укажите ссылку в отчёте.

## Code Climate

После публикации на GitHub добавьте в README бейдж:

```markdown
[![Maintainability](https://api.codeclimate.com/v1/badges/<badge-id>/maintainability)](https://codeclimate.com/github/<username>/<repo>/maintainability)
```

Получить badge-id: [codeclimate.com](https://codeclimate.com/) → Add repository → скопировать Markdown-бейдж.

## Источник

Проект выполнен по туториалу [Build a Simple Weather App With Vanilla JavaScript](https://webdesign.tutsplus.com/build-a-simple-weather-app-with-vanilla-javascript--cms-33893t) (Tuts+ / Envato).

## Лицензия

Учебный проект. OpenWeatherMap API — отдельные [условия использования](https://openweathermap.org/terms).
