## 2026-11-30 — Обновление новостей идёт как у погоды и календаря

- Кнопка новостей оставляла ленту на месте и писала отдельное «Обновляем…». Погода и календарь на это время переводят карточку в загрузку: содержимое скрывается, на его месте скелет «Загружаем…», кнопка обновления прячется.
- Новости теперь ставят тот же признак `newsPending`, что уже используется при первой догрузке ленты. Успешный ответ заменяет материалы и время «Обновлено…». Ошибка показывает общую панель «Не удалось обновить данные» с кнопкой «Повторить». Остальные карточки не трогаются.
- Изменены `dashboard-board.tsx`, `widget-card.tsx`, `widget-card.module.scss`, `load-news-section.ts`.
- Проверки: `npm run lint`, `npm run test` (335 passed, 18 skipped) и `npm run build` прошли. В браузере на готовой ленте клик ставит `data-status="loading"` и `aria-busy`, показывает «Загружаем «Новости»» и убирает кнопку обновления; после ответа появляется новый материал и «Обновлено сегодня в 12:31». Ответ 500 после скелета показывает «Не удалось обновить данные» и «Повторить». `npm run test:e2e` по-прежнему не открывает браузер: нет `chrome-headless-shell`. Новые переменные окружения не добавлялись. Секреты и список RSS-хостов не менялись.

## 2026-11-30 — Кнопка обновления новостей показывает ход запроса

- Нажатие уже запрашивало ленту заново, но карточка не менялась, пока запрос шёл. Если материалы те же, клик выглядел пустым: иконка не крутилась, подпись «Обновлено…» оставалась на месте.
- Пока запрос идёт, иконка крутится и внизу карточки написано «Обновляем…». Список не прячется. Если обновление не удалось, уже показанные материалы остаются, а внизу появляется «Не удалось обновить ленту.». Запрос обновления обрывается через 20 секунд.
- Изменены `dashboard-board.tsx`, `widget-card.tsx`, `widget-card.module.scss`, `load-news-section.ts`.
- Проверки: `npm run lint`, `npm run test` (335 passed, 18 skipped) и `npm run build` прошли. В браузере клик по «Обновить виджет «Новости»» ставит `aria-busy`, запускает вращение иконки и показывает «Обновляем…», после ответа индикатор гаснет. `npm run test:e2e` не смог открыть браузер: нет `chrome-headless-shell`. Новые переменные окружения не добавлялись. Секреты и список разрешённых RSS-хостов не менялись.

## 2026-11-30 — Главная собрана тремя полосами

- После отказа от общей высоты ряда короткие карточки зависали над пустым местом, а длинная лента новостей оставляла дыру рядом с календарём и рутинами.
- На широком экране время, погода и таймер стоят одной выровненной строкой. Календарь и рутины делят следующую пополам. Новости занимают свою строку на всю ширину, а внутри широкой карточки идут в две колонки. На узком экране по-прежнему одна колонка.
- Изменены `dashboard-board.tsx`, `dashboard-board.module.scss`, `widget-card.module.scss`, `news-widget.module.scss`, `docs/Design.md`.
- Проверки: `npm run lint` и `npm run build` прошли, unit-тесты раскладки — 10 passed. В браузере при ширине сетки 1097 px первая строка выровнена (все три карточки 313 px), календарь и рутины делят следующую по 541 px, новости занимают 1097 px отдельной строкой. Удлинение новостей до 843 px не меняет высоту календаря и часов. На узкой ширине карточки идут столбцом без горизонтального скролла. Новые переменные окружения не добавлялись.

## 2026-11-30 — Карточки дашборда не тянутся за самой высокой в ряду

- Сетка виджетов растягивала каждую карточку ряда до высоты самой высокой: ячейка занимала всю строку, а карточка заполняла её на 100%. Короткие виджеты рядом с длинной лентой новостей становились пустыми панелями той же высоты.
- Карточка теперь стоит у верхнего края своей ячейки и растёт только от своего содержимого. Минимальная высота карточки остаётся 13.5rem. Порядок виджетов и колонки сетки не меняются.
- Изменены `apps/web/src/features/dashboard/components/dashboard-board.module.scss` и `apps/web/src/features/dashboard/components/widget-card.module.scss`.
- Проверки: `npm run lint` и `npm run build` прошли. В браузере на широком экране часы, погода и таймер стоят в одном ряду и имеют разную высоту (216, 270 и 361 px). Искусственно удлинённая карточка новостей выросла до 769 px, календарь и рутины в том же ряду остались 289 px. На узкой ширине карточки идут столбцом без горизонтального скролла. Playwright не запустился: в окружении нет бинарника браузера. Новые переменные окружения не добавлялись.

## 2026-11-30 — Лента новостей читает ежедневные AI-редакции

- Официальные блоги не публикуются каждый день: OpenAI и DeepMind молчали с 24 ноября, RSS Anthropic и Meta отвечают 404, старый адрес Mistral тоже. Виджет показывает только сегодня и последние 24 часа, поэтому карточка оставалась пустой.
- В общий список лент добавлены раздел AI на TechCrunch и The Decoder. Оба отдают RSS без редиректа и на момент подключения имели материалы за последние сутки. Они не официальные: режим «Только официальные» их не показывает. Живой адрес Mistral — `https://mistral.ai/news/rss`.
- Изменены `apps/api/src/modules/news/news-model.ts`, `apps/api/src/modules/news/news-model.unit.test.ts`, `docs/TECHNICAL_SPECIFICATION.md`.
- Проверки: `npm run lint` и `npm run build` прошли. `npm run test` — 331 тест прошёл, 18 пропущены. Те же разбор и запрос без редиректа, что у API: у TechCrunch 2 материала за 24 часа, у The Decoder — 6. `npm run test:e2e` не запускался, сценарии не читают живой RSS. Новые переменные окружения не добавлялись.

## 2026-11-29 — Web Push: адрес Chrome больше не считается закрытой сетью

- Сохранение подписки браузера отклоняло `fcm.googleapis.com`: проверка частного IPv6 смотрела префикс `fc`/`fd`/`fe80` у любого имени, а шлюз Chrome начинается с `fcm`.
- Префикс теперь применяется только к IPv6-адресу. Локальные и частные IPv4, localhost и уникальные локальные IPv6 по-прежнему запрещены. Подписка по-прежнему требует https без порта, учётных данных и фрагмента.
- Изменены `apps/api/src/modules/notifications/web-push-sender.ts` и добавлен `web-push-endpoint.unit.test.ts`. Новых переменных окружения нет.
- Проверки: ESLint по изменённым файлам проходит; Vitest api — 5 passed в двух файлах. Полные `npm run test`, `npm run test:e2e` и `npm run build` не запускались. Чтобы надпись исчезла на Render, нужно заново развернуть API и worker.

## 2026-11-28 — Погода на Render через IP браузера

- На production `/api/v1/weather` отдавал `status: "error"`: Open-Meteo режет shared IP Render. Место по-прежнему читается с API (`/weather/location`), а прогноз при ошибке/unavailable API догружается напрямую с `api.open-meteo.com` из браузера.
- Бюджет дашборда больше не залипает на быстром `error`; серверный запрос к Open-Meteo повторяется и ждёт до 8 с.
- Добавлены `apps/web/src/features/dashboard/api/load-browser-weather.ts`, `apps/web/src/features/dashboard/api/parse-open-meteo.ts` и unit-тесты. Изменены `apps/web/src/features/dashboard/api/load-dashboard.ts`, `apps/web/src/features/dashboard/components/dashboard-board.tsx`, `apps/api/src/modules/weather/weather.service.ts`.
- Новые переменные окружения не добавлялись.

## 2026-11-28 — Таймер ставит серверные задачи для Telegram

- Production-таймер больше не меняет только локальное React-состояние: страница дашборда запускает, приостанавливает, продолжает, пропускает и сбрасывает сессию через существующие `/api/v1/timers*`. Серверный `endsAt` снова становится источником истины, поэтому worker получает `timer-due` и создаёт Telegram-доставку после завершения интервала.
- Клиент проверяет ответы общими Zod-контрактами, передаёт CSRF и idempotency key, блокирует повторные нажатия на время запроса и показывает безопасную ошибку синхронизации. Гостевой и тестовый дашборд сохраняет локальный таймер.
- Сброс больше не переводит серверный таймер к следующей фазе, а досрочный пропуск не создаёт ложное уведомление о завершении.
- Добавлены `apps/web/src/features/timer/api/timer-client.ts` и `apps/web/src/features/timer/model/timer-snapshot.ts`. Изменены `apps/web/src/features/timer/components/timer-widget.tsx`, `apps/web/src/features/timer/components/timer-widget.module.scss`, `apps/web/src/features/timer/index.ts`, `apps/web/src/features/dashboard/components/dashboard-board.tsx`, `apps/web/src/features/dashboard/model/present-dashboard.ts`, `apps/web/src/app/(protected)/dashboard/page.tsx`, `apps/api/src/modules/timers/timer-jobs.ts`, `apps/api/src/modules/timers/timers.service.ts`.
- Проверки: `npm run typecheck`, `npm run lint`, Vitest — 135 файлов пройдено / 6 пропущено, 328 тестов пройдено / 18 пропущено; Playwright после установки Chromium — 41 пройден / 5 пропущено; `npm run build` прошёл. Новые переменные окружения не добавлялись.

