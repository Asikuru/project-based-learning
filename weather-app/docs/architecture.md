# Архитектура Simple Weather App

## 3.1 Общая архитектурная схема

```mermaid
flowchart LR
    User([Пользователь])
    UI[index.html + style.css]
    JS[script.js]
    OWM[(OpenWeatherMap API)]
    Icons[openweathermap.org/img]

    User -->|ввод города, Submit| UI
    UI --> JS
    JS -->|GET /data/2.5/weather| OWM
    OWM -->|JSON: temp, name, weather| JS
    JS -->|создание li.city| UI
    JS -->|URL иконки| Icons
    Icons --> UI
```

### Пояснение

Приложение построено по клиентской архитектуре без собственного сервера. Модуль **UI** (`index.html`, `style.css`) отвечает за форму поиска и контейнер карточек городов. Модуль **логики** (`script.js`) перехватывает отправку формы, проверяет дубликаты в DOM и выполняет HTTP-запрос через Fetch API к внешнему сервису OpenWeatherMap. Ответ в формате JSON парсится, из него извлекаются название города, страна, температура и код погодной иконки. На основе данных динамически создаётся элемент `<li class="city">` и добавляется в список. Иконки загружаются с CDN OpenWeatherMap. Состояние приложения (список городов) хранится только в DOM браузера до перезагрузки страницы.

---

## 3.2 Модель данных (ERD)

> Собственная база данных в проекте **не используется**. Ниже — логическая модель данных: что приходит из API и что хранится на клиенте.

```mermaid
erDiagram
    CITY_CARD {
        string cityName
        string countryCode
        string dataName
        number temperatureC
        string weatherMain
        string weatherDescription
        string iconCode
    }

    OWM_RESPONSE {
        string name
        string country
        number temp
        string icon
        string description
    }

    OWM_RESPONSE ||--|| CITY_CARD : "преобразуется в"
```

| Сущность | Где хранится | Назначение |
|----------|--------------|------------|
| `CITY_CARD` | DOM (`<li class="city">`) | Карточка города на странице |
| `data-name` | Атрибут `h2.city-name` | Ключ `город,код_страны` для проверки дубликатов |
| `OWM_RESPONSE` | Временный объект в памяти JS | Ответ OpenWeatherMap на один запрос |

---

## 3.3 Use Case (сценарии использования)

```mermaid
flowchart TB
    User((Пользователь))
    UC1[UC-1: Поиск погоды]
    UC2[UC-2: Добавление нескольких городов]
    UC3[UC-3: Предупреждение о дубликате]
    UC4[UC-4: Ошибка — город не найден]

    User --> UC1
    User --> UC2
    User --> UC3
    User --> UC4
```

| Сценарий | Шаги (happy path / основной поток) |
|----------|-------------------------------------|
| **UC-1: Поиск погоды** | 1) Пользователь вводит `Moscow` → 2) Нажимает SUBMIT → 3) JS отправляет GET к OpenWeatherMap → 4) На странице появляется карточка с температурой и иконкой |
| **UC-2: Несколько городов** | 1) Уже есть карточка Moscow → 2) Пользователь вводит `London` → 3) SUBMIT → 4) В сетке появляется вторая карточка |
| **UC-3: Дубликат** | 1) Moscow уже в списке → 2) Пользователь снова вводит `Moscow` → 3) Запрос не отправляется → 4) Показывается сообщение «You already know the weather for Moscow...» |
| **UC-4: Неверный город** | 1) Пользователь вводит `zzzzinvalid` → 2) API возвращает ошибку → 3) Показывается «Please search for a valid city 😩» |

---

## 3.4 Внешний API (OpenWeatherMap)

| Метод | URL | Назначение | Пример |
|-------|-----|------------|--------|
| GET | `https://api.openweathermap.org/data/2.5/weather` | Текущая погода по названию города | `?q=London&appid=KEY&units=metric` |
| GET | `https://openweathermap.org/img/wn/{icon}@2x.png` | Иконка погоды | `.../01d@2x.png` |

**Пример ответа (фрагмент):**

```json
{
  "name": "London",
  "sys": { "country": "GB" },
  "main": { "temp": 15.42 },
  "weather": [{ "main": "Clouds", "description": "overcast clouds", "icon": "04d" }]
}
```
