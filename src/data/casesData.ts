// ✅ Правильный экспорт интерфейса
export interface Case {
  id: number;
  title: string;
  shortDesc: string;
  fullDesc: string;
  roles: string[];
  image: string;
}

// ✅ Правильный экспорт массива данных
export const casesData: Case[] = [
  {
    id: 1,
    title: "Умный город: Трафик",
    shortDesc: "Оптимизация светофоров с помощью ИИ",
    fullDesc: "Разработать алгоритм предсказания пробок и адаптивного управления светофорами на основе данных с камер и датчиков.",
    roles: ["Data Scientist", "Backend Dev", "Frontend Dev"],
    image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "EdTech Геймификация",
    shortDesc: "Платформа обучения через игру",
    fullDesc: "Создать веб-сервис, где школьники решают задачи по математике, чтобы прокачивать своего персонажа.",
    roles: ["Game Designer", "Unity Dev", "UI/UX"],
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Эко-мониторинг",
    shortDesc: "Дрон для обнаружения пожаров",
    fullDesc: "ПО для автономных дронов, способное распознавать дым в лесу с помощью компьютерного зрения.",
    roles: ["Embedded Engineer", "CV Engineer", "Cloud Arch"],
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=800&q=80"
  }
];