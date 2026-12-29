// Generates index.html (English) and uk/index.html (Ukrainian).
// Run `node build.mjs` after any text change, then commit the output.
import { writeFileSync, mkdirSync, existsSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

// Public address of the site. Change it if the repository or domain changes.
const SITE = 'https://ctalebap.github.io/rozum-app/';
// Link to the APK or store page. While empty, the site says the release is being prepared.
const DOWNLOAD_URL = '';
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
  status: 'For Android 8.0 and newer. The first public release is being prepared.', statusReady: 'For Android 8.0 and newer.',
  see: 'See an example session',
  stripH: 'A 20-minute session, start to finish', stripP: 'The line is time spent sitting, mostly in silence. Each sound wave is a thought said aloud. Choose one to read what Rozum wrote down.',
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
  need: [['Phone', 'Android 8.0 or newer.'], ['Speech model', 'A one-time download. The recommended one is about 153 MB; a lighter one for older phones is about 99 MB. You can cancel the download and continue it later. You can also record before it arrives, and your thoughts are written down once it does.'], ['Free space', 'At least 200 MB to start recording, plus room for the speech model. If the phone is almost full during a session, Rozum ends the session and saves it.'], ['Languages', 'Speech in English and Ukrainian, recognised automatically. The menus are in both languages too, and follow your phone’s language.'], ['Long sessions', 'Some phones, Xiaomi among them, restrict apps while the screen is off. Rozum’s settings show how to allow long sessions.']],
  closeH: 'Rozum means “mind” in Ukrainian.', closeP: 'The first public Android release is being prepared.', closeReady: 'Sit down, speak up, and read it later.',
  toLight: 'Show this screen in the light theme', toDark: 'Show this screen in the dark theme',
  shots: 'App screens show example data.', top: 'Back to top',
};

const uk = {
  lang: 'uk', out: 'uk/index.html', root: '../', other: { href: '../', lang: 'en', label: 'English' }, self: 'Українська', langNav: 'Мова',
  title: 'Rozum: голосові нотатки для медитації', desc: 'Rozum слухає, поки ви медитуєте, і перетворює сказане вголос на текст, українською або англійською, просто на вашому Android-телефоні.',
  skip: 'Перейти до вмісту',
  h1: 'З’явилася думка? Скажіть її вголос і медитуйте далі.',
  lead: 'Поки ви медитуєте, Rozum слухає й перетворює ваші слова на текст. Українською або англійською. Навіть із вимкненим екраном. Усі записи зберігаються на вашому телефоні.',
  play: 'Показати за 18 секунд', stop: 'Зупинити', download: 'Завантажити для Android',
  status: 'Для Android 8.0 і новіших версій. Готуємо першу публічну версію.', statusReady: 'Для Android 8.0 і новіших версій.',
  see: 'Подивитися, як це працює',
  stripH: '20 хвилин медитації', stripP: 'Майже весь час — тиша. Кожна хвиля на шкалі позначає думку, яку ви висловили вголос. Натисніть на хвилю, щоб прочитати запис.',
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
  need: [['Телефон', 'Android 8.0 або новіша версія.'], ['Модель розпізнавання', 'Завантажується один раз. Рекомендована займає близько 153 МБ, легша для старіших телефонів — близько 99 МБ. Завантаження можна скасувати й продовжити згодом. Записувати можна ще до завантаження: текст з’явиться, щойно модель буде готова.'], ['Вільна пам’ять', 'Щонайменше 200 МБ, щоб почати запис, і додаткове місце для моделі розпізнавання. Якщо пам’ять телефона майже заповниться під час медитації, Rozum зупинить запис і збереже його.'], ['Мови', 'Розпізнає українську та англійську й визначає мову автоматично. Меню також доступне обома мовами: застосунок використовує мову телефона.'], ['Тривалі медитації', 'Деякі телефони, зокрема Xiaomi, обмежують роботу застосунків із вимкненим екраном. У налаштуваннях Rozum є підказка, як уникнути переривання тривалих медитацій.']],
  closeH: 'Розум. Місце, де з’являються думки.', closeP: 'Готуємо першу публічну версію для Android.', closeReady: 'Сядьте, говоріть, а прочитаєте згодом.',
  toLight: 'Показати цей екран у світлій темі', toDark: 'Показати цей екран у темній темі',
  shots: 'На екранах застосунку показано приклади даних.', top: 'Нагору',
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

const page = (t) => {
  const url = SITE + (t.lang === 'uk' ? 'uk/' : '');
  const suffix = t.lang === 'uk' ? '-uk' : '';
  const photo = heroPhoto(t);
  return `<!DOCTYPE html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t.title}</title>
<meta name="description" content="${t.desc}">
<meta name="theme-color" content="#8d9e8e">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${SITE}">
<link rel="alternate" hreflang="uk" href="${SITE}uk/">
<link rel="alternate" hreflang="x-default" href="${SITE}">
<meta property="og:type" content="website">
<meta property="og:title" content="${t.title}">
<meta property="og:description" content="${t.desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}assets/share${suffix}.png">
<meta property="og:locale" content="${t.lang === 'uk' ? 'uk_UA' : 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${t.root}assets/icon.svg" type="image/svg+xml">
<link rel="preload" href="${t.root}assets/nunito-sans-${t.lang === 'uk' ? 'cyrillic' : 'latin'}.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${t.root}assets/site.css">
<script src="${t.root}assets/site.js" defer></script>
</head>
<body id="top">
<a class="skip" href="#main">${t.skip}</a>
<header class="wrap bar">
    <a class="brand" href="#top">${mark('mark')}<span>Rozum</span></a>
    <nav aria-label="${t.langNav}"><span aria-current="page">${t.self}</span><a href="${t.other.href}" lang="${t.other.lang}" hreflang="${t.other.lang}">${t.other.label}</a></nav>
</header>
<main id="main" tabindex="-1">
<div class="hero${photo ? ' has-photo' : ''}">
  <div class="wrap intro">
    <h1>${t.h1}</h1>
    <div>
      <p class="lead">${t.lead}</p>
      <div class="actions">${download(t)}<a class="btn${DOWNLOAD_URL ? ' quiet-btn' : ''}" href="#session">${t.see}</a></div>
      <p class="status">${DOWNLOAD_URL ? t.statusReady : t.status}</p>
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
</main>

<footer class="close">
  <div class="wrap">
    ${mark('mark-big')}
    <div>
      <h2>${t.closeH}</h2>
      <p>${DOWNLOAD_URL ? t.closeReady : t.closeP}</p>
      ${download(t)}
      <p class="fine"><a href="#top">${t.top}</a><a href="${t.other.href}" lang="${t.other.lang}" hreflang="${t.other.lang}">${t.other.label}</a><span>${t.shots}</span></p>
    </div>
  </div>
</footer>
</body>
</html>
`;
};

mkdirSync(new URL('uk/', import.meta.url), { recursive: true });
for (const t of [en, uk]) writeFileSync(new URL(t.out, import.meta.url), page(t));
writeFileSync(new URL('assets/icon.svg', import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><rect width="1024" height="1024" rx="220" fill="#8d9e8e"/><g transform="translate(-102 -64) scale(1.2)" fill="none" stroke="#f7ecdd" stroke-width="30" stroke-linecap="round" stroke-linejoin="round">${MARK}</g></svg>\n`);
console.log('Built index.html and uk/index.html');
