const picker = document.querySelector('.theme-picker');
const theme = picker.querySelector('select');
const root = document.documentElement;

theme.value = root.dataset.theme || 'system';
theme.addEventListener('change', () => {
  if (theme.value === 'system') {
    delete root.dataset.theme;
  } else {
    root.dataset.theme = theme.value;
  }
  try {
    localStorage.setItem('portfolio-theme', theme.value);
  } catch {
    // The current page still respects the selection without storage.
  }
});
picker.hidden = false;

/* Light follows the pointer. At most one style write happens per frame, however often the pointer reports. */
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (value) => Math.max(-1, Math.min(1, value));
const boxes = new Map();

// The English HTML remains the fallback and the source for switching back to English.
const translations = {
  ru: {
    title: "Дмитрий — независимый разработчик",
    description: "Дмитрий, независимый разработчик. Создаю ботов для Telegram и лёгкие сайты. Посмотрите код Raining or Not и мой профиль на GitHub.",
    skip: "К содержимому",
    home: "Дмитрий, в начало страницы",
    name: "Дмитрий",
    nav: "Основная навигация",
    projects: "Проекты",
    approach: "Подход",
    about: "Обо мне",
    theme: "Тема оформления",
    system: "Системная",
    light: "Светлая",
    dark: "Тёмная",
    language: "Язык страницы",
    auto: "Авто",
    role: "Независимый разработчик",
    greeting: "Привет, я",
    lead: "Создаю ботов для Telegram и лёгкие сайты. Есть идея для проекта? Давайте обсудим.",
    connect: "Мой GitHub",
    view: "К проектам",
    play: "Запустить волну на узле",
    selected: "Избранные проекты",
    rain: "Исходный код бота для Telegram, который показывает, когда в вашем районе ожидается дождь. В коде есть режим наблюдения на 12 часов. Он предупреждает, если по новому прогнозу дождь начнётся раньше.",
    release: "Код версии v0.1.0",
    repository: "Репозиторий",
    portfolio: "Это портфолио",
    site: "Статический сайт с узлом в центре композиции. Тема подстраивается под настройки системы. Все проекты и ссылки доступны даже с отключённым JavaScript.",
    source: "Код сайта",
    method: "Мой подход",
    question: "Начинаю с одного вопроса.",
    answer: "«Брать ли с собой зонт?» Чтобы ответить, достаточно знать, когда ожидается дождь. Для разового прогноза Raining or Not передаёт погодному сервису округлённые координаты и не хранит историю местоположений.",
    bio: "Я Дмитрий. Работаю офис-менеджером, а в свободное время разрабатываю собственные проекты.",
    invite: "Давайте сделаем проект вместе.",
    contact: "Какую повседневную задачу вы хотели бы упростить? Расскажите, как решаете её сейчас.",
    back: "Наверх"
  },
  de: {
    title: "Dmitry – Unabhängiger Entwickler",
    description: "Dmitry, unabhängiger Entwickler von Telegram-Bots und schlanken Websites. Entdecke den Quellcode von Raining or Not und mein Profil auf GitHub.",
    skip: "Zum Inhalt",
    home: "Dmitry, zum Seitenanfang",
    name: "Dmitry",
    nav: "Hauptnavigation",
    projects: "Projekte",
    approach: "Arbeitsweise",
    about: "Über mich",
    theme: "Farbschema",
    system: "System",
    light: "Hell",
    dark: "Dunkel",
    language: "Sprache der Seite",
    auto: "Automatisch",
    role: "Unabhängiger Entwickler",
    greeting: "Hallo, ich bin",
    lead: "Ich entwickle Telegram-Bots und schlanke Websites. Hast du eine Projektidee? Lass uns darüber sprechen.",
    connect: "Mein GitHub-Profil",
    view: "Projekte",
    play: "Lichtwelle auf dem Knoten auslösen",
    selected: "Ausgewählte Projekte",
    rain: "Quellcode für einen Telegram-Bot, der aus stündlichen Wetterdaten den nächsten Regenzeitraum vor Ort ermittelt. Auf Wunsch kann er zwölf Stunden lang darauf hinweisen, wenn Regen früher als erwartet einsetzt.",
    release: "Quellcode v0.1.0",
    repository: "Projektarchiv",
    portfolio: "Dieses Portfolio",
    site: "Eine schlanke statische Website mit einem Knoten als Leitmotiv. Das Farbschema folgt deiner Systemeinstellung. Alle Projekte und Links sind auch ohne JavaScript zugänglich.",
    source: "Quellcode der Website",
    method: "Meine Arbeitsweise",
    question: "Am Anfang steht eine Frage.",
    answer: "„Brauche ich einen Regenschirm?“ Dafür reicht es zu wissen, wann es regnen soll. Bei einer einmaligen Abfrage sendet Raining or Not gerundete Koordinaten an den Wetterdienst und speichert keinen Standortverlauf.",
    bio: "Ich bin Dmitry. Hauptberuflich leite ich ein Büro. In meiner Freizeit entwickle ich eigene Softwareprojekte.",
    invite: "Lass uns zusammen etwas entwickeln.",
    contact: "Welche alltägliche Aufgabe möchtest du vereinfachen? Erzähl mir, wie du sie heute erledigst.",
    back: "Nach oben"
  },
  es: {
    title: "Dmitry — Desarrollador independiente",
    description: "Soy Dmitry, desarrollador independiente de bots de Telegram y sitios web ligeros. Explora el código de Raining or Not y mi perfil de GitHub.",
    skip: "Saltar al contenido",
    home: "Dmitry, volver al inicio",
    name: "Dmitry",
    nav: "Navegación principal",
    projects: "Proyectos",
    approach: "Enfoque",
    about: "Sobre mí",
    theme: "Tema de color",
    system: "Sistema",
    light: "Claro",
    dark: "Oscuro",
    language: "Idioma de la página",
    auto: "Automático",
    role: "Desarrollador independiente",
    greeting: "Hola, soy",
    lead: "Desarrollo bots de Telegram y sitios web ligeros. ¿Tienes un proyecto en mente? Hablemos.",
    connect: "Mi perfil de GitHub",
    view: "Proyectos",
    play: "Activar una onda de luz en el nudo",
    selected: "Proyectos destacados",
    rain: "Código de un bot de Telegram que indica el próximo período de lluvia en tu zona a partir de pronósticos por hora. Puedes activar un seguimiento de 12 horas para recibir un aviso si se adelanta la lluvia.",
    release: "Código de la versión v0.1.0",
    repository: "Repositorio",
    portfolio: "Este portafolio",
    site: "Un sitio estático y ligero con un nudo como motivo visual. Se adapta al tema del sistema y permite consultar todos los proyectos y enlaces incluso sin JavaScript.",
    source: "Código del sitio",
    method: "Mi enfoque",
    question: "Empiezo con una pregunta.",
    answer: "«¿Necesitaré un paraguas?» Basta con saber cuándo va a llover. En una consulta puntual, Raining or Not envía coordenadas redondeadas al servicio meteorológico y no guarda un historial de ubicaciones.",
    bio: "Soy Dmitry. Trabajo a tiempo completo en la gestión de una oficina y en mi tiempo libre desarrollo mis propios proyectos de software.",
    invite: "Creemos algo juntos.",
    contact: "¿Hay alguna tarea cotidiana que te gustaría simplificar? Cuéntame cómo la haces ahora.",
    back: "Volver arriba"
  },
  pt: {
    title: "Dmitry — Desenvolvedor independente",
    description: "Sou Dmitry, desenvolvedor independente de bots para o Telegram e sites leves. Conheça o código do Raining or Not e o meu perfil no GitHub.",
    skip: "Ir para o conteúdo",
    home: "Dmitry, voltar ao início",
    name: "Dmitry",
    nav: "Navegação principal",
    projects: "Projetos",
    approach: "Como trabalho",
    about: "Sobre mim",
    theme: "Tema de cores",
    system: "Sistema",
    light: "Claro",
    dark: "Escuro",
    language: "Idioma da página",
    auto: "Automático",
    role: "Desenvolvedor independente",
    greeting: "Olá, sou o",
    lead: "Crio bots para o Telegram e sites leves. Tem um projeto em mente? Vamos conversar.",
    connect: "Meu GitHub",
    view: "Ver projetos",
    play: "Ativar uma onda de luz no nó",
    selected: "Projetos em destaque",
    rain: "Código de um bot para o Telegram que usa previsões por hora para indicar o próximo período de chuva na sua região. É possível ativar o acompanhamento por 12 horas para receber um aviso se a chuva chegar mais cedo.",
    release: "Código da versão v0.1.0",
    repository: "Repositório",
    portfolio: "Este portfólio",
    site: "Um site estático e leve com um nó como elemento visual central. O tema acompanha as preferências do sistema. Todos os projetos e links funcionam mesmo com o JavaScript desativado.",
    source: "Código do site",
    method: "Como trabalho",
    question: "Começo com uma pergunta.",
    answer: "“Vou precisar de um guarda-chuva?” Basta saber quando deve chover. Para uma consulta avulsa, o Raining or Not envia coordenadas arredondadas ao serviço de meteorologia e não guarda o histórico de localização.",
    bio: "Sou o Dmitry. Trabalho em tempo integral na gestão de um escritório e desenvolvo os meus próprios projetos de software nas horas livres.",
    invite: "Vamos criar algo juntos.",
    contact: "Que tarefa do dia a dia gostaria de simplificar? Conte como você faz isso hoje.",
    back: "Voltar ao topo"
  }
};