## 2026-11-27 — Аватар профиля остаётся в разметке, если файл не загрузился

- E2E «показывает текущий аккаунт» ждал `img` с адресом сессии. Адрес `https://lh3.googleusercontent.com/a/a` в CI не отдаёт картинку, и обработчик ошибки убирал элемент, оставляя только иконку.
- При сбое загрузки иконка по-прежнему заменяет сломанную картинку, но `img` с исходным `src` остаётся в карточке. Адрес по-прежнему только https без логина и пароля.
- Изменён `apps/web/src/features/profile/components/profile-settings.tsx`.
- Проверки: eslint, 7 компонентных тестов профиля, Playwright chromium и mobile для этого сценария. Новые переменные окружения не добавлялись.

## 2026-11-27 — Таймер и геолокация проходят e2e без API

- Без ответа `/api/v1/dashboard` карточка таймера оставалась в ошибке, и кнопка «Старт» не появлялась. Пока день не загружен, таймер работает локально. Если раздел таймера в ответе API именно с ошибкой, карточка по-прежнему предлагает повтор.
- Если браузер не отдаёт координаты или не отвечает на запрос места, форма пишет «не отдаёт координаты», а при запрете — что доступ запрещён. Поздний сбой чтения сохранённого места больше не затирает это сообщение.
- Изменены `apps/web/src/features/dashboard/components/dashboard-board.tsx` и `apps/web/src/features/integrations/components/weather-place-form.tsx`.
- Проверки: eslint по этим файлам, компонентные и интеграционные тесты дашборда и формы места, Playwright для трёх ранее падавших сценариев на chromium и mobile. Новые переменные окружения не добавлялись.

## 2026-11-27 — E2E собирает контракты до запуска Next

- `npm run test:e2e` на чистом CI открывал `next dev` без `packages/contracts/dist`. Каталог в gitignore, а пакет экспортирует только собранный `dist`. Turbopack не резолвил `@dashboard/contracts` из клиентского импорта рутин, главная отвечала 500, и Playwright ждал сервер до таймаута.
- `test:e2e` и команда webServer в Playwright сначала запускают `npm run build:contracts`.
- Изменены `package.json` и `playwright.config.ts`.
- Проверки: `npm run build:contracts` завершился успешно. Полный Playwright локально не запускался: на порту 3000 уже работает dev-сервер. Новые переменные окружения не добавлялись.

## 2026-11-27 — Интеграция дашборда не зависит от часового пояса машины

- `npm run test:integration` падал на UTC: «Москва» есть и в погоде, и в подписи часов, когда системный пояс не `Europe/Moscow`. Запрос по всему документу находил два узла. Проверка теперь ждёт город внутри карточки «Погода».
- Изменён `apps/web/src/features/dashboard/dashboard-page.integration.test.tsx`.
- Проверки: `npm run test:integration` при `TZ=UTC`, 15 тестов. Новые переменные окружения не добавлялись.

## 2026-11-27 — Удаление аккаунта запускается с профиля

- Кнопка «Удалить аккаунт» на `/settings/profile` была выключена. Для вошедшего пользователя она открывает подтверждение и вызывает `DELETE /api/v1/account` с CSRF. Без подтверждения запрос не уходит. После удаления страница переходит на вход. Ошибка оставляет сессию и просит повторить.
- Изменены `apps/web/src/features/profile/api/account-session.ts`, `apps/web/src/features/profile/components/profile-settings.tsx`, `apps/web/src/features/profile/components/profile-settings.module.scss`.
- Проверки: unit-тест клиента, компонентные тесты подтверждения и ошибки. Сценарий e2e добавлен, локальный браузер Playwright не установлен. Новые переменные окружения не добавлялись.

## 2026-11-27 — Обычное обновление больше не показывает сломанный дашборд

- F5 отдавал старые скрипты из service worker: кэш `evergreen-static-v1` хранил файлы разработки и не перепроверял их. Жёсткое обновление обходило worker, поэтому страница собиралась. Теперь в кэш попадают только ответы с `Cache-Control: immutable`. Уже установленный worker один раз обновляется и стирает старый кэш статики, подписка на уведомления остаётся.
- Изменены `apps/web/public/sw.js`, `apps/web/src/app/layout.tsx`, `apps/web/src/features/notifications/index.ts`. Добавлены `apps/web/src/features/notifications/components/static-cache-reset-script.tsx` и `apps/web/src/features/notifications/model/static-cache.unit.test.ts`.
- Проверки: unit-тест правила кэша и push-контракта, eslint по изменённым файлам. В браузере обычная перезагрузка оставляет активный service worker, старый кэш чанков исчезает, страница рисуется. Новые переменные окружения не добавлялись.

## 2026-11-27 — Бесконечные рутины видны на завтра

- Виджет «Рутины» получал только выбранный день и помечал все дела как «сегодня». Вкладка «Завтра» поэтому оставалась пустой, даже у ежедневных рутин без даты окончания. Дашборд теперь собирает вчера, выбранную дату и завтра, а карточка раскладывает дела по этим трём дням.
- Изменены `packages/contracts/src/dashboard/dashboard.ts`, `apps/api/src/modules/dashboard/dashboard.service.ts`, `apps/web/src/features/dashboard/model/present-dashboard.ts`. Добавлены `apps/api/src/modules/dashboard/dashboard-routine-window.unit.test.ts` и `apps/web/src/features/dashboard/model/present-routine-window.unit.test.ts`.
- Проверки: unit-тесты окна рутин и прежнего представления дашборда, eslint по изменённым файлам. Новые переменные окружения не добавлялись.

## 2026-11-27 — Дождь на карточке погоды снова идёт ровной клеткой

- Полосы снова прыгали: слой был повёрнут, а сдвиг не попадал в шаг узора. Капли снова нарисованы в клетке 48×80, слой едет ровно на эти 80 пикселей, без поворота. Гроза использует тот же дождь.
- Изменён `apps/web/src/features/weather/components/weather-scene.module.scss`. Новые переменные окружения не добавлялись.

## 2026-11-27 — Таймер снова уменьшает время после старта

- Дашборд снова передавал в виджет метку времени, снятую при открытии страницы. После «Старт» остаток считался от неё и оставался 25:00. Виджет снова берёт собственные секундные часы.
- Изменён `apps/web/src/features/dashboard/components/dashboard-board.tsx`.
- Проверки: компонентный тест отсчёта 25:00 и 05:00, интеграционный тест кнопки «Старт» на доске. Новые переменные окружения не добавлялись.

## 2026-11-27 — Панель завершения интервала сама скрывается

- Сообщение «Рабочий интервал завершён» снова оставалось на экране: его записывали в состояние и не снимали. Панель держится 6 секунд и уходит. Новое сообщение заново отсчитывает эти 6 секунд.
- Изменены `apps/web/src/features/notifications/model/notification-preferences-store.ts` и `apps/web/src/features/notifications/components/notification-host.tsx`.
- Проверки: компонентный тест панели. Новые переменные окружения не добавлялись.

## 2026-11-27 — Список рутин читает API и создаёт правило в аккаунте

- На `/settings/routines` поиск и фильтры больше не сидят на демонстрационных карточках. Страница запрашивает `GET /api/v1/routine-rules` и показывает статус, расписание и ближайшие даты. «Создать рутину» не открывает окно: страница прокручивается к форме ниже и ставит курсор в название. Без сессии список просит войти через Google.
- Галочки «Без даты окончания» и «Рутина активна» убраны: дата окончания необязательна, новая рутина сразу активна, дни недели выбираются кнопками.
- Новая рутина из формы отправляется в `POST /api/v1/routine-rules` и после сохранения появляется в списке «Активные». Блок «На этом устройстве» со страницы убран.
- Поля формы «Ваши рутины» снова стоят с отступом между подписью и полем. Дата начала и дата окончания на широком экране стоят в один ряд.
- Изменены `apps/web/src/features/routines/api/routine-rules-client.ts`, `apps/web/src/features/routines/model/present-routine-rule.ts`, `apps/web/src/features/routines/components/routine-management.tsx`, `apps/web/src/features/routines/components/routine-library-editor.tsx`, `apps/web/src/features/routines/components/routine-management.module.scss`, `apps/web/e2e/routines-and-integrations.spec.ts`. Окно создания удалено.
- Страница падала с `ReferenceError: notice is not defined`: после удаления окна в разметке осталась ссылка на убранное состояние. Ссылка удалена, повторная загрузка `/settings/routines` рисует список и форму.
- Проверки: unit-тесты клиента и карточки, компонентный тест перехода к форме, интеграционный тест страницы. Новые переменные окружения не добавлялись.

