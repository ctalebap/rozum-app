// Generates index.html and privacy/index.html (English), and the same under uk/ (Ukrainian).
// Run `node build.mjs` after any text change, then commit the output.
import { writeFileSync, mkdirSync, existsSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

// Public address of the site. Change it if the repository or domain changes.
const SITE = 'https://ctalebap.github.io/rozum-app/';
// Link to the APK or store page. While empty, the site says the release is being prepared.
const DOWNLOAD_URL = 'https://github.com/ctalebap/rozum-app/releases/latest/download/rozum.apk';
const RELEASES_URL = 'https://github.com/ctalebap/rozum-app/releases';
// Hero photo: put assets/hero.jpg in place and rebuild. assets/hero-uk.jpg is optional.
const has = (file) => existsSync(new URL(`assets/${file}`, import.meta.url));
const heroPhoto = (t) => t.lang === 'uk' && has('hero-uk.jpg') ? 'hero-uk.jpg' : has('hero.jpg') ? 'hero.jpg' : '';
// A new picture gets a new address, so returning visitors do not see the cached old one.
const version = (file) => createHash('sha256').update(readFileSync(new URL(`assets/${file}`, import.meta.url))).digest('hex').slice(0, 8);

// Position (%) in a 20-minute session, clip time, and a drawn voice shape.
const VOICES = [
  { at: 21, time: '04:12', d: 'M3 23v10M10 15v26M17 20v16M24 8v40M31 16v24M38 11v34M45 21v14M52 25v6' },
  { at: 42.6, time: '08:31', d: 'M3 25v6M10 18v20M17 6v44M24 13v30M31 19v18M38 9v38M45 14v28M52 22v12' },
  { at: 66.2, time: '13:14', d: 'M10 22v12M17 14v28M24 18v20M31 10v36M38 20v16M45 25v6' },
  { at: 87.3, time: '17:28', d: 'M3 21v14M10 12v32M17 17v22M24 21v14M31 7v42M38 15v26M45 19v18M52 24v8' },
];

const MARK = `<path d="M512 160v56M372 208l34 40M652 208l-34 40M444 360c12-40 36-65 68-85 32 20 56 45 68 85M470 674v-44c0-40-25-65-60-88-50-37-67-87-67-137 0-25 5-45 12-61 85-4 157 66 157 146v184M554 674v-44c0-40 25-65 60-88 50-37 67-87 67-137 0-25-5-45-12-61-85-4-157 66-157 146M428 462c47 20 84 60 84 113M596 462c-47 20-84 60-84 113M432 683h160M444 728h136M468 764c22 31 66 31 88 0"/>`;
const mark = (cls) => `<svg class="${cls}" viewBox="320 140 384 670" aria-hidden="true">${MARK}</svg>`;

const BELL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15zM10 21.5h4M12 5V3"/></svg>';
// Middle of each silent stretch (%).
const SILENCES = [10.5, 31.8, 54.4, 76.75];

const en = {
  lang: 'en', out: 'index.html', root: '', other: { href: 'uk/', lang: 'uk', label: 'Українська' }, self: 'English', langNav: 'Language',
  title: 'Rozum: voice notes for meditation', desc: 'Rozum listens while you meditate and writes down the thoughts you say aloud, in English or Ukrainian, on your Android phone.',
  skip: 'Skip to content',
  h1: 'Say the thought. Keep sitting.',
  lead: 'Rozum listens while you meditate and writes down what you say aloud, in English or Ukrainian. The screen can stay off, and your voice stays on your phone.',
  play: 'Play it in 18 seconds', stop: 'Stop', download: 'Download for Android',
  status: 'For Android 8.0 and newer. The first public release is being prepared.', statusReady: 'For Android 8.0 and newer. Not on Google Play yet, so you install it from a file.',
  see: 'See an example session',
  stripH: 'A 20-minute session, start to finish', stripP: 'The line is time spent sitting, mostly in silence. Now and then a thought comes up that you want to keep. Each sound wave is one of those, said aloud. Choose one to read what Rozum wrote down.',
  silence: 'silence', shorts: ['Call Marta', 'Open with the boat', 'Move the desk', 'Decide on Tuesdays'],
  heroAlt: 'A person meditating with closed eyes and speaking softly, with a phone beside them running Rozum',
  stripLabel: 'Thoughts in this example session', bellStart: 'Opening bell', bellEnd: 'Closing bell', thoughtAt: 'Thought at',
  quiet: 'Quiet. Nothing to write down.', end: 'The bell. Four thoughts are waiting for you.',
  thoughts: ['Call Marta before the weekend. Not about the project, just to ask how she is.', 'The talk should open with the boat story. Everything else can hang off that.', 'Move the desk to the window side.', 'I keep saying yes on Mondays. Decide on Tuesdays instead.'],
  duringH: 'Put the phone down. It knows when you speak.',
  duringP: ['One tap starts the session. Turn the screen off and leave the phone nearby.', 'When you speak, Rozum starts a new thought. When you pause, it saves that thought and goes back to listening.'],
  during: [['The bell has manners', 'Choose a closing bell from 2 minutes to 2 hours. If you are mid-sentence when time is up, it waits until you finish.'], ['For a whisper or a noisy room', 'Three sensitivity levels, and you decide how long a pause ends a thought.'], ['Music, if you like it', 'Optional background sound plays through headphones by default, so it stays out of your recordings.']],
  liveAlt: 'Rozum during a session: a timer at 00:20 and the words “Listening silently, screen-off safe”',
  afterH: 'Afterwards, your thoughts are already written.',
  afterP: 'Each one has its own text, its own recording and the moment you said it. Listen back, correct a word, star what matters, or join two thoughts that belong together.',
  detailAlt: 'A finished session in Rozum with four written thoughts, each with its time and a play button', listAlt: 'The list of past sessions in Rozum, with search and filters',
  after: [['A word came out wrong?', 'Transcribe that thought again in a chosen language, or with a larger, more accurate speech model.'], ['A thought was missed?', 'Rozum keeps a full recording of the session on your phone, so you can cut out the missing part. You can turn this off.'], ['Ready to use it?', 'Search past sessions, share the audio, or copy your thoughts as a task list for Obsidian.']],
  privH: 'What you say in meditation is nobody else’s business.',
  privP: 'Speech becomes text on the phone itself. Recordings and notes leave it only when you share them.',
  netH: 'Rozum goes online for two things',
  net: [['Speech models', 'Downloaded once from Hugging Face. After that, transcription works offline.'], ['Background music', 'Only if you search the online library Openverse or download a track. Tracks come from the sites that host them, such as Freesound.']],
  needH: 'Before your first session',
  need: [['Phone', 'Android 8.0 or newer.'], ['Installing', 'Rozum is not on Google Play yet. You download a file from this page and allow your browser to install it. <a href="#install">See the steps</a>'], ['Speech model', 'A one-time download. The recommended one is about 153 MB; a lighter one for older phones is about 99 MB. You can cancel the download and continue it later. You can also record before it arrives, and your thoughts are written down once it does.'], ['Free space', 'At least 200 MB to start recording, plus room for the speech model. If the phone is almost full during a session, Rozum ends the session and saves it.'], ['Languages', 'Speech in English and Ukrainian, recognised automatically. The menus are in both languages too, and follow your phone’s language.'], ['Long sessions', 'Some phones, Xiaomi among them, restrict apps while the screen is off. Rozum’s settings show how to allow long sessions.']],
  installH: 'Installing Rozum',
  quickH: 'How to install it in 4 steps', quickMore: 'Warnings, Samsung phones and updates',
  quick: ['On your Android phone, tap “Download for Android”. If the browser asks, choose to keep the file.', 'Open the downloaded file, <strong>rozum.apk</strong>.', 'Android says that your browser may not install apps yet. Tap <strong>Settings</strong>, turn on <strong>Allow from this source</strong>, then go back.', 'Tap <strong>Install</strong>, then <strong>Open</strong>.'],
  install: [['Why the extra steps?', 'Rozum is not on Google Play yet, so you install it from a file. Android asks for your permission the first time an app comes from somewhere else. The wording and order can differ a little between phones.'], ['Download', 'Open this page on your phone and tap the download button. The file, rozum.apk, is about 140 MB, because it works on every type of Android phone. You will find it in the browser’s downloads or in the Files app.'], ['Allow the install', 'Open the file. When Android says that the browser is not allowed to install unknown apps, tap Settings, turn on “Allow from this source”, go back and tap Install. You can turn the permission off again afterwards.'], ['If Play Protect steps in', 'It may say that it has not seen this app before and suggest a scan. Tap “Scan app”: this sends the app itself to Google for a check, not your recordings. If the scan says that the app is harmful, do not install it.'], ['Samsung phones', 'Auto Blocker can stop the install. Open Settings, then Security and privacy, then Auto Blocker, and turn it off. Install Rozum and turn Auto Blocker back on. You will need to do the same for updates.'], ['Updates', `Rozum does not update by itself. Download the new version here and install it over the old one. Do not uninstall Rozum first: that deletes your recordings. <a href="${RELEASES_URL}">All versions and checksums</a>`]],
  closeH: 'Rozum means “mind” in Ukrainian.', closeP: 'The first public Android release is being prepared.', closeReady: 'Sit down, speak up, and read it later.',
  toLight: 'Show this screen in the light theme', toDark: 'Show this screen in the dark theme',
  shots: 'App screens show example data.', top: 'Back to top', privacy: 'Privacy',
};

const uk = {
  lang: 'uk', out: 'uk/index.html', root: '../', other: { href: '../', lang: 'en', label: 'English' }, self: 'Українська', langNav: 'Мова',
  title: 'Rozum: голосові нотатки для медитації', desc: 'Rozum слухає, поки ви медитуєте, і перетворює сказане вголос на текст, українською або англійською, просто на вашому Android-телефоні.',
  skip: 'Перейти до вмісту',
  h1: 'З’явилася думка? Скажіть її вголос і медитуйте далі.',
  lead: 'Поки ви медитуєте, Rozum слухає й перетворює ваші слова на текст. Українською або англійською. Навіть із вимкненим екраном. Усі записи зберігаються на вашому телефоні.',
  play: 'Показати за 18 секунд', stop: 'Зупинити', download: 'Завантажити для Android',
  status: 'Для Android 8.0 і новіших версій. Готуємо першу публічну версію.', statusReady: 'Для Android 8.0 і новіших версій. У Google Play поки немає, тому встановлюється з файлу.',
  see: 'Подивитися, як це працює',
  stripH: '20 хвилин медитації', stripP: 'Майже весь час — тиша. Іноді в ній з’являється думка, яку хочеться зберегти. Кожна хвиля на шкалі — така думка, сказана вголос. Натисніть на хвилю, щоб прочитати запис.',
  silence: 'тиша', shorts: ['Подзвонити Марті', 'Історія про човен', 'Стіл до вікна', 'Краще у вівторок'],
  heroAlt: 'Людина медитує із заплющеними очима й тихо говорить, поруч телефон із відкритим Rozum',
  stripLabel: 'Думки в цьому прикладі', bellStart: 'Дзвін на початку', bellEnd: 'Дзвін наприкінці', thoughtAt: 'Думка на',
  quiet: 'Тиша. Не записувати нічого.', end: 'Дзвін. На вас чекають чотири думки.',
  thoughts: ['Подзвонити Марті до вихідних. Не про проєкт, просто спитати, як вона.', 'Почати виступ з історії про човен. Решта складеться навколо неї.', 'Переставити стіл до вікна.', 'У понеділок я на все погоджуюся. Краще вирішувати у вівторок.'],
  duringH: 'Відкладіть телефон. Він почує, коли ви заговорите.',
  duringP: ['Почніть медитацію одним дотиком. Вимкніть екран і залиште телефон поруч.', 'Коли ви говорите, Rozum починає записувати нову думку. Коли замовкаєте, зберігає її та слухає далі.'],
  during: [['Дзвін не перебиває', 'Виберіть тривалість медитації: від 2 хвилин до 2 годин. Якщо наприкінці ви саме говорите, дзвін зачекає, доки ви закінчите.'], ['Хоч пошепки, хоч серед гамору', 'Виберіть один із трьох рівнів чутливості й налаштуйте, скільки секунд тиші означатимуть кінець запису думки.'], ['Музика, якщо хочеться', 'За замовчуванням фонова музика звучить лише в навушниках, тож не потрапляє в записи.']],
  liveAlt: 'Rozum під час медитації: таймер 00:20 і напис «Тихо слухаю, екран можна вимкнути»',
  afterH: 'Після медитації думки вже записані.',
  afterP: 'Кожна має свій текст, свій аудіозапис і час, коли ви її висловили. Прослухайте, виправте слово, позначте важливе зірочкою або об’єднайте дві думки в одну.',
  detailAlt: 'Завершена медитація в Rozum: чотири записані думки українською, кожна з часом і кнопкою відтворення', listAlt: 'Список попередніх медитацій у Rozum із пошуком і фільтрами',
  after: [['Слово розпізнано неправильно?', 'Запустіть розпізнавання ще раз: укажіть мову або виберіть більшу й точнішу модель.'], ['Якоїсь думки бракує?', 'Rozum зберігає на телефоні повний запис медитації, з якого можна вирізати пропущене. Цю функцію можна вимкнути.'], ['Хочете повернутися до своїх думок?', 'Шукайте серед попередніх записів, діліться аудіо або копіюйте думки як список завдань для Obsidian.']],
  privH: 'Ваші думки залишаються з вами.',
  privP: 'Rozum перетворює мовлення на текст безпосередньо на телефоні. Аудіозаписи й нотатки нікуди не надсилаються, доки ви самі не вирішите ними поділитися.',
  netH: 'Інтернет потрібен для двох речей',
  net: [['Моделі розпізнавання', 'Завантажуються один раз із Hugging Face. Далі розпізнавання працює без інтернету.'], ['Фонова музика', 'Лише якщо ви шукаєте музику в онлайн-бібліотеці Openverse або завантажуєте трек. Самі треки надходять із сайтів, де вони розміщені, наприклад Freesound.']],
  needH: 'Перед першою медитацією',
  need: [['Телефон', 'Android 8.0 або новіша версія.'], ['Встановлення', 'Rozum поки немає в Google Play. Потрібно завантажити файл із цієї сторінки й дозволити браузеру його встановити. <a href="#install">Переглянути кроки</a>'], ['Модель розпізнавання', 'Завантажується один раз. Рекомендована займає близько 153 МБ, легша для старіших телефонів — близько 99 МБ. Завантаження можна скасувати й продовжити згодом. Записувати можна ще до завантаження: текст з’явиться, щойно модель буде готова.'], ['Вільна пам’ять', 'Щонайменше 200 МБ, щоб почати запис, і додаткове місце для моделі розпізнавання. Якщо пам’ять телефона майже заповниться під час медитації, Rozum зупинить запис і збереже його.'], ['Мови', 'Розпізнає українську та англійську й визначає мову автоматично. Меню також доступне обома мовами: застосунок використовує мову телефона.'], ['Тривалі медитації', 'Деякі телефони, зокрема Xiaomi, обмежують роботу застосунків із вимкненим екраном. У налаштуваннях Rozum є підказка, як уникнути переривання тривалих медитацій.']],
  installH: 'Як установити Rozum',
  quickH: 'Як установити за 4 кроки', quickMore: 'Попередження, телефони Samsung та оновлення',
  quick: ['На телефоні Android натисніть «Завантажити для Android». Якщо браузер запитає, погодьтеся зберегти файл.', 'Відкрийте завантажений файл <strong>rozum.apk</strong>.', 'Android повідомить, що браузеру поки не дозволено встановлювати додатки. Натисніть <strong>«Налаштування»</strong>, увімкніть <strong>«Дозволити з цього джерела»</strong> й поверніться назад.', 'Натисніть <strong>«Установити»</strong>, а потім <strong>«Відкрити»</strong>.'],
  install: [['Навіщо додаткові кроки?', 'Rozum поки немає в Google Play, тому він установлюється з файлу. Коли застосунок уперше надходить з іншого джерела, Android просить вашого дозволу. На різних телефонах назви й порядок кроків можуть трохи відрізнятися.'], ['Завантаження', 'Відкрийте цю сторінку на телефоні й натисніть кнопку завантаження. Файл rozum.apk важить приблизно 140 МБ, бо підходить для всіх типів телефонів Android. Ви знайдете його в завантаженнях браузера або в застосунку «Файли».'], ['Дозвіл на встановлення', 'Відкрийте файл. Коли Android повідомить, що браузеру заборонено встановлювати невідомі додатки, натисніть «Налаштування», увімкніть «Дозволити з цього джерела», поверніться назад і натисніть «Установити». Потім цей дозвіл можна вимкнути.'], ['Якщо втрутився Play Захист', 'Він може повідомити, що ще не бачив цього застосунку, і запропонувати перевірку. Погодьтеся: до Google надійде сам застосунок, а не ваші записи. Якщо перевірка покаже, що застосунок шкідливий, не встановлюйте його.'], ['Телефони Samsung', 'Встановленню може завадити «Автоблокування». Відкрийте «Налаштування», далі «Безпека й конфіденційність» і «Автоблокування» та вимкніть його. Установіть Rozum і ввімкніть «Автоблокування» знову. Для оновлень доведеться зробити те саме.'], ['Оновлення', `Rozum не оновлюється сам. Завантажте тут нову версію й установіть її поверх старої. Не видаляйте Rozum перед цим: разом із ним зникнуть ваші записи. <a href="${RELEASES_URL}">Усі версії та контрольні суми</a>`]],
  closeH: 'Розум. Місце, де з’являються думки.', closeP: 'Готуємо першу публічну версію для Android.', closeReady: 'Сядьте, говоріть, а прочитаєте згодом.',
  toLight: 'Показати цей екран у світлій темі', toDark: 'Показати цей екран у темній темі',
  shots: 'На екранах застосунку показано приклади даних.', top: 'Нагору', privacy: 'Приватність',
};

// Privacy pages. Every statement describes what the app's code does: check them when the app changes.
const ISSUES = 'https://github.com/ctalebap/rozum-app/issues';
const HF = 'https://huggingface.co/privacy';
const WP = 'https://wordpress.org/about/privacy/';
const FREESOUND = 'https://freesound.org/help/privacy/';
const PAGES = 'https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection';
const link = (href, text) => `<a href="${href}">${text}</a>`;

const enPrivacy = {
  ...en, out: 'privacy/index.html', path: 'privacy/', root: '../', home: '../', other: { ...en.other, href: '../uk/privacy/' },
  title: 'Privacy · Rozum', desc: 'What the Rozum app keeps on your phone, when it goes online and how to delete your recordings.',
  h1: 'Privacy', lead: 'What you say during a session stays on your phone unless you share it. Rozum has no accounts, no ads and no analytics.',
  updated: 'Last updated: 29 December 2026.', homeLabel: 'About Rozum',
  sections: [
    ['Microphone', ['Rozum uses the microphone only during a session that you start, and only if you allow it. The session keeps recording while the screen is off or another app is open. Android shows a notification during this time if you allow notifications.', '<strong>The closing bell does not stop the recording.</strong> Rozum listens until you press Stop, or until the phone is almost out of space. While a session is paused, the microphone is off.']],
    ['What is kept on your phone', ['Rozum keeps the sound and the text of each thought. By default it also keeps a recording of the whole session, including the time between thoughts. You can turn the whole-session recording off in Settings.', 'Speech becomes text on the phone itself. Rozum does not send your recordings or text anywhere.']],
    ['Sharing', ['Recordings and text leave Rozum only when you share or copy them. After that, the app or person that received them decides what happens to them.']],
    ['Deleting', ['You can delete a thought, the audio of a session, or a whole session with its text. Settings can also delete whole-session recordings after 30 or 90 days, except in sessions marked with a star.', 'A deleted thought can still be heard in the recording of the whole session. To remove it completely, delete the session’s audio too.', 'When you share the thoughts of a session as one audio file, Rozum makes a temporary copy. It is removed when you delete one of those thoughts, the session’s audio or the whole session. If you shared it less than ten minutes earlier, Rozum waits until the ten minutes are over, so that the other app can finish reading it. Each time Rozum starts, it also removes every such copy older than ten minutes. Copies you sent to others are not affected by deleting.']],
    ['Uninstalling and backups', ['Uninstalling Rozum deletes its recordings, text, settings and speech models from the phone. Share anything you want to keep first.', 'Rozum is excluded from Android’s cloud backup, so your sessions cannot be restored from there. When you move to a new phone, some manufacturers’ transfer tools may still copy app data directly between the phones.']],
    ['Diagnostic log', ['Rozum keeps a technical log on the phone, up to about 1 MB. It contains the app version, when sessions started and ended, their length and internal numbers, the language and speech model used, downloads, errors and the technical details of crashes. Rozum does not write your recordings or the text of your thoughts to it.', 'The log is not sent automatically, even after a crash. It leaves the phone only if you choose “Share diagnostic log” in Settings. Deleting a session does not remove its entries from the log.']],
    ['When Rozum goes online', [`<strong>Speech models</strong> come from Hugging Face when you choose to download one (${link(HF, 'its privacy policy')}).`, `<strong>Music search</strong> sends your search words to Openverse, a WordPress project (${link(WP, 'its privacy policy')}). Rozum keeps the results on the phone and reuses them for 30 days.`, `<strong>Music tracks</strong> come from the sites that host them, such as Freesound (${link(FREESOUND, 'its privacy policy')}), when you download one.`, 'Like any website, these services see your IP address, the time and what was requested. Rozum does not send them your recordings, text or name. Links in the app open in your browser.']],
    ['No accounts, ads or analytics', ['Rozum has no sign-in, advertising, usage statistics or automatic crash reports. The app does not send its developer any data.']],
    ['This website', [`This site has no cookies or trackers and loads nothing from other sites. It is hosted by GitHub Pages, which logs visitors’ IP addresses for security (${link(PAGES, 'GitHub’s explanation')}).`]],
    ['Questions', [`Ask on ${link(ISSUES, 'the project’s issues page on GitHub')}. It needs a GitHub account and everyone can read it, so please leave out anything private, including recordings and logs you have not checked.`]],
  ],
};

const ukPrivacy = {
  ...uk, out: 'uk/privacy/index.html', path: 'uk/privacy/', root: '../../', home: '../', other: { ...uk.other, href: '../../privacy/' },
  title: 'Приватність · Rozum', desc: 'Що застосунок Rozum зберігає на телефоні, коли він виходить в інтернет і як видалити записи.',
  h1: 'Приватність', lead: 'Сказане під час медитації залишається на вашому телефоні, доки ви самі цим не поділитеся. У Rozum немає облікових записів, реклами й аналітики.',
  updated: 'Оновлено 29 грудня 2026 року.', homeLabel: 'Про Rozum',
  sections: [
    ['Мікрофон', ['Rozum використовує мікрофон лише під час сесії, яку ви почали, і лише з вашого дозволу. Запис триває, навіть якщо екран вимкнено або відкрито інший застосунок. Якщо ви дозволили сповіщення, Android весь цей час показує сповіщення про запис.', '<strong>Дзвін наприкінці не зупиняє запис.</strong> Rozum слухає, доки ви не натиснете «Зупинити» або доки в телефоні майже не закінчиться місце. Під час паузи мікрофон вимкнено.']],
    ['Що зберігається на телефоні', ['Rozum зберігає звук і текст кожної думки. За замовчуванням він також зберігає повний запис сесії разом із проміжками між думками. Повний запис можна вимкнути в налаштуваннях.', 'Мовлення перетворюється на текст на самому телефоні. Rozum нікуди не надсилає ваші записи й текст.']],
    ['Поширення', ['Записи й текст залишають Rozum, лише коли ви ними ділитеся або копіюєте їх. Що буде з ними далі, залежить від застосунку чи людини, які їх отримали.']],
    ['Видалення', ['Можна видалити окрему думку, аудіо сесії або всю сесію разом із текстом. У налаштуваннях також можна ввімкнути видалення повних записів через 30 або 90 днів, крім сесій, позначених зіркою.', 'Видалену думку все ще можна почути в повному записі сесії. Щоб прибрати її остаточно, видаліть також аудіо сесії.', 'Коли ви ділитеся думками сесії як одним аудіофайлом, Rozum створює тимчасову копію. Вона зникає, коли ви видаляєте одну з цих думок, аудіо сесії або всю сесію. Якщо ви поділилися нею менш ніж десять хвилин тому, Rozum чекає, доки ці десять хвилин минуть, щоб інший застосунок устиг її прочитати. Крім того, під час кожного запуску Rozum видаляє всі такі копії, яким понад десять хвилин. На копії, які ви комусь надіслали, видалення не впливає.']],
    ['Видалення застосунку й резервні копії', ['Разом із Rozum з телефона видаляються його записи, текст, налаштування й моделі розпізнавання. Спершу поділіться тим, що хочете зберегти.', 'Rozum не потрапляє до хмарної резервної копії Android, тому відновити сесії звідти не можна. Під час переходу на новий телефон інструменти деяких виробників усе ж можуть скопіювати дані застосунків безпосередньо з телефона на телефон.']],
    ['Журнал діагностики', ['Rozum веде на телефоні технічний журнал обсягом приблизно до 1 МБ. У ньому є версія застосунку, час початку й завершення сесій, їхня тривалість і внутрішні номери, мова та модель розпізнавання, завантаження, помилки й технічні подробиці збоїв. Rozum не записує туди ваше аудіо чи текст думок.', 'Журнал не надсилається автоматично, навіть після збою. Він залишає телефон, лише якщо ви виберете «Поділитися журналом діагностики» в налаштуваннях. Після видалення сесії записи про неї в журналі залишаються.']],
    ['Коли Rozum виходить в інтернет', [`<strong>Моделі розпізнавання</strong> надходять із Hugging Face, коли ви вирішите їх завантажити (${link(HF, 'політика приватності')}).`, `<strong>Пошук музики</strong> надсилає слова вашого запиту до Openverse, проєкту WordPress (${link(WP, 'політика приватності')}). Результати зберігаються на телефоні й використовуються повторно протягом 30 днів.`, `<strong>Музичні треки</strong> надходять із сайтів, де вони розміщені, наприклад Freesound (${link(FREESOUND, 'політика приватності')}), коли ви їх завантажуєте.`, 'Як і будь-який сайт, ці сервіси бачать вашу IP-адресу, час і те, що саме запитано. Rozum не надсилає їм ваших записів, тексту чи імені. Посилання із застосунку відкриваються в браузері.']],
    ['Без облікових записів, реклами й аналітики', ['У Rozum немає входу, реклами, статистики використання й автоматичних звітів про збої. Застосунок не надсилає розробнику жодних даних.']],
    ['Цей сайт', [`На сайті немає файлів cookie й трекерів, і він нічого не завантажує з інших сайтів. Його розміщено на GitHub Pages: цей сервіс записує IP-адреси відвідувачів з міркувань безпеки (${link(PAGES, 'пояснення GitHub')}).`]],
    ['Запитання', [`Пишіть на ${link(ISSUES, 'сторінці звернень проєкту на GitHub')}. Для цього потрібен обліковий запис GitHub, а звернення бачать усі, тому не додавайте нічого особистого, зокрема записів і неперевірених журналів.`]],
  ],
};

const dl = (rows, cls) => `<dl class="${cls}">${rows.map(([t, d]) => `
        <div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}
      </dl>`;
const SUN = '<svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7.5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0-9M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const MOON = '<svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';
// Every screen has a dark file.png and a light file-light.png; the page starts light and site.js switches.
const phone = (t, file, alt, cls = '') => {
  const dark = `${t.root}assets/${file}`;
  const light = dark.replace('.png', '-light.png');
  return `<div class="shot${cls && ` ${cls}`}"><img class="phone" src="${light}" width="720" height="1600" loading="lazy" alt="${alt}"><button class="theme" type="button" data-dark="${dark}" data-to-light="${t.toLight}" data-to-dark="${t.toDark}" aria-label="${t.toDark}" title="${t.toDark}" hidden>${SUN}${MOON}</button></div>`;
};
const download = (t) => DOWNLOAD_URL ? `<a class="btn" href="${DOWNLOAD_URL}">${t.download}</a>` : '';
// Short install steps, folded under each download button.
const quick = (t) => DOWNLOAD_URL ? `
      <details class="quick">
        <summary>${t.quickH}</summary>
        <div>
          <ol>${t.quick.map((x) => `
            <li>${x}</li>`).join('')}
          </ol>
          <p><a href="#install">${t.quickMore}</a></p>
        </div>
      </details>` : '';

// Everything above <main>, the same on every page.
const top = (t) => {
  const url = SITE + (t.path ?? (t.lang === 'uk' ? 'uk/' : ''));
  const sub = t.path ? 'privacy/' : '';
  const suffix = t.lang === 'uk' ? '-uk' : '';
  return `<!DOCTYPE html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t.title}</title>
