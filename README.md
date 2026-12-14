# Вычислитель отличий (JS)

[![CI](https://github.com/Inseall/frontend-project-46/actions/workflows/ci.yml/badge.svg)](https://github.com/Inseall/frontend-project-46/actions/workflows/ci.yml)

[![hexlet-check](https://github.com/Inseall/frontend-project-46/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/Inseall/frontend-project-46/actions)

Узнаете, как создавать cli приложения, парсить и форматировать данные в json, yaml. Научитесь проектировать архитектуру приложений. А также писать unit-тесты.

Учебный проект Хекслета: https://ru.hexlet.io/programs/frontend
Как это должно работать: https://asciinema.org/a/Pe6QypnLEmFWssNAjCOJN1iii

## Стек

- JavaScript

## Установка

<!-- Опишите установку: клонирование, зависимости, переменные окружения -->

```bash
git clone https://github.com/Inseall/frontend-project-46.git
cd frontend-project-46
```

## Использование

Сравнение примеров из проекта:

```bash
node bin/gendiff.js __fixtures__/file1.json __fixtures__/file2.json
```

[Запись примера в формате asciicast](demo.cast). Чтобы воспроизвести её при установленной утилите asciinema, выполните `asciinema play demo.cast`.

Сравнение YAML-файлов:

```bash
node bin/gendiff.js __fixtures__/file1.yml __fixtures__/file2.yaml
```

[Запись примера YAML](demo-yaml.cast) можно воспроизвести командой `asciinema play demo-yaml.cast`.
Сравнение вложенных структур (формат `stylish` используется по умолчанию):

```bash
node bin/gendiff.js __fixtures__/nested1.json __fixtures__/nested2.json
```

[Запись примера](demo-nested.cast) можно воспроизвести командой `asciinema play demo-nested.cast`.

Формат `plain` показывает только изменения и полный путь к каждому свойству.

```bash
node bin/gendiff.js --format plain __fixtures__/nested1.json __fixtures__/nested2.json
```

[Демонстрация plain](demo-plain.cast) воспроизводится командой `asciinema play demo-plain.cast`.


Формат JSON содержит структурированное дерево различий.

```bash
node bin/gendiff.js --format json __fixtures__/file1.json __fixtures__/file2.json
```

[Демонстрацию JSON](demo-json.cast) можно воспроизвести командой `asciinema play demo-json.cast`.

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.