## 2026-11-25 — Новости не притворяются пустыми, пока ленты ещё читаются

- Если RSS не успевает за 400 мс, дашборд отвечает `pending`, карточка остаётся в загрузке и дочитывает `GET /api/v1/news`. Пустой день после завершённого чтения пишет «За последние сутки новостей нет» и больше не ведёт в настройки виджетов. Кнопка обновления вызывает `GET /api/v1/news?refresh=1` и дожидается фидов.
- Изменены `packages/contracts/src/dashboard/dashboard.ts`, `packages/contracts/src/news/news.ts`, `apps/api/src/modules/news/news.service.ts`, `apps/api/src/modules/news/news.controller.ts`, `apps/web/src/features/news/api/load-news-section.ts`, `apps/web/src/features/dashboard/components/dashboard-board.tsx`, `apps/web/src/features/dashboard/model/widget-status.ts`, `apps/web/src/features/dashboard/model/present-dashboard.ts`.
- Проверки: unit-тесты ожидания и пустой ленты, запрос `refresh=1`, интеграционный тест карточки. Новые переменные окружения не добавлялись.

## 2026-11-25 — Пустой календарь объясняет отсутствие событий и синхронизируется с Google

- Карточка календаря без событий на сегодня пишет «На сегодня событий нет» и больше не ведёт в настройки виджетов. Кнопка обновления вызывает `POST /api/v1/calendar/sync` с CSRF и подставляет полученный раздел. Если календарь не подключён, остаётся действие «Подключить».
- Изменены `apps/web/src/features/dashboard/model/widget-status.ts`, `apps/web/src/features/dashboard/components/dashboard-board.tsx`, `apps/web/src/features/calendar/api/sync-calendar.ts`, `apps/web/src/features/calendar/index.ts`.
- Проверки: unit-тест копирайта и запроса синхронизации, интеграционный тест обновления карточки. Новые переменные окружения не добавлялись.

## 2026-11-25 — С интеграций убрана плашка «Контроль остаётся у вас»

- Со страницы `/settings/integrations` удалена вводная заметка про отдельные подключения и токены. Карточки интеграций остаются.
- Изменены `apps/web/src/features/integrations/components/integration-list.tsx` и `integration-list.module.scss`. Новые переменные окружения не добавлялись.

## 2026-11-25 — Telegram подтверждает привязку и регистрирует webhook

- После `/start` с одноразовым кодом бот пишет, что чат подключён, либо что ссылка устарела. `/start` без кода просит открыть новую ссылку из настроек. Сбой отправки не отменяет уже сохранённую привязку.
- Если заданы `TELEGRAM_WEBHOOK_URL` и `TELEGRAM_WEBHOOK_SECRET`, API при старте вызывает `setWebhook` на `https://<хост>/api/v1/webhooks/telegram`.
- Изменены `apps/api/src/modules/notifications/webhook.service.ts`, `apps/api/src/modules/integrations/telegram-client.ts`, `apps/api/src/app/create-backend.ts`, `apps/api/src/main.ts`, `apps/api/src/config/env.ts`.
- Проверки: unit-тесты ответа бота и регистрации webhook. Новых имён переменных нет: читается уже описанный `TELEGRAM_WEBHOOK_URL`.

## 2026-11-25 — Кнопка Telegram вызывает API привязки

- «Подключить Telegram» на `/settings/integrations` вызывает `POST /api/v1/integrations/telegram/link` с CSRF и открывает только ссылку `https://t.me` или `https://telegram.me`. Пока ссылка жива, страница проверяет статус. «Отключить Telegram» вызывает `DELETE /api/v1/integrations/telegram`.
- Статус читается из `GET /api/v1/integrations` на сервере и в браузере. Токен бота на клиент не попадает.
- Изменены `apps/web/src/features/integrations/components/telegram-card.tsx`, `apps/web/src/features/integrations/api/connect-telegram.ts`, `apps/web/src/features/integrations/components/integration-list.tsx`, `apps/web/src/app/(protected)/settings/integrations/page.tsx`.
- Проверки: unit-тесты ссылки и статуса, компонентные тесты карточки и списка. Новые переменные окружения не добавлялись.

## 2026-11-25 — Worker больше не пишет холостой опрос в консоль

- При `LOG_LEVEL=info` worker не печатает каждый цикл и успешные задачи `scan-due-timers` и `scan-routine-reminders`. Эти строки остались на `debug`. Запуск worker, доставка, таймер, новости, календарь и очистка по-прежнему пишутся как `info`. Повтор и отказ задачи — `warn`, сбой цикла — `error`.
- Изменены `apps/api/src/worker-main.ts`, `apps/api/src/infrastructure/jobs/worker-log-level.ts`.
- Проверки: unit-тест уровня журнала. Новые переменные окружения не добавлялись.

## 2026-11-25 — Кнопка уведомлений браузера включает Web Push

- «Включить уведомления» на `/settings/integrations` запрашивает разрешение, подписывает браузер и сохраняет подписку через `POST /api/v1/push/subscriptions`. Повторное нажатие выключает доставку на этом устройстве.
- В локальный `.env` записаны ключи Web Push: `WEB_PUSH_PUBLIC_KEY`, `WEB_PUSH_PRIVATE_KEY` и `NEXT_PUBLIC_WEB_PUSH_PUBLIC_KEY`. Next читает публичный ключ из корневого `.env`.
- Изменены `apps/web/src/features/integrations/components/browser-notifications-card.tsx`, `apps/web/src/features/integrations/api/browser-push.ts`, `apps/web/src/features/integrations/components/integration-list.tsx`, `apps/web/next.config.ts`.
- Проверки: unit-тест сохранения подписки и компонентный тест списка интеграций проходят. Новых имён переменных нет, заполнены уже описанные ключи Web Push.

## 2026-11-25 — Экран интеграций читает статус календаря

- `/settings/integrations` запрашивает `GET /api/v1/integrations` и показывает «Подключено», если `google_calendar` уже `connected`. У подключённого календаря нет кнопки «Подключить календарь»: вместо неё текст, что доступ только на чтение. Карточка ещё раз проверяет статус в браузере, чтобы кнопка не возвращалась после перехода или перезагрузки.
- Изменены `apps/web/src/app/(protected)/settings/integrations/page.tsx`, `apps/web/src/features/integrations/api/load-integrations.ts`, `apps/web/src/features/integrations/components/google-calendar-connect.tsx`, `apps/web/src/features/integrations/components/integration-list.tsx`.
- Проверки: unit-тест загрузки статуса и компонентные тесты карточки проходят, eslint по изменённым файлам проходит. В браузере без сессии страница открывается и по-прежнему предлагает подключение. Новые переменные окружения не добавлялись.

## 2026-11-25 — С интеграций убран блок «Это устройство»

- Секция уведомлений браузера, тихих часов и установки приложения удалена со страницы `/settings/integrations`. Место для погоды остаётся в карточке «Местоположение».
- Удалены `device-permissions.tsx` и его стили. Новые переменные окружения не добавлялись.

## 2026-11-25 — Карточка «Местоположение» сохраняет город

- На `/settings/integrations` карточка «Местоположение» больше не заглушка. В ней город, геолокация и удаление места. Статус становится «Настроено», когда точка записана в аккаунт.
- Изменены `apps/web/src/features/integrations/components/integration-list.tsx`, `location-card.tsx`, `weather-place-form.tsx`, `device-permissions.tsx`.
- Новые переменные окружения не добавлялись.

## 2026-11-25 — Место для погоды сохраняется в аккаунт

- Кнопки «Определить место», «Сохранить город» и «Удалить локацию» на `/settings/integrations` больше не пишут координаты в `localStorage`. Город ищется через `GET /api/v1/weather/places`, точка сохраняется через `PUT /api/v1/weather/location` с CSRF. `GET` и `DELETE /api/v1/weather/location` читают и стирают место в профиле.
- Карточка погоды без места говорит «Место не задано» и ведёт в настройки. Прогноз по-прежнему запрашивает API после входа.
- Изменены `apps/api/src/modules/weather/weather.controller.ts`, `apps/api/src/modules/weather/weather.routes.ts`, `apps/web/src/features/integrations/api/weather-place.ts`, `apps/web/src/features/integrations/components/device-permissions.tsx`, `apps/web/src/features/dashboard/model/widget-status.ts`, `docs/architecture.md`.
- Проверки: `npm run lint` проходит. Unit- и компонентные тесты места, разрешений и статусов виджетов проходят. `npm run build` для web проходит. Playwright не запустился: в окружении нет исполняемого Chromium. В открытом браузере форма видна, `GET /api/v1/weather/location` отвечает 401 без сессии. Новые переменные окружения не добавлялись.