<meta name="description" content="${t.desc}">
<meta name="theme-color" content="#8d9e8e">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${SITE}${sub}">
<link rel="alternate" hreflang="uk" href="${SITE}uk/${sub}">
<link rel="alternate" hreflang="x-default" href="${SITE}${sub}">
<meta property="og:type" content="website">
<meta property="og:title" content="${t.title}">
<meta property="og:description" content="${t.desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}assets/share${suffix}.png">
<meta property="og:locale" content="${t.lang === 'uk' ? 'uk_UA' : 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${t.root}assets/icon.svg" type="image/svg+xml">
<link rel="preload" href="${t.root}assets/nunito-sans-${t.lang === 'uk' ? 'cyrillic' : 'latin'}.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${t.root}assets/site.css">${t.path ? '' : `
<script src="${t.root}assets/site.js" defer></script>`}
</head>
<body id="top">
<a class="skip" href="#main">${t.skip}</a>
<header class="wrap bar">
    <a class="brand" href="${t.home || '#top'}">${mark('mark')}<span>Rozum</span></a>
    <nav aria-label="${t.langNav}"><span aria-current="page">${t.self}</span><a href="${t.other.href}" lang="${t.other.lang}" hreflang="${t.other.lang}">${t.other.label}</a></nav>
</header>
`;
};

const page = (t) => {
  const suffix = t.lang === 'uk' ? '-uk' : '';
  const photo = heroPhoto(t);
  return `${top(t)}<main id="main" tabindex="-1">