const languagePicker = document.querySelector('.language-picker');
const language = languagePicker.querySelector('select');
const messages = Array.from(document.querySelectorAll('[data-copy]'), element => {
  let attribute = null;
  if (element.hasAttribute('aria-label')) attribute = 'aria-label';
  if (element.matches('meta')) attribute = 'content';
  const english = attribute ? element.getAttribute(attribute) : element.textContent;
  return { element, attribute, english };
});

function applyLanguage() {
  const locale = pageLanguage();
  const copy = translations[locale];
  root.lang = locale;
  for (const { element, attribute, english } of messages) {
    const text = copy?.[element.dataset.copy] ?? english;
    if (attribute) element.setAttribute(attribute, text);
    else element.textContent = text;
  }
  languagePicker.querySelector('.language-code').textContent = locale.toUpperCase();
  language.value = languageMode;
  boxes.clear();
}

language.addEventListener('change', () => {
  languageMode = language.value;
  applyLanguage();
  try {
    localStorage.setItem('portfolio-language', languageMode);
  } catch {
    // Keep the choice for this page even if the browser blocks storage.
  }
});
window.addEventListener('languagechange', () => {
  if (languageMode === 'auto') applyLanguage();
});
applyLanguage();
languagePicker.hidden = false;
root.removeAttribute('data-localizing');