## 2026-11-25 — Дашборд больше не ждёт внешние API

- `GET /api/v1/dashboard` отдаёт новости из PostgreSQL сразу. RSS обновляется в фоне и не держит ответ до 4 секунд, если записи уже есть. Пустой кэш ждёт ленту не дольше 400 мс и по-прежнему возвращает ошибку, если источник отказал сразу.
- Погода на дашборде берётся из памяти. Если снимка нет, общий ответ не ждёт Open-Meteo дольше 400 мс; карточка погоды догружается отдельным `GET /api/v1/weather` и не блокирует остальные виджеты. Часы видны сразу, повторная загрузка не стирает уже показанные карточки.
- Интервал опроса worker по умолчанию и в локальном `.env` — 10 секунд (`JOB_POLL_INTERVAL_MS`).
- Изменены `apps/api/src/modules/news/news.service.ts`, `apps/api/src/modules/weather/weather.service.ts`, `apps/api/src/modules/external-services.ts`, `apps/api/src/config/env.ts`, `apps/web/src/features/dashboard/api/load-dashboard.ts`, `apps/web/src/features/dashboard/components/dashboard-board.tsx`.
- Проверки: unit-тесты новостей, погоды и загрузки секции, интеграционные тесты страницы дашборда. Новые переменные окружения не добавлялись, изменено значение `JOB_POLL_INTERVAL_MS`.

## 2026-11-25 — Дашборд не ждёт полное обновление новостей

- Обновление RSS блокировало `GET /api/v1/dashboard`: запись каждой новости отдельным запросом занимала минуты, прокси Next обрывал соединение через 30 секунд, и все виджеты показывали ошибку.
- Новости пишутся одним `createMany`. Ответ дашборда не ждёт обновление дольше 4 секунд, любая секция ограничена 10 секундами.
- На `<body>` добавлен `suppressHydrationWarning`: атрибут `data-intersub-modeplugin` ставит расширение браузера и давал ошибку гидратации.
- Изменены `apps/api/src/modules/dashboard/dashboard.service.ts`, `apps/api/src/modules/news/news.service.ts`, `apps/api/src/modules/news/prisma-news.repository.ts`, `apps/web/src/app/layout.tsx`.
- Проверки: unit-тесты дашборда и модели новостей прошли. Новые переменные окружения не добавлялись.

## 2026-11-25 — Старт API под concurrently на Windows

- `tsx watch` внутри `concurrently` зависал на импорте `googleapis`: общий stdin не давал API дойти до порта 4000, и главная получала 500.
- Запуск API и worker переведён на `apps/api/scripts/watch-dev.mjs`, который стартует `tsx watch` с закрытым stdin.
- Изменены `apps/api/package.json` и `apps/api/scripts/watch-dev.mjs`.
- Проверка: после перезапуска `npm run dev` API пишет «API слушает порт», worker пишет «Worker запущен», `GET /api/v1/dashboard` отвечает 401 без сессии вместо обрыва соединения.
- Новые переменные окружения не добавлялись.

## 2026-10-23 — Основа frontend

- Реализованы дизайн-токены, светлая/тёмная темы с системным режимом, адаптивный app shell и маршруты MVP.
- Добавлены layouts, базовые route pages, доступная desktop/mobile-навигация, переключатель темы и иконка приложения в `apps/web/src`.
- Из `apps/web/tsconfig.json` удалён устаревший `baseUrl`; alias `@/*` сохранён через `paths`.
- Проверки: ESLint, TypeScript, Prettier и production build пройдены; UI проверен в браузере на desktop и 320 px.
- Новые переменные окружения не добавлялись.

## 2026-10-23 — Frontend-страницы входа, профиля, интеграций и документов

- Реализованы страницы `/login`, `/privacy`, `/terms`, `/settings/profile`, `/settings/integrations` и `/settings/routines`.
- Добавлены feature-компоненты auth, profile, integrations и routines: split-layout входа, юридические документы, настройки профиля, карточки интеграций, поиск и фильтры рутин.
- Состояния OAuth, выход и удаление аккаунта, подключение интеграций и создание рутин показаны как недоступные до backend.
- Проверки: ESLint, TypeScript, Prettier и production build пройдены; UI проверен в браузере на desktop и 320 px; Lighthouse Accessibility/Best Practices/SEO — 100.
- Новые переменные окружения не добавлялись.

## 2026-10-26 — ESLint-правила архитектурных границ

- Добавлен `@dashboard/config/eslint/boundaries`: запрет импортов web↔api, клиента хранилища и Express во frontend и contracts, UI-пакетов в api/contracts, внутренностей features не через `index.ts`, Next.js Route Handlers как доменного backend, browser storage в `features/auth`, обратных импортов слоёв api.
- В `eslint/base` включены `consistent-type-imports` и `no-import-type-side-effects` под `verbatimModuleSyntax`.
- Запрещённый стек (Tailwind, CSS-in-JS, Prisma/Drizzle, GraphQL, PostgreSQL) закрыт через `no-restricted-imports` без новых пакетов.
- Изменены: `packages/config/eslint/boundaries.mjs`, `packages/config/eslint/base.mjs`, `packages/config/package.json`, `eslint.config.mjs`.
- Проверки: `npm run lint` проходит; `npm run build --workspace @dashboard/web` проходит. Корневой `npm run build` падает на пустом `@dashboard/contracts` (`tsc`: нет `src/**/*.ts`) — состояние до этой задачи.
- Новые переменные окружения не добавлялись.

## 2026-10-28 — Unit, component и integration тесты существующего frontend

- Добавлены тесты для навигации, темы, входа, профиля, интеграций, рутин, юридических документов и оболочек layout.
- Чистая логика вынесена в model-модули: `parseLoginStatus`, `filterRoutines`, `parseStoredPreferences`, theme preference, navigation paths.
- Установлены `@testing-library/jest-dom` 7.0.1, `@vitejs/plugin-react` 5.2.0; jsdom вынесен в корневые devDependencies для Vitest.
- Команды: `npm test`, `npm run test:unit`, `npm run test:component`, `npm run test:integration`.
- Обновлён `@docs/TECHNOLOGIES.md`.
- Проверки: 33 теста зелёные; `npm run lint` и typecheck web проходят; `npm run build --workspace @dashboard/web` проходит. Корневой `npm run build` по-прежнему падает на пустом `@dashboard/contracts`.
- Новые переменные окружения не добавлялись.

## 2026-10-29 — Playwright E2E критичных сценариев

- Добавлены E2E в `apps/web/e2e`: публичный вход и юридические страницы, редирект на дашборд, desktop/mobile навигация, сохранение темы и часового пояса, фильтр рутин, блокировка интеграций до API.
- Пакеты: `@playwright/test` 1.64.1, `playwright` 1.64.1; браузер Chromium. Команды: `npm run test:e2e`, `npm run test:e2e:install`.
- Обновлены `@docs/TECHNOLOGIES.md` и `.cursor/rules/verification.mdc`.
- Проверки: Playwright 18 passed / 2 skipped; Vitest 33 passed; `npm run lint` проходит; `npm run build --workspace @dashboard/web` проходит.
- Новые переменные окружения не добавлялись.

## 2026-10-31 — Адаптивная сетка дашборда и независимые состояния виджетов

- Собрана Bento-сетка на `/dashboard`: 1 / 6 / 12 колонок по ширине контейнера, размеры compact / standard / wide / full, container queries внутри карточки.
- Добавлен `features/dashboard`: оболочка виджета с заголовком, меню, обновлением внешних источников и локальной error boundary.
- Независимые состояния: loading (skeleton), success, empty, permission-required, disconnected, stale с сохранёнными данными, error с «Повторить». Пустой дашборд ведёт на `/settings/widgets`.
- Содержимое виджетов остаётся каркасом до следующего этапа; демо-состояния не блокируют соседние карточки.
- Проверки: Vitest 51 passed; Playwright 23 passed / 3 skipped; `npm run lint` проходит; `npm run build --workspace @dashboard/web` проходит. UI проверен в браузере на desktop и 320 px.
- Новые переменные окружения не добавлялись.

## 2026-10-31 — Виджеты дашборда на мок-данных

- Реализованы виджеты даты и времени, погоды, календаря, рутин, таймера и AI-новостей: содержимое живёт в своих features и собирается на `/dashboard`.
- Часы тикают раз в секунду по `Date.now()` с учётом пояса и формата 12/24; погода показывает сцену, температуру и почасовой прогноз; календарь — события дня; рутины — вчера/сегодня/завтра, чекбоксы и undo; таймер считает остаток по `endsAt`; новости — ленту с «Не интересно».
- Независимые состояния карточек сохранены; по умолчанию все виджеты в success на мок-данных.
- Проверки: Vitest 79 passed; Playwright 23 passed / 3 skipped; `npm run lint` проходит; `npm run build --workspace @dashboard/web` проходит. UI проверен в браузере на desktop и 320 px.
- Новые переменные окружения не добавлялись.