<div class="hero${photo ? ' has-photo' : ''}">
  <div class="wrap intro">
    <h1>${t.h1}</h1>
    <div>
      <p class="lead">${t.lead}</p>
      <div class="actions">${download(t)}<a class="btn${DOWNLOAD_URL ? ' quiet-btn' : ''}" href="#session">${t.see}</a></div>
      <p class="status">${DOWNLOAD_URL ? t.statusReady : t.status}</p>${quick(t)}
    </div>
  </div>${photo ? `
  <img class="hero-photo" src="${t.root}assets/${photo}?v=${version(photo)}" alt="${t.heroAlt}" fetchpriority="high">` : ''}
</div>

  <section class="session" id="session">
    <div class="wrap session-top">
      <h2>${t.stripH}</h2>
      <div>
        <p>${t.stripP}</p>
        <button class="btn quiet-btn" id="play" type="button" data-play="${t.play}" data-stop="${t.stop}" hidden>${t.play}</button>
      </div>
    </div>
    <div class="wrap"><div class="track">
      <div class="line" aria-hidden="true"></div>${SILENCES.map((x) => `
      <span class="silence" style="left:${x}%" aria-hidden="true">${t.silence}</span>`).join('')}
      <div class="head" aria-hidden="true"></div>
      <p class="bell"><span><b>00:00</b> ${t.bellStart}</span>${BELL}</p>
      <div class="voices" role="tablist" aria-label="${t.stripLabel}">${VOICES.map((v, i) => `
        <button type="button" role="tab" id="v${i}" aria-controls="t${i}" aria-selected="${i === 0}" aria-label="${v.time} ${t.shorts[i]}" data-at="${v.at}" style="left:${v.at}%"><svg viewBox="0 0 55 56" aria-hidden="true"><path d="${v.d}"/></svg><b>${v.time}</b><span>${t.shorts[i]}</span></button>`).join('')}
      </div>
      <p class="bell last"><span><b>20:00</b> ${t.bellEnd}</span>${BELL}</p>
    </div></div>
    <div class="wrap spoken">${t.thoughts.map((x, i) => `
      <p role="tabpanel" id="t${i}" aria-labelledby="v${i}"${i ? '' : ' class="on"'}><b>${t.thoughtAt} ${VOICES[i].time}</b>${x}</p>`).join('')}
      <p class="aside" id="quiet">${t.quiet}</p>
      <p class="aside" id="end">${t.end}</p>
    </div>
  </section>

  <section class="dark">
    <div class="wrap split">
      ${phone(t, `live${suffix}.png`, t.liveAlt)}
      <div>
        <h2>${t.duringH}</h2>
        ${t.duringP.map((p) => `<p>${p}</p>`).join('\n        ')}
        ${dl(t.during, 'notes')}
      </div>
    </div>
  </section>

  <section class="after">
    <div class="wrap">
      <div class="after-top">
        <div>
          <h2>${t.afterH}</h2>
          <p>${t.afterP}</p>
          ${dl(t.after, 'notes')}
        </div>
        <div class="pair">${phone(t, `detail${suffix}.png`, t.detailAlt)}${phone(t, `sessions${suffix}.png`, t.listAlt, 'second')}</div>
      </div>
    </div>
  </section>

  <section class="private">
    <div class="wrap">
      <h2>${t.privH}</h2>
      <div class="private-body">
        <p class="big">${t.privP}</p>
        <div>
          <h3>${t.netH}</h3>
          ${dl(t.net, 'notes')}
        </div>
      </div>
    </div>
  </section>

  <section class="need">
    <div class="wrap">
      <h2>${t.needH}</h2>
      ${dl(t.need, 'facts')}
    </div>
  </section>