addEventListener('scroll', () => boxes.clear(), { passive: true });
addEventListener('resize', () => boxes.clear());

function follow(area, origin, onRest) {
  let x = 0, y = 0, frame = 0;
  const write = () => {
    frame = 0;
    area.style.setProperty('--px', x.toFixed(3));
    area.style.setProperty('--py', y.toFixed(3));
  };
  const queue = () => { if (!frame) frame = requestAnimationFrame(write); };
  area.addEventListener('pointermove', (event) => {
    if (reduce.matches || event.pointerType === 'touch') return;
    const box = boxes.get(origin) || origin.getBoundingClientRect();
    boxes.set(origin, box);
    x = clamp((event.clientX - box.left) / box.width * 2 - 1);
    y = clamp((event.clientY - box.top) / box.height * 2 - 1);
    queue();
  });
  area.addEventListener('pointerleave', () => { x = y = 0; queue(); onRest?.(); });
}

// The knot leans toward a pointer anywhere in the introduction.
const hero = document.querySelector('.hero');
const art = hero.querySelector('.art');
const knot = art.querySelector('.knot');
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  art.classList.add('live');
  follow(hero, art, () => hero.removeAttribute('data-lit'));
  hero.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'touch') hero.setAttribute('data-lit', '');
  });
}
document.querySelectorAll('.cover').forEach((cover) => follow(cover, cover));