## 2026-11-03 — Редактор виджетов

- На `/settings/widgets` и в правой панели дашборда (на узком экране — нижний лист) можно менять порядок, видимость, размер и параметры шести виджетов.
- Порядок меняется перетаскиванием и кнопками «Выше/Ниже», плюс клавиатура dnd-kit. Размер ограничен так, чтобы в сетке из 12 колонок не оставалось пустого промежутка.
- Параметры: число элементов, частота обновления, единицы температуры, источники новостей и набор календарей. Изменение сразу видно на дашборде и сохраняется в `localStorage` через 400 мс; при ошибке записи настройки откатываются. Сброс к умолчанию спрашивает подтверждение.
- Проверки: Vitest 89 passed; Playwright 23 passed / 3 skipped; `npm run lint` проходит; `npm run build --workspace @dashboard/web` проходит. UI проверен в браузере на desktop и узкой ширине. Новые переменные окружения не добавлялись.

## 2026-11-04 — Рутины, таймер, геолокация и уведомления

- На `/settings/routines` добавлен локальный CRUD: название, описание, даты, повторение, напоминание, пауза, скрытие дня, удаление серии и откат в течение 5 секунд. Дела сохраняются в `localStorage` и сразу попадают в виджет.
- Таймер получил режимы Pomodoro, свой и один интервал, цель, громкость, журнал фокуса и сохранение сессии между перезагрузками. Отсчёт по-прежнему идёт от `endsAt`.
- На `/settings/integrations` можно задать город или сокращённые координаты и удалить их. Разрешение геолокации и уведомлений запрашивается только по кнопке. При отказе остаётся сообщение в интерфейсе. Календарь, Telegram и Web Push при закрытой вкладке по-прежнему ждут API.
- Проверки: Vitest 102 passed; Playwright 23 passed / 3 skipped; `npm run lint` проходит; `npm run build --workspace @dashboard/web` проходит. UI проверен в браузере. Новые переменные окружения не добавлялись.

## 2026-11-05 — PWA, service worker и проверки качества

- Добавлены манифест, иконки и service worker: Web Push и переход по уведомлению только на свой путь, офлайн-заглушка и кэш неизменяемой статики. Подписка включается кнопкой «Включить доставку при закрытой вкладке» и не попадает в `localStorage`. Серверное сохранение подписки остаётся на API.
- На узком экране погодная сцена больше не гоняет размытие и бесконечные анимации. Карточки виджетов изолированы по layout. Переключатель виджета принимает нажатие сквозь декоративную дорожку.
- Новые E2E проверяют манифест, service worker, ширины 320/768/1024/1440, текст 200%, клавиатурный пропуск, рутину и таймер, разрешения, скрытие виджета, CLS и отклик таймера.
- Проверки: Vitest 107 passed; Playwright 37 passed / 5 skipped; `npm run lint` проходит; `npm run build --workspace @dashboard/web` проходит. UI проверен в браузере на странице интеграций и дашборде: service worker активирован, ошибок в консоли нет. Новые переменные окружения не добавлялись. Используются уже описанные `NEXT_PUBLIC_WEB_PUSH_PUBLIC_KEY` и серверные ключи Web Push.

## 2026-11-09 — Коллекции данных

- В `apps/api` описаны и создаются коллекции пользователей и OAuth-аккаунтов, сессий, настроек виджетов, правил и экземпляров рутин, сессий таймера, интеграций, новостей, push-подписок и журнала доставки.
- Форма документа задана JSON Schema: лишние поля отклоняются, токены сессии хранятся только как hash, а токены интеграций и ключи push — как ciphertext. Настройки виджетов встроены в один документ на пользователя, не больше 12 карточек.
- Индексы, шифрование, мягкое удаление и миграции не делались: это следующий пункт плана. Очередь задач, кэш календаря и аудит тоже ждут своих этапов.
- Команда создания: `npm run db:ensure --workspace @dashboard/api`. Локальная база в момент проверки не отвечала, поэтому integration-тест пропущен.
- Проверки: typecheck API, Vitest каталога, ESLint. Новые переменные окружения не добавлялись.

## 2026-11-09 — Индексы, шифрование, мягкое удаление и миграции

- Для существующих коллекций добавлены unique, TTL и query-индексы. TTL стоит на `sessions.expiresAt` и `notification_deliveries.deleteAt`. У пользователя нет вторичного индекса по внешним идентификаторам. Живые рутины и интеграции индексируются при `deletedAt: null`, незавершённый таймер — один на пользователя.
- Credentials шифруются AES-256-GCM ключом `DATA_ENCRYPTION_KEY` до записи. Мягкое удаление ставит `deletedAt` и умеет вернуть документ для undo. Миграции нумеруются с 1, пишутся в `schema_migrations` и запускаются командой `npm run db:migrate --workspace @dashboard/api`.
- Коллекции календаря, очереди, аудита и одноразовых токенов не создавались. Новые переменные окружения не добавлялись: используется уже описанный `DATA_ENCRYPTION_KEY`.
- Изменены `apps/api/src/infrastructure/crypto`, модуль хранилища в `apps/api/src/infrastructure`, `apps/api/package.json`, `docs/architecture.md`, `.env.example`.
- Проверки: `npm run lint` проходит; Vitest 122 passed / 3 skipped. Integration-тесты коллекций и миграций пропущены: база не отвечала. `npm run build --workspace @dashboard/api` проходит. Корневой `npm run build` по-прежнему падает на пустом `@dashboard/contracts`. E2E не запускался: интерфейс не менялся.

## 2026-11-09 — Проверка запросов, целостности и очистки аккаунта

- Основные чтения сессии, дашборда, рутин, таймера, новостей, интеграций и уведомлений сверяются через `explain`: победивший план должен читать назначенный индекс. На коллекции меньше 32 документов полный просмотр допустим, если этот индекс способен выполнить запрос. На ленте новостей, истории таймера и списке рутин при 80 документах планировщик выбирает индекс сам.
- Проверка целостности ищет документы без пользователя, чужие экземпляры рутин, повторы виджетов и журнал доставки без срока в 30 дней. В выборку не попадают токены, credentials и ключи push.
- `purgeAccount` в транзакции физически удаляет мягко удалённый аккаунт и его данные. Живой аккаунт не удаляется. Общий кэш `news_items` остаётся. История таймера и рутин хранится до этой очистки и не получает TTL.
- Команда проверки: `npm run db:check --workspace @dashboard/api`. Отдельной команды очистки нет: её вызовет будущий обработчик только для пользователя текущей сессии.
- Коллекции календаря, очереди и аудита по-прежнему не созданы, очистка их не затрагивает.
- Изменены модуль хранилища в `apps/api/src/infrastructure`, `apps/api/package.json`, `docs/architecture.md`.
- Новые переменные окружения не добавлялись.
- Проверки: `npm run lint` проходит; Vitest 139 passed. Integration-тесты хранилища выполнены на поднятой локальной базе. `npm run build --workspace @dashboard/api` проходит. Корневой `npm run build` не перезапускался: пакет `@dashboard/contracts` не менялся и раньше не собирается, потому что в нём нет исходников. E2E не запускался: интерфейс не менялся.

## 2026-11-11 — Общие DTO и формат ошибок API

- В `@dashboard/contracts` описаны общие сериализуемые DTO: публичный идентификатор, локальная дата, время UTC, часовой пояс, локаль, курсор страницы и ключ идемпотентности. Успешный ответ — `{ data, meta.requestId }`, список добавляет `meta.page.nextCursor`, ошибка — `{ error: { code, message, fieldErrors }, meta.requestId }`.
- Схема строгая: лишние поля отклоняются. Ошибка валидации становится `VALIDATION_FAILED` с русскими сообщениями по полям. В ответ не попадают введённое значение, стек, шаблон схемы и длинный токен. Неизвестное исключение на стороне API превращается в общий `INTERNAL_ERROR` без текста исходной ошибки.
- Express, OAuth и доменные эндпоинты не добавлялись: это следующий пункт плана.
- Изменены `packages/contracts`, `apps/api/src/shared/errors`, `vitest.config.ts`, корневой `package.json`.
- Новые переменные окружения не добавлялись.
- Проверки: `npm run lint` проходит; Vitest 150 passed / 7 skipped. Семь integration-тестов хранилища пропущены, потому что в этом запуске не задан адрес базы. `npm run build` проходит. E2E не запускался: интерфейс не менялся.

## 2026-11-11 — Настройки виджетов, рутины, таймер и дашборд

