# Cannery — Береговский консервный завод

Корпоративный сайт-портфолио для несуществующего консервного завода в г. Берегово (Закарпатье). REST API бэкенд на Spring Boot.

## Стек

- Java 21, Gradle (Kotlin DSL)
- Spring Boot 4.0.6, Spring Web MVC, Spring Data JPA
- Liquibase (миграции БД)
- MapStruct (маппинг entity ↔ DTO)
- H2 (по умолчанию) / PostgreSQL (профиль `postgres`)

## Запуск

```bash
# H2 (по умолчанию, БД в памяти)
./gradlew bootRun

# PostgreSQL
./gradlew bootRun --args='--spring.profiles.active=postgres'
```

## Структура проекта

```
src/
└── main/
    ├── java/com/postalcode/cannery/
    │   ├── CanneryApplication.java          # Точка входа
    │   ├── web/
    │   │   ├── config/
    │   │   │   └── WebConfig.java           # CORS, конвертеры, etc.
    │   │   ├── controller/
    │   │   │   ├── AuthController.java      # POST /auth/login, /auth/register (всегда 401)
    │   │   │   ├── VacancyController.java   # GET/POST /vacancies, POST /vacancies/{id}/apply
    │   │   │   ├── ContactController.java   # POST /contacts
    │   │   │   └── ProductController.java   # GET /products
    │   │   ├── request/                     # DTO для входящих запросов
    │   │   ├── response/                    # DTO для ответов
    │   │   └── GlobalExceptionHandler.java  # @ControllerAdvice
    │   ├── persistence/
    │   │   ├── model/                       # JPA-сущности
    │   │   │   ├── Vacancy.java
    │   │   │   ├── JobApplication.java
    │   │   │   ├── ContactMessage.java
    │   │   │   └── Product.java
    │   │   └── repository/                  # Spring Data JPA интерфейсы
    │   └── service/                         # Бизнес-логика
    └── resources/
        ├── application.yaml                 # Конфигурация (H2 по умолчанию)
        └── db/changelog/
            ├── db.changelog-master.yaml
            └── changes/
                ├── 001-create-vacancies-table.sql
                ├── 002-create-job-applications-table.sql
                ├── 003-create-contact-messages-table.sql
                ├── 004-create-products-table.sql
                └── 005-seed-data.sql         # Демо-данные
```

## API Endpoints

| Метод | Путь | Описание |
|-------|------|----------|
| `GET` | `/vacancies` | Список вакансий |
| `GET` | `/vacancies/{id}` | Карточка вакансии |
| `POST` | `/vacancies/{id}/apply` | Отклик на вакансию (имя, email, телефон, PDF-резюме, сообщение) |
| `POST` | `/contacts` | Форма обратной связи |
| `POST` | `/auth/login` | Заглушка → 401 |
| `POST` | `/auth/register` | Заглушка → 401 |
| `GET` | `/products` | Каталог продукции |

## Профили

- **default** — H2 in-memory, не требует внешней БД
- **postgres** — PostgreSQL (`localhost:5432/cannery`, переменные `DB_USERNAME`/`DB_PASSWORD`)