// A pool of light sits under the pointer inside a button, and returns to the centre for the keyboard.
function pool(event, target) {
  const box = target.getBoundingClientRect();
  target.style.setProperty('--mx', `${((event.clientX - box.left) / box.width * 100).toFixed(1)}%`);
  target.style.setProperty('--my', `${((event.clientY - box.top) / box.height * 100).toFixed(1)}%`);
}
addEventListener('pointermove', (event) => {
  if (reduce.matches || event.pointerType === 'touch') return;
  const button = event.target.closest('.button');
  if (button) pool(event, button);
}, { passive: true });
addEventListener('focusin', (event) => {
  const button = event.target.closest('.button');
  if (button) {
    button.style.removeProperty('--mx');
    button.style.removeProperty('--my');
  }
});

// A tap sends rings of light out from the point of touch. The rings only fade, one after another.
const rings = knot.querySelectorAll('.ripple i');
const ripple = () => {
  rings.forEach((ring, index) => {
    if (typeof ring.animate !== 'function') return;
    ring.getAnimations().forEach((animation) => animation.cancel());
    ring.animate([{ opacity: 0 }, { opacity: 1, offset: .25 }, { opacity: 0 }], { duration: 480, delay: index * 160, easing: 'ease-out' });
  });
};
const playKnot = art.querySelector('.play-knot');
function syncMotion() {
  playKnot.hidden = reduce.matches || typeof Element.prototype.animate !== 'function';
  if (reduce.matches) {
    rings.forEach(ring => ring.getAnimations?.().forEach(animation => animation.cancel()));
    hero.removeAttribute('data-lit');
  }
}
syncMotion();
reduce.addEventListener('change', syncMotion);

if (rings.length) {
  // Warm the light layers at idle unless the visitor interacts first.
  let idle = null;
  let touched = false;
  const interact = () => {
    touched = true;
    art.removeAttribute('data-warm');
    if (idle !== null) cancelIdleCallback(idle);
    idle = null;
  };
  const warm = () => {
    idle = null;
    if (touched || reduce.matches) return;
    art.setAttribute('data-warm', '');
    ripple();
    setTimeout(() => art.removeAttribute('data-warm'), 1300);
  };
  if ('requestIdleCallback' in window) idle = requestIdleCallback(warm, { timeout: 3500 });
  else setTimeout(warm, 1800);
  hero.addEventListener('pointerenter', interact);
  art.addEventListener('click', (event) => {
    if (reduce.matches) return;
    interact();
    const box = knot.getBoundingClientRect();
    const keyboard = event.detail === 0;
    const x = keyboard ? 50 : (event.clientX - box.left) / box.width * 100;
    const y = keyboard ? 50 : (event.clientY - box.top) / box.height * 100;
    if (x < -20 || x > 120 || y < -20 || y > 120) return;
    knot.style.setProperty('--rx', `${x.toFixed(1)}%`);
    knot.style.setProperty('--ry', `${y.toFixed(1)}%`);
    ripple();
  });
}

// The slow pulse in the hero rests when the hero is off screen or the tab is in the background.
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => art.toggleAttribute('data-offscreen', !entry.isIntersecting)).observe(art);
}
const setPaused = () => root.toggleAttribute('data-paused', document.hidden);
document.addEventListener('visibilitychange', setPaused);
setPaused();