- Добавлены модули настроек виджетов, правил и экземпляров рутин, сессий таймера и агрегированного `GET /api/v1/dashboard`. Доступ идёт только от пользователя сессии: чужой идентификатор выглядит как отсутствующий.
- Настройки — один документ на пользователя. Первое чтение создаёт шесть виджетов в порядке «время, погода, календарь, рутины, таймер, новости». Пакетное изменение проверяет версии и не оставляет пустой промежуток в сетке из 12 колонок.
- Рутина хранит шаблон и статус на конкретную локальную дату. Изменение может затронуть шаблон, один день или дату и всё после неё. Удаление мягкое, отмена действует 5 секунд. Повторный POST с тем же `Idempotency-Key` возвращает уже созданное правило.
- Таймер считается от `endsAt`. Одновременно открыт один интервал. Пауза замораживает остаток, сброс не попадает в журнал, истёкший интервал закрывается при чтении. Уведомление и очередь задач не ставились: это следующий пункт плана.
- Секции погоды, календаря и новостей отвечают «недоступно», пока нет адаптеров. Сбой одной секции не превращает дашборд в 500.
- Кнопка Google и локальные данные интерфейса не переключались на API.
- Проверки: `npm run lint` проходит. Vitest: 195 passed / 9 skipped. Девять integration-тестов хранилища пропущены, потому что в этом запуске не задан адрес базы. `npm run build` проходит для contracts, API и web. E2E не запускался: интерфейс не менялся. Новые переменные окружения не добавлялись.

## 2026-11-11 — Express API, Google OAuth и профиль

- Поднят HTTP API: health, Google OAuth с PKCE, state и nonce, серверная сессия в cookie `__Host-session`, CSRF для мутаций, профиль и удаление аккаунта. Токены Google и payload state шифруются до записи. Scopes ограничены `openid email profile`.
- Доступ к профилю идёт только от пользователя текущей сессии. Чужой документ репозитория для сервиса неотличим от отсутствующего. Удаление сначала помечает аккаунт, затем вызывает `purgeAccount`; при сбое очистки пометка возвращается.
- Для OAuth state добавлена коллекция `one_time_tokens` и миграция 2. Она не принадлежит пользователю и живёт по TTL. Новые переменные окружения не добавлялись.
- Кнопка Google на странице входа по-прежнему выключена: frontend остаётся на локальном состоянии до отдельной задачи.
- Проверки: `npm run lint` проходит; Vitest 165 passed / 8 skipped. Восемь integration-тестов хранилища пропущены, потому что в этом запуске не задан адрес базы. `npm run build --workspace @dashboard/contracts` и `npm run build --workspace @dashboard/api` проходят. E2E не запускался: интерфейс не менялся.

## 2026-11-12 — Адаптеры погоды, новостей, календаря и Telegram

