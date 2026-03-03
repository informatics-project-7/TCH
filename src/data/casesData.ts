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
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=800&q=80",
    partner: "Т-Банк",
    partnerLogo: "/tbank_yellow.png"  // ✅ Путь от корня public/
  },
  {
    id: 2,
    title: "SkillMap — Агрегатор IT-активностей",
    shortDesc: "Собери все IT-события в одном месте!",
    fullDesc: "Наш университет каждый день делает крутые штуки для школьников: вебинары с гуру IT, хакатоны, курсы по Python и GameDev, Дни открытых дверей, интервью со студентами, олимпиадные интенсивы. Десятки событий! Но есть беда — информация разбросана по разным источникам. Ваша миссия: создать единый digital-хаб — платформу, которая соберет все IT-активности в одном месте и научится предлагать каждому школьнику то, что ему действительно нужно.",
    roles: ["Frontend", "Backend", "Fullstack", "Data Analyst"],
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    partner: "Университет Иннополис",
    partnerLogo: "/innopolis-logo.png"  // ✅ Путь от корня public/
  },
  {
    id: 3,
    title: "Кейс от МТС",
    shortDesc: "Скоро...",
    fullDesc: "Описание кейса будет опубликовано в ближайшее время. Следите за обновлениями!",
    roles: ["Frontend", "Backend", "Mobile Dev"],
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
    partner: "МТС",
    partnerLogo: ""
  },
  {
    id: 4,
    title: "Кейс от Яндекс",
    shortDesc: "Скоро...",
    fullDesc: "Описание кейса будет опубликовано в ближайшее время. Следите за обновлениями!",
    roles: ["Frontend", "Backend", "ML Engineer"],
    image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&w=800&q=80",
    partner: "Яндекс",
    partnerLogo: ""
  },
  {
    id: 5,
    title: "Кейс от Авито",
    shortDesc: "Скоро...",
    fullDesc: "Описание кейса будет опубликовано в ближайшее время. Следите за обновлениями!",
    roles: ["Frontend", "Backend", "Product Designer"],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
    partner: "Авито",
    partnerLogo: ""
  },
  {
    id: 6,
    title: "Кейс от Озон",
    shortDesc: "Скоро...",
    fullDesc: "Описание кейса будет опубликовано в ближайшее время. Следите за обновлениями!",
    roles: ["Frontend", "Backend", "Data Analyst"],
    image: "https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=800&q=80",
    partner: "Озон",
    partnerLogo: ""
  },
  {
    id: 7,
    title: "Эко-технологии будущего",
    shortDesc: "Устойчивое развитие и инновации",
    fullDesc: "Разработка решений для экологического мониторинга и устойчивого развития промышленных предприятий. Используйте технологии для создания более чистой планеты.",
    roles: ["Frontend", "Backend", "Data Scientist", "IoT Engineer"],
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=800&q=80",
    partner: "СИБУР",
    partnerLogo: "/sibur-logo.png"  // ✅ Путь от корня public/
  }
];