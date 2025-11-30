const mockProjects = [
  {
    id: 1,
    name: "ФЕЦ Варна Юг 5MW",
    location: "Варна",
    status: "Строеж",
    progress: 75,
    lastUpdate: "2025-11-28",
    capacity: "5 MW",
    type: "Соларен парк"
  },
  {
    id: 2,
    name: "Монтаж на покрив Кауфланд София",
    location: "София",
    status: "Строеж",
    progress: 65,
    lastUpdate: "2025-11-27",
    capacity: "250 kW",
    type: "Покривна инсталация"
  },
  {
    id: 3,
    name: "Соларен парк Ямбол 10MW",
    location: "Ямбол",
    status: "Идеен проект",
    progress: 10,
    lastUpdate: "2025-11-25",
    capacity: "10 MW",
    type: "Соларен парк"
  },
  {
    id: 4,
    name: "ФЕЦ Пловдив Индустриална зона",
    location: "Пловдив",
    status: "Технически проект",
    progress: 35,
    lastUpdate: "2025-11-26",
    capacity: "1.2 MW",
    type: "Индустриална инсталация"
  },
  {
    id: 5,
    name: "Соларна система Бургас Порт",
    location: "Бургас",
    status: "Разрешително за строеж",
    progress: 50,
    lastUpdate: "2025-11-29",
    capacity: "3 MW",
    type: "Индустриална инсталация"
  },
  {
    id: 6,
    name: "ФЕЦ Стара Загора Селище",
    location: "Стара Загора",
    status: "Акт 15",
    progress: 95,
    lastUpdate: "2025-11-30",
    capacity: "500 kW",
    type: "Соларен парк"
  }
];

const mockChatHistory = [
  {
    id: 1,
    role: "user",
    content: "Какви са изискванията за Акт 15?",
    timestamp: "2025-11-30T10:30:00"
  },
  {
    id: 2,
    role: "assistant",
    content: "Акт 15 е документ за установяване годността за приемане на строежа. Изисква се:\n\n1. Завършен строеж според одобрения проект\n2. Изпитване на инсталациите\n3. Проверка от упълномощени лица\n4. Съответствие с техническите спецификации",
    timestamp: "2025-11-30T10:30:15"
  }
];

export const getProjects = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        data: mockProjects
      });
    }, 300);
  });
};

export const getProjectById = async (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const project = mockProjects.find(p => p.id === parseInt(id));
      resolve({
        success: true,
        data: project || null
      });
    }, 200);
  });
};

export const getChatHistory = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        data: mockChatHistory
      });
    }, 200);
  });
};

export const sendChatMessage = async (message) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const responses = [
        "Разбирам вашия въпрос. Според нормативните изисквания...",
        "Това е добър въпрос. В контекста на българското законодателство...",
        "Съгласно техническите спецификации и добрите практики..."
      ];

      resolve({
        success: true,
        data: {
          id: Date.now(),
          role: "assistant",
          content: responses[Math.floor(Math.random() * responses.length)],
          timestamp: new Date().toISOString()
        }
      });
    }, 800);
  });
};

export const getServerStatus = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        data: {
          connected: true,
          status: "Свързан",
          latency: 45
        }
      });
    }, 100);
  });
};