- Погода читает Open-Meteo. Координаты округляются до двух знаков и хранятся в необязательном `users.weatherLocation`, не в публичном профиле. Свежий снимок живёт 15 минут в памяти процесса, устаревший — до 6 часов. Отдельной коллекции погоды нет.
- Новости обновляются при чтении, если общий кэш `news_items` старше 15 минут. RSS берётся только с разрешённых хостов, без редиректов. HTML снимается, адрес канонизируется, дубли схлопываются, теме назначается код. Сбой хоста оставляет прошлую ленту.
- Google Calendar подключается отдельным OAuth со scope `calendar.readonly`. Токены шифруются. `GET /api/v1/calendar/events` читает только `calendar_events`. Синхронизация на callback и `POST /api/v1/calendar/sync` ограничена тремя страницами; ответ 410 сбрасывает курсор и читает окно заново.
- Telegram проверяет бота через `getMe` и выдаёт одноразовую ссылку `t.me`. В базе лежит hash, не сам токен. Завершение ссылки есть в сервисе. Webhook, отправка сообщений, Web Push и worker не делались: это следующий пункт плана.
- Сбой одного провайдера становится ошибкой секции. Дашборд из-за этого не отвечает 500. Исходящие адреса ограничены allowlist.
- Добавлена миграция 3 `external-adapters`: коллекция `calendar_events`, поле локации и назначения одноразовых токенов `calendar_oauth` и `telegram_link`.
- Кнопка Google и локальные данные интерфейса не переключались на API.
- В `.env.example` добавлен необязательный `GOOGLE_CALENDAR_REDIRECT_URI`. Без него адрес собирается из `APP_ORIGIN`. Новых обязательных секретов нет: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_BOT_USERNAME` и `WEATHER_API_BASE_URL` уже были.
- Проверки: `npm run lint` проходит; Vitest 210 passed / 9 skipped. Девять integration-тестов хранилища пропущены, потому что в этом запуске не задан адрес базы. `npm run build` проходит для contracts, API и web. E2E не запускался: интерфейс не менялся.

## 2026-11-12 — Очередь, worker и уведомления

- Worker — второй процесс той же кодовой базы. Очередь `scheduled_jobs` живёт в основной базе за `JobQueue`: атомарный claim, аренда, возврат просроченной аренды, экспоненциальный повтор и уникальный ключ идемпотентности. Тяжёлая работа webhook не выполняется в запросе.
- Web Push отправляется с VAPID на каждый вызов. Подписка на приватный адрес не сохраняется, ответ 404 или 410 её отзывает. Telegram получает `sendMessage` только на allowlist. Журнал доставки идемпотентен: повтор уже отправленного или пропущенного уведомления провайдера не вызывает. Тихие часы и выключенный канал записывают `skipped`.
- `POST /api/v1/webhooks/telegram` и `POST /api/v1/webhooks/google-calendar` стоят до CSRF и сверяют секрет. Настройки, журнал, подписка и её удаление доступны под сессией. `GET /metrics` читает очередь, heartbeat и журнал из базы, без идентификаторов пользователей.
- Таймер ставит задачу на `endsAt`. Сброс интервала уведомление не создаёт. Рутина напоминает в двухминутном окне местного времени. Календарь синхронизируется по пользователям и напоминает о событии за 15 минут. Канал Google продлевается, только если заданы публичный адрес и токен webhook.
- Кнопка Web Push во frontend по-прежнему не отправляет подписку на API. Локальные данные интерфейса не переключались.
- Миграция 4 `background-jobs` создаёт очередь и обновляет валидаторы пользователя и интеграции. Новых имён секретов нет: читаются уже описанные `WEB_PUSH_*`, `TELEGRAM_WEBHOOK_SECRET`, `GOOGLE_CALENDAR_WEBHOOK_URL`, `GOOGLE_CALENDAR_WEBHOOK_TOKEN` и настройки worker. Пустые ключи Web Push означают, что отправка не настроена.
- Проверки: ESLint для `apps/api` и `packages/contracts` проходит; `tsc --noEmit` для API проходит; Vitest проектов api и contracts без integration-файлов — 46 файлов, 101 тест. Полный прогон с web и базой в этом запуске не выполнялся. Браузер не проверялся: пользовательский интерфейс не менялся.

## 2026-11-12 — Тесты backend и усиление безопасности

- Журнал `audit_events` пишет вход, выход, привязку и отвязку календаря или Telegram и удаление аккаунта. В записи нет токенов, cookie и адресов. После очистки аккаунта остаётся только `account_deleted` без `userId`. Срок хранения — 90 дней. Миграция 5 `security-audit`.
- Создание ссылки Google Calendar и Telegram и callback календаря ограничены тем же окном, что и вход. `/metrics` ограничен лимитом API. Заголовки CSP, `nosniff`, `no-referrer`, Permissions-Policy и HSTS в production проверяются HTTP-тестами.
- Проверки бизнес-логики входа, сессии, привязки календаря и лимитов дополнены в существующих HTTP-тестах. Новых переменных окружения нет.
- Проверки: `npm run lint` проходит. Vitest 230 passed / 9 skipped. Девять integration-тестов хранилища пропущены: локальная база не отвечала и её адрес в этом запуске не задан. `npm run build --workspace @dashboard/api` проходит. Playwright 37 passed / 5 skipped. Браузерный интерфейс не менялся.

## 2026-11-14 — Единственная база в правилах агента

- В `AGENTS.md` единственная база данных — PostgreSQL, доступ к ней только через Prisma ORM.
- Из этого журнала убраны названия прежней СУБД и её переменной подключения. Записи о сделанной работе сохранены.
- Изменены `AGENTS.md` и `docs/progress.md`. Новые переменные окружения не добавлялись. Код и сборка не менялись.

## 2026-11-14 — PostgreSQL 18 и схема Prisma

- Локальный `infra/compose.dev.yml` поднимает PostgreSQL 18 рядом с прежним экземпляром. CI-job `.github/workflows/postgres.yml` поднимает PostgreSQL 18, проверяет схему и выполняет `SELECT 1`.
- Подключён Prisma ORM 7.10.1: `apps/api/prisma/schema.prisma`, `prisma.config.ts`, клиент `@prisma/adapter-pg` и `pg` 8.23.1. На процесс один `PrismaClient` и пул до 10 соединений. Runtime читает `DATABASE_URL`, миграции — `DIRECT_DATABASE_URL`.
- В схеме описаны пользователи, сессии, одноразовые токены, виджеты, рутины, таймеры, интеграции, календарь, новости, очередь, push, журнал доставки и аудит. Частичные unique-индексы и SQL-миграция ещё не применяются: это следующий пункт плана.
- API и worker при старте выполняют `SELECT 1` и закрывают клиент при остановке. Репозитории по-прежнему пишут через прежний драйвер.
- Команды: `db:generate`, `db:migrate:dev`, `db:migrate` (`prisma migrate deploy`).
- Новые переменные: `DATABASE_URL`, `DIRECT_DATABASE_URL`.
- Изменены `apps/api`, `infra/compose.dev.yml`, `.env.example`, `.github/workflows/postgres.yml`, правила ESLint и `.cursor/rules`, `docs/architecture.md`.
- Проверки: `npm run lint` проходит. Vitest 235 passed / 10 skipped. Девять прежних integration-тестов и новый `SELECT 1` пропущены: Docker на этой машине не установлен, PostgreSQL не запущен и `DATABASE_URL` не задан. `npm run build` проходит для contracts, API и web. E2E не запускался: интерфейс не менялся.

## 2026-11-14 — Первая миграция Prisma

- Добавлена версионированная миграция `apps/api/prisma/migrations/20261114202100_initial`. Она создаёт таблицы, внешние ключи с `ON DELETE CASCADE`, unique и query-индексы, колонки мягкого удаления и текстовые поля ciphertext.
- Частичные индексы, которые Prisma Schema не выражает, добавлены в SQL: живые рутины, одна незавершённая сессия таймера, одна живая интеграция каждого типа и очередь задач со статусом `pending`. CHECK принимает в полях секретов только `enc:v1` либо NULL, если колонка необязательна.
- Первичный ключ в базе получает `DEFAULT gen_random_uuid()`. CI применяет миграцию через `prisma migrate deploy` и проверяет индексы и ограничения.
- Новые переменные окружения не добавлялись.
- Изменены `apps/api/prisma`, `apps/api/src/infrastructure/db`, `.github/workflows/postgres.yml`, `.gitattributes`, `docs/architecture.md`.
- Проверки: `npm run lint` проходит. Vitest 238 passed / 15 skipped. Пять новых integration-тестов миграции, прежние девять и `SELECT 1` пропущены: Docker не установлен, PostgreSQL не запущен и `DATABASE_URL` не задан. `npm run build` проходит для contracts, API и web. E2E не запускался: интерфейс не менялся.

## 2026-11-15 — Планы запросов, целостность и очистка аккаунта в PostgreSQL

- `npm run db:check --workspace @dashboard/api` читает `EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)` для каждого unique-, query- и partial-индекса. На таблице меньше 1000 строк `Seq Scan` перепроверяется с `enable_seqscan = off`; сортировка поверх `Bitmap Index Scan` — с `enable_bitmapscan = off`. Для `routine_rules_user_status` в той же транзакции вставляется короткая выборка и выполняется `ANALYZE`. Транзакция всегда откатывается.
- Проверка целостности ищет сирот, чужого владельца рутины или календаря, повтор типа или позиции виджета, сроки журналов и анонимный аудит, который не является `account_deleted`. Секретные колонки не читаются. Отчёт ограничен 50 нарушениями.
- `purgeAccount` удаляет только мягко удалённого пользователя и только по UUID, в одной транзакции. Каскад стирает его строки. `news_items`, `one_time_tokens` и задачи без пользователя остаются. После удаления пишется `account_deleted` со сроком 90 дней. Живой маршрут `DELETE /api/v1/account` пока вызывает прежнюю очистку: репозитории переключатся в следующем пункте плана.
- Сроки хранения заданы в коде: сессии и одноразовые токены по `expiresAt`, журнал доставки 30 дней, аудит 90 дней, завершённые задачи по `deleteAt`. Просроченные строки удалит worker. TTL-индексов нет. Новых переменных окружения нет.
- Изменены `apps/api/src/infrastructure/db`, `apps/api/package.json`, `.github/workflows/postgres.yml`, `docs/architecture.md`.
- Проверки: `npm run lint` проходит. Vitest 247 passed / 18 skipped. Три новых integration-теста проверки базы, прежние integration-тесты и `SELECT 1` пропущены: Docker не установлен, PostgreSQL не запущен и `DATABASE_URL` не задан. Планы на пустой базе сверены с PGlite 17.5; CI прогонит те же тесты на PostgreSQL 18. `npm run build` проходит для contracts, API и web. E2E не запускался: интерфейс не менялся.

## 2026-11-15 — Репозитории через Prisma Client

- Живой API и worker больше не открывают прежнюю базу. Репозитории пользователей, сессий, виджетов, рутин, таймеров, интеграций, календаря, новостей, уведомлений и аудита читают и пишут только через Prisma Client. Очередь захватывает задачу одним `UPDATE ... FOR UPDATE SKIP LOCKED`.
- `DELETE /api/v1/account` после мягкого удаления вызывает `purgeAccount` на PostgreSQL. Чужой или не-UUID идентификатор для репозитория выглядит как отсутствующая строка.
- Публичный идентификатор в контракте принимает UUID и прежний 24-символьный ключ, чтобы уже написанные проверки не ломались. В PostgreSQL сохраняется только UUID. Новые сущности и ключ идемпотентности получают UUID.
- Прежние классы репозиториев оставлены: их integration-тесты по-прежнему описывают старый драйвер и по правилу проекта не редактировались. В процесс API они не входят.
- Новые переменные окружения не добавлялись.
- Изменены `packages/contracts`, `apps/api/src/app/create-backend.ts`, `apps/api/src/main.ts`, репозитории Prisma в `apps/api/src/modules`, `apps/api/src/infrastructure/jobs/prisma-job-queue.ts`.
- Проверки: `npm run lint` проходит. Vitest 251 passed / 19 skipped. Новый integration-тест репозитория пользователя и прежние integration-тесты пропущены: Docker не установлен, PostgreSQL не запущен и `DATABASE_URL` не задан. `npm run build` проходит для contracts, API и web. E2E не запускался: интерфейс не менялся.

## 2026-11-15 — Очистка просроченных строк worker

- Worker раз в час ставит задачу `purge-expired`. Она удаляет просроченные сессии, одноразовые токены, журнал доставки, аудит и завершённые или проваленные задачи пачками по индексу срока. История таймера, рутин и календаря, новости, ожидающие и выполняемые задачи, lock и heartbeat остаются.
- Повтор той же задачи ничего не стирает. Если обработчик очистки не подключён, задача не помечается успешной. В журнал цикла попадают идентификатор задачи, тип, попытка и длительность, без payload webhook и секретов.
- Срок хранения задач worker читает из модуля PostgreSQL. Миграция `20261115170000_purge_expired_job` добавляет значение `purge-expired` в тип задачи. Новых переменных окружения нет.
- Изменены `apps/api/prisma`, `apps/api/src/worker-main.ts`, `apps/api/src/infrastructure/db/expired-rows.ts`, `apps/api/src/infrastructure/jobs`, `docs/architecture.md`.
- Проверки: `npm run lint` проходит. Vitest 256 passed / 20 skipped. Новый integration-тест очистки и прежние integration-тесты пропущены: Docker не установлен, PostgreSQL не запущен и `DATABASE_URL` не задан. CI прогонит очистку на PostgreSQL 18. `npm run build` проходит для contracts, API и web. E2E не запускался: интерфейс не менялся.

## 2026-11-15 — Тесты бизнес-логики и усиление безопасности

- На PostgreSQL 18 проверены вход, сессия и ciphertext refresh token, дневной экземпляр рутины с изоляцией пользователей, одна активная сессия таймера, идемпотентная доставка Web Push, сброс курсора календаря после 410, захват очереди и повтор webhook. Сбой погоды и новостей оставляет остальные секции дашборда доступными.
- Webhook Telegram и Google Calendar сверяет секрет до чтения тела или канала. Локальный PostgreSQL слушает только `127.0.0.1`. Nginx скрывает версию и отдаёт `nosniff`, `no-referrer` и запрет фреймов.
- `body-parser` поднят до 2.4.0: закрыт отказ в обслуживании сжатым телом запроса. CI после миграций запускает новый integration-тест и `npm audit --omit=dev --audit-level=high`.
- Новых переменных окружения нет.
- Изменены `apps/api/src/modules/notifications/webhook.service.ts`, `webhook.routes.ts`, `business-flows.integration.test.ts`, `webhook-authorization.unit.test.ts`, `infra/nginx/default.conf`, `infra/compose.dev.yml`, `.github/workflows/postgres.yml`, `package-lock.json`.
- Проверки: `npm run lint` проходит. Новый набор на PostgreSQL 18.6: 7 тестов зелёные. Webhook и HTTP входа: 12 тестов зелёные. `npm run build` проходит для contracts, API и web. Playwright: 37 passed / 5 skipped. Порт 3000 был занят другим приложением, поэтому сценарии открывались на `localhost:3010`.

## 2026-11-16 — PostgreSQL по паттернам индексов, UUID v7 и таймаутов

- Миграция `20261116161000_postgres_patterns` индексирует внешний ключ `sessions.user_id`, добавляет частичный индекс живых напоминаний `routine_rules_active_reminders` и меняет значение по умолчанию первичного ключа на `uuidv7()`. Старые UUID версии 4 не переписываются. Новые идентификаторы в приложении тоже версии 7.
- Пул приложения держит `statement_timeout` 10 секунд, `idle_in_transaction_session_timeout` 30 секунд и `work_mem` 8MB. Локальный PostgreSQL ограничивает соединения 100, простой транзакции 30 секундами и запрос вне пула 30 секундами, подгружает `pg_stat_statements`. Расширение создаётся при первой инициализации тома.
- У роли `PUBLIC` отобраны права на схему `public`. Политики RLS с `auth.uid()` не включены: к базе подключается роль приложения, worker читает строки всех пользователей. Проверка целостности сообщает о внешнем ключе без индекса. Секреты этот запрос не читает.
- Новых переменных окружения нет.
- Изменены `apps/api/prisma`, `apps/api/src/infrastructure/db`, `apps/api/src/shared/public-id.ts`, `infra/compose.dev.yml`, `infra/postgres/init/01-stat-statements.sql`, `docs/architecture.md`.
- Проверки: `npm run lint` проходит. Vitest 260 passed / 27 skipped. Integration-тесты базы пропущены: `DATABASE_URL` в этом запуске не задан. `npm run build` проходит для contracts, API и web. E2E не запускался: интерфейс не менялся.

## 2026-11-16 — Аудит тестов относительно готового сервера

- Сверил набор тестов с процессом API на Prisma. HTTP-сценарии входа, дашборда, рутин, таймера, погоды и интеграций идут через реальный `createApp` и совпадают с маршрутами. Контракт по-прежнему принимает UUID и прежний 24-символьный ключ; репозитории PostgreSQL сохраняют только UUID, и это проверяет `prisma-users`.
- Тест журнала аудита брал срок хранения из прежнего модуля. Сервис пишет срок из PostgreSQL, поэтому ожидание переведено на `infrastructure/db/retention.ts`.
- Сценарий редактора виджетов на полной сетке превышал лимит 5 секунд при общем прогоне. Лимит этого теста — 15 секунд. Утверждения о мок-данных оставлены: интерфейс ещё не вызывает API.
- В CI PostgreSQL добавлены уже написанные проверки очистки просроченных строк и репозитория пользователя. Тесты прежнего драйвера по-прежнему не описывают живой процесс и без его адреса пропускаются.
- Проверки: `npm run lint` проходит. Повторный прогон журнала аудита и редактора виджетов: 3 passed. Полный прогон до правки: 259 passed / 27 skipped / 1 failed. `DATABASE_URL` не задан, поэтому integration-тесты PostgreSQL пропущены. Сборка и E2E не запускались: рабочий код и интерфейс не менялись. Новые переменные окружения не добавлялись.

## 2026-11-19 — README: продукт и локальный запуск

- В `README.md` описано, что делает Evergreen Dashboard, из каких процессов состоит репозиторий и как открыть интерфейс отдельно от API.
- Для полного запуска указаны `npm ci`, два файла `.env` (корень и `apps/api`), `infra:up`, `prisma migrate deploy` и `npm run dev`. Секреты в репозиторий не добавлялись: README отсылает к `.env.example` и локальной генерации.
- Ссылка на дизайн-систему ведёт в `docs/Design.md`.
- Изменён `README.md`. Новые переменные окружения не добавлялись. Сборка и тесты не запускались: исходный код не менялся.

## 2026-11-24 — Neon PostgreSQL и единый `.env`

- Neon PostgreSQL 18.7 подключён через pooled runtime URL и прямой URL для Prisma. Все три production-миграции применены, проверка 40 запросов и целостности прошла без нарушений.
- Prisma принимает `DATABASE_URL_UNPOOLED` от Vercel/Neon как fallback для миграций. Runtime не отправляет несовместимые session startup-параметры в transaction-mode PgBouncer.
- API, worker и Prisma читают единый корневой `.env`. Шаблон `.env.example` удалён, активная документация и правила обновлены. `npm run env:secrets` безопасно создаёт отсутствующие локальные `SESSION_SECRET` и `DATA_ENCRYPTION_KEY`.
- Новых обязательных переменных нет. Поддержано провайдерское имя `DATABASE_URL_UNPOOLED`; реальные `GOOGLE_CLIENT_ID` и `GOOGLE_CLIENT_SECRET` по-прежнему выдаёт Google Cloud.
- Изменены конфигурация Prisma и PostgreSQL, загрузка окружения API/worker, корневые scripts, README, архитектура, правила Cursor и документация прогресса.
- Проверки: `npm run lint`, `npm run typecheck`, целевые Vitest-тесты и `npm run build` проходят. API smoke-тест вернул `ready`; `db:check` сообщил 0 запросов без нужного индекса и 0 нарушений целостности. Общий `format:check` сохраняет прежний долг форматирования в несвязанных файлах.

## 2026-11-24 — Подключение Google Calendar из интерфейса

- Next.js проксирует `/api/v1/*` на `INTERNAL_API_URL`, поэтому OAuth-адреса `localhost:3000` доходят до API.
- Кнопка «Подключить календарь» запрашивает сессию, передаёт `X-CSRF-Token` и открывает только адрес `accounts.google.com`. Без сессии предлагает вход. Вход через Google ведёт на `/api/v1/auth/google`.
- Новых переменных окружения нет.
- Изменены прокси Next.js, вход, страница интеграций и тесты интерфейса.
- Проверки: целевые Vitest-тесты проходят, 12 passed. Прокси `/api/v1/auth/session` через `localhost:3000` возвращает ответ API. Переход на вход открывает страницу Google. Кнопка календаря активна, остальные интеграции остаются выключенными.

## 2026-11-28 — План публикации демо и полной версии

- Добавлен поэтапный план публичного демо, защищённой полной версии, подключения frontend к существующим API, production-инфраструктуры, OAuth readiness и карточки в Portfolio.
- Зафиксировано разделение `/demo` без серверных данных и `/dashboard` с обязательной сессией; общий demo-аккаунт запрещён.
- Добавлен `docs/PORTFOLIO_DEMO_AND_PRODUCTION_PLAN.md`, обновлён `docs/progress.md`.
- Новые переменные окружения не добавлялись. Проверки не запускались: изменена только документация.

## 2026-11-28 — Render Blueprint

- Добавлен `render.yaml` для публичного Next.js web, приватного Express API, background worker и закрытого PostgreSQL 18 в Frankfurt. Миграции Prisma запускаются перед API и worker.
- Web принимает Render private `host:port` в `INTERNAL_API_URL`; build arguments передаются в standalone image. API image теперь содержит Prisma CLI, конфигурацию и миграции.
- Добавлена инструкция `docs/RENDER_DEPLOYMENT.md` с ограничениями Free-планов, настройкой Google OAuth, собственного домена и необязательных интеграций. README и архитектура актуализированы.
- Next.js обновлён с 16.4.2 до 16.4.6, ESLint — с 10.13.0 до 10.16.0 из-за production security advisories. Исправлены две существовавшие ошибки typecheck web.
- Новых имён переменных окружения нет. Blueprint запрашивает существующие `APP_ORIGIN`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REDIRECT_URI`, а `SESSION_SECRET` и `DATA_ENCRYPTION_KEY` генерирует Render.
- Проверки: lint и typecheck проходят; Vitest — 328 passed / 18 skipped; Playwright — 41 passed / 5 skipped; production build Next.js 16.4.6 проходит; `npm audit --omit=dev` — 0 vulnerabilities. Docker image локально не собирался: Docker CLI не установлен.

## 2026-11-29 — Одна рабочая кнопка обновления погоды

- У виджета погоды были две кнопки обновления: значок и пункт меню «Обновить». Обе перезагружали весь дашборд, а он сразу возвращал прежний устаревший прогноз.
- Пункт меню убран. Значок запрашивает прогноз отдельно. Если API снова отдаёт устаревший или ошибочный ответ, карточка догружает свежий прогноз с Open-Meteo из браузера.
- Изменены `widget-card.tsx` и `dashboard-board.tsx`. Добавлен `weather-refresh.integration.test.tsx`. Устаревший прогноз в тесте задаётся полным объектом, иначе `next build` не проходит проверку типов. Новых переменных окружения нет.