${DOWNLOAD_URL ? `
  <section class="need" id="install">
    <div class="wrap">
      <h2>${t.installH}</h2>
      ${dl(t.install, 'facts')}
    </div>
  </section>
` : ''}</main>

<footer class="close">
  <div class="wrap">
    ${mark('mark-big')}
    <div>
      <h2>${t.closeH}</h2>
      <p>${DOWNLOAD_URL ? t.closeReady : t.closeP}</p>
      ${download(t)}${quick(t)}
      <p class="fine"><a href="#top">${t.top}</a><a href="privacy/">${t.privacy}</a><a href="${t.other.href}" lang="${t.other.lang}" hreflang="${t.other.lang}">${t.other.label}</a><span>${t.shots}</span></p>
    </div>
  </div>
</footer>
</body>
</html>
`;
};

const privacyPage = (t) => `${top(t)}<main id="main" tabindex="-1" class="policy">
  <div class="wrap">
    <h1>${t.h1}</h1>
    <p class="lead">${t.lead}</p>
    <p>${t.updated}</p>
${t.sections.map(([title, paragraphs]) => `    <section>
      <h2>${title}</h2>
      <div>${paragraphs.map((p) => `
        <p>${p}</p>`).join('')}
      </div>
    </section>`).join('\n')}
    <p class="fine"><a href="${t.home}">${t.homeLabel}</a><a href="${t.other.href}" lang="${t.other.lang}" hreflang="${t.other.lang}">${t.other.label}</a></p>
  </div>
</main>
</body>
</html>
`;

for (const dir of ['privacy/', 'uk/privacy/']) mkdirSync(new URL(dir, import.meta.url), { recursive: true });
for (const t of [en, uk]) writeFileSync(new URL(t.out, import.meta.url), page(t));
for (const t of [enPrivacy, ukPrivacy]) writeFileSync(new URL(t.out, import.meta.url), privacyPage(t));
writeFileSync(new URL('assets/icon.svg', import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><rect width="1024" height="1024" rx="220" fill="#8d9e8e"/><g transform="translate(-102 -64) scale(1.2)" fill="none" stroke="#f7ecdd" stroke-width="30" stroke-linecap="round" stroke-linejoin="round">${MARK}</g></svg>\n`);
console.log('Built the home and privacy pages in English and Ukrainian');
