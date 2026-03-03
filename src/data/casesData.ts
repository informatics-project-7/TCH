export interface Case {
  id: number;
  title: string;
  shortDesc: string;
  fullDesc: string;
  roles: string[];
  image: string;
  partner: string;
  partnerLogo: string;
}

export const casesData: Case[] = [
  {
    id: 1,
    title: "Финансы для подростков",
    shortDesc: "Создай финансовый инструмент для своего поколения",
    fullDesc: "Банки делают продукты для взрослых, а подростки разбираются с деньгами сами — методом проб и ошибок. В этом треке вы придумаете и прототипируете финансовый инструмент для людей вашего возраста: умную копилку, аналитику расходов без занудства, сервис «скинуться с друзьями» и другие актуальные идеи.",
    roles: ["Frontend", "Backend", "UI/UX", "Product Designer"],
    image: "Tbank_image.avif",
    partner: "Т-Банк",
    partnerLogo: "/tbank_yellow.png"  // ✅ Путь от корня public/
  },
  {
    id: 2,
    title: "SkillMap — Агрегатор IT-активностей",
    shortDesc: "Собери все IT-события в одном месте!",
    fullDesc: "Наш университет каждый день делает крутые штуки для школьников: вебинары с гуру IT, хакатоны, курсы по Python и GameDev, Дни открытых дверей, интервью со студентами, олимпиадные интенсивы. Десятки событий! Но есть беда — информация разбросана по разным источникам. Ваша миссия: создать единый digital-хаб — платформу, которая соберет все IT-активности в одном месте и научится предлагать каждому школьнику то, что ему действительно нужно.",
    roles: ["Frontend", "Backend", "Fullstack", "Data Analyst"],
    image: "UI_image.avif",
    partner: "Университет Иннополис",
    partnerLogo: "/innopolis-logo.png"  // ✅ Путь от корня public/
  },
  {
    id: 3,
    title: "Кейс от МТС",
    shortDesc: "Скоро...",
    fullDesc: "Описание кейса будет опубликовано в ближайшее время. Следите за обновлениями!",
    roles: ["Frontend", "Backend", "Mobile Dev"],
    image: "MTC_image.avif",
    partner: "МТС",
    partnerLogo: "mts-logo.png"
  },
  {
    id: 4,
    title: "Кейс от Яндекс",
    shortDesc: "Скоро...",
    fullDesc: "Описание кейса будет опубликовано в ближайшее время. Следите за обновлениями!",
    roles: ["Frontend", "Backend", "ML Engineer"],
    image: "Yandex_image.avif",
    partner: "Яндекс",
    partnerLogo: "yandex-logo.png"
  },
  {
    id: 5,
    title: "Кейс от Авито",
    shortDesc: "Скоро...",
    fullDesc: "Описание кейса будет опубликовано в ближайшее время. Следите за обновлениями!",
    roles: ["Frontend", "Backend", "Product Designer"],
    image: "Avito_image.avif",
    partner: "Авито",
    partnerLogo: "avito-logo.png"
  },
  {
    id: 6,
    title: "Кейс от Озон",
    shortDesc: "Скоро...",
    fullDesc: "Описание кейса будет опубликовано в ближайшее время. Следите за обновлениями!",
    roles: ["Frontend", "Backend", "Data Analyst"],
    image: "Ozon_image.avif",
    partner: "Озон",
    partnerLogo: "ozon-logo.jpeg"
  },
  {
    id: 7,
    title: "Эко-технологии будущего",
    shortDesc: "Устойчивое развитие и инновации",
    fullDesc: "Разработка решений для экологического мониторинга и устойчивого развития промышленных предприятий. Используйте технологии для создания более чистой планеты.",
    roles: ["Frontend", "Backend", "Data Scientist", "IoT Engineer"],
    image: "Sibur_image.avif",
    partner: "СИБУР",
    partnerLogo: "/sibur-logo.png"  // ✅ Путь от корня public/
  }
];