/* Game catalog data: hardware products and shop categories. */
window.XakerCatalog = (() => {
const pcCatalog=[
  {
    "id": "gpu_basic",
    "cat": "gpu",
    "name": "Видеокарта GeForce GTX 1050",
    "desc": "Начальный графический адаптер · 2 ГБ",
    "price": 6500,
    "icon": "gpu"
  },
  {
    "id": "gpu_mid",
    "cat": "gpu",
    "name": "Видеокарта Radeon RX 6600",
    "desc": "Игровая видеокарта · 8 ГБ",
    "price": 18500,
    "icon": "gpu"
  },
  {
    "id": "gpu_pro",
    "cat": "gpu",
    "name": "Видеокарта GeForce RTX 4070",
    "desc": "Мощная видеокарта · 12 ГБ",
    "price": 62000,
    "icon": "gpu"
  },
  {
    "id": "gpu_ultimate",
    "cat": "gpu",
    "name": "Видеокарта RTX 5090",
    "desc": "Флагманская видеокарта · 32 ГБ",
    "price": 220000,
    "icon": "gpu"
  },
  {
    "id": "cpu_basic",
    "cat": "cpu",
    "name": "Процессор Intel Core i3",
    "desc": "4 ядра · базовая производительность",
    "price": 5200,
    "icon": "cpu"
  },
  {
    "id": "cpu_mid",
    "cat": "cpu",
    "name": "Процессор AMD Ryzen 5",
    "desc": "6 ядер · универсальный процессор",
    "price": 14500,
    "icon": "cpu"
  },
  {
    "id": "cpu_pro",
    "cat": "cpu",
    "name": "Процессор Intel Core i7",
    "desc": "20 потоков · высокая производительность",
    "price": 38500,
    "icon": "cpu"
  },
  {
    "id": "cpu_ultimate",
    "cat": "cpu",
    "name": "Процессор AMD Ryzen 9",
    "desc": "16 ядер · флагманская серия",
    "price": 69000,
    "icon": "cpu"
  },
  {
    "id": "mb_basic",
    "cat": "motherboard",
    "name": "Материнская плата A520",
    "desc": "Базовая плата AM4",
    "price": 4200,
    "icon": "board"
  },
  {
    "id": "mb_mid",
    "cat": "motherboard",
    "name": "Материнская плата B550",
    "desc": "AM4 · PCIe · M.2",
    "price": 9500,
    "icon": "board"
  },
  {
    "id": "mb_pro",
    "cat": "motherboard",
    "name": "Материнская плата Z790",
    "desc": "Intel · расширенные возможности",
    "price": 23500,
    "icon": "board"
  },
  {
    "id": "ram_8",
    "cat": "ram",
    "name": "Оперативная память DDR4 8 ГБ",
    "desc": "Один модуль памяти",
    "price": 1800,
    "icon": "ram"
  },
  {
    "id": "ram_16",
    "cat": "ram",
    "name": "Оперативная память DDR4 16 ГБ",
    "desc": "Комплект для повседневных задач",
    "price": 3600,
    "icon": "ram"
  },
  {
    "id": "ram_32",
    "cat": "ram",
    "name": "Оперативная память DDR5 32 ГБ",
    "desc": "Высокая скорость · комплект",
    "price": 8900,
    "icon": "ram"
  },
  {
    "id": "ram_64",
    "cat": "ram",
    "name": "Оперативная память DDR5 64 ГБ",
    "desc": "Для тяжёлых задач и рабочих станций",
    "price": 17500,
    "icon": "ram"
  },
  {
    "id": "hdd_1",
    "cat": "storage",
    "name": "Жёсткий диск HDD 1 ТБ",
    "desc": "Большой объём для хранения файлов",
    "price": 3900,
    "icon": "hdd"
  },
  {
    "id": "hdd_4",
    "cat": "storage",
    "name": "Жёсткий диск HDD 4 ТБ",
    "desc": "Архив и резервные копии",
    "price": 9200,
    "icon": "hdd"
  },
  {
    "id": "ssd_500",
    "cat": "storage",
    "name": "SSD SATA 500 ГБ",
    "desc": "Быстрый системный накопитель",
    "price": 3200,
    "icon": "ssd"
  },
  {
    "id": "ssd_1",
    "cat": "storage",
    "name": "SSD NVMe 1 ТБ",
    "desc": "Высокая скорость чтения и записи",
    "price": 6900,
    "icon": "ssd"
  },
  {
    "id": "ssd_2",
    "cat": "storage",
    "name": "SSD NVMe 2 ТБ",
    "desc": "Быстрый накопитель большого объёма",
    "price": 13900,
    "icon": "ssd"
  },
  {
    "id": "psu_500",
    "cat": "power",
    "name": "Блок питания 500 Вт",
    "desc": "Для базовой конфигурации",
    "price": 2800,
    "icon": "psu"
  },
  {
    "id": "psu_750",
    "cat": "power",
    "name": "Блок питания 750 Вт 80+ Gold",
    "desc": "Для мощной игровой сборки",
    "price": 8900,
    "icon": "psu"
  },
  {
    "id": "psu_1000",
    "cat": "power",
    "name": "Блок питания 1000 Вт",
    "desc": "Запас мощности для топовых систем",
    "price": 15900,
    "icon": "psu"
  },
  {
    "id": "cool_air",
    "cat": "cooling",
    "name": "Башенный кулер CPU",
    "desc": "Воздушное охлаждение процессора",
    "price": 2400,
    "icon": "fan"
  },
  {
    "id": "cool_water",
    "cat": "cooling",
    "name": "Жидкостное охлаждение 240 мм",
    "desc": "СЖО с двумя вентиляторами",
    "price": 7800,
    "icon": "cooler"
  },
  {
    "id": "fan_case",
    "cat": "cooling",
    "name": "Корпусный вентилятор RGB",
    "desc": "Дополнительный обдув корпуса",
    "price": 750,
    "icon": "fan"
  },
  {
    "id": "case_basic",
    "cat": "case",
    "name": "Корпус Mini Tower",
    "desc": "Компактный корпус",
    "price": 2900,
    "icon": "case"
  },
  {
    "id": "case_mid",
    "cat": "case",
    "name": "Корпус Mid Tower с окном",
    "desc": "Игровой корпус с подсветкой",
    "price": 6500,
    "icon": "case"
  },
  {
    "id": "case_full",
    "cat": "case",
    "name": "Корпус Full Tower",
    "desc": "Большой корпус для мощной системы",
    "price": 12800,
    "icon": "case"
  },
  {
    "id": "monitor_24",
    "cat": "peripherals",
    "name": "Монитор 24 дюйма 75 Гц",
    "desc": "Базовый Full HD монитор",
    "price": 8500,
    "icon": "monitor"
  },
  {
    "id": "monitor_27",
    "cat": "peripherals",
    "name": "Монитор 27 дюймов 165 Гц",
    "desc": "Игровой монитор",
    "price": 21900,
    "icon": "monitor"
  },
  {
    "id": "keyboard",
    "cat": "peripherals",
    "name": "Механическая клавиатура",
    "desc": "Игровая клавиатура с подсветкой",
    "price": 3900,
    "icon": "keyboard"
  },
  {
    "id": "mouse",
    "cat": "peripherals",
    "name": "Игровая мышь",
    "desc": "Оптический сенсор и боковые кнопки",
    "price": 1900,
    "icon": "mouse"
  },
  {
    "id": "headset",
    "cat": "peripherals",
    "name": "Игровая гарнитура",
    "desc": "Наушники с микрофоном",
    "price": 3200,
    "icon": "headset"
  },
  {
    "id": "sound",
    "cat": "network",
    "name": "Звуковая карта 7.1",
    "desc": "Отдельная игровая аудиокарта",
    "price": 4600,
    "icon": "sound"
  },
  {
    "id": "wifi",
    "cat": "network",
    "name": "Wi-Fi 6 адаптер",
    "desc": "Беспроводное подключение",
    "price": 2100,
    "icon": "wifi"
  },
  {
    "id": "lan",
    "cat": "network",
    "name": "Сетевая карта 2.5 Гбит/с",
    "desc": "Высокоскоростной Ethernet",
    "price": 2800,
    "icon": "network"
  },
  {
    "id": "gpu_work",
    "cat": "gpu",
    "name": "NVIDIA RTX Workstation",
    "desc": "Профессиональная графика и вычисления",
    "price": 280000,
    "icon": "gpu"
  },
  {
    "id": "gpu_ai",
    "cat": "gpu",
    "name": "NVIDIA AI Accelerator",
    "desc": "Ускоритель AI-вычислений",
    "price": 720000,
    "icon": "gpu"
  },
  {
    "id": "gpu_cluster",
    "cat": "gpu",
    "name": "Compute Accelerator X",
    "desc": "Кластерный вычислительный ускоритель",
    "price": 2600000,
    "icon": "gpu"
  },
  {
    "id": "cpu_thread",
    "cat": "cpu",
    "name": "AMD Threadripper Pro",
    "desc": "Многоядерный профессиональный процессор",
    "price": 420000,
    "icon": "cpu"
  },
  {
    "id": "cpu_epyc",
    "cat": "cpu",
    "name": "AMD EPYC Server",
    "desc": "Серверный процессор для вычислительных узлов",
    "price": 680000,
    "icon": "cpu"
  },
  {
    "id": "cpu_quantum",
    "cat": "cpu",
    "name": "Quantum QX Processor",
    "desc": "Экспериментальный процессор эндгейм-уровня",
    "price": 2400000,
    "icon": "cpu"
  },
  {
    "id": "mb_server",
    "cat": "motherboard",
    "name": "Материнская плата Dual Socket SP5",
    "desc": "Серверная плата для процессоров EPYC и DDR5 ECC",
    "price": 185000,
    "icon": "motherboard"
  },
  {
    "id": "mb_ai",
    "cat": "motherboard",
    "name": "Рабочая станция TR5",
    "desc": "Плата для Threadripper Pro и ECC-памяти",
    "price": 220000,
    "icon": "motherboard"
  },
  {
    "id": "ram_128",
    "cat": "ram",
    "name": "DDR5 ECC 128 ГБ",
    "desc": "Серверная память",
    "price": 95000,
    "icon": "ram"
  },
  {
    "id": "ram_256",
    "cat": "ram",
    "name": "DDR5 ECC 256 ГБ",
    "desc": "Большой объём серверной памяти",
    "price": 185000,
    "icon": "ram"
  },
  {
    "id": "ram_1tb",
    "cat": "ram",
    "name": "DDR5 ECC 1 ТБ",
    "desc": "Память вычислительного кластера",
    "price": 850000,
    "icon": "ram"
  },
  {
    "id": "hdd_8",
    "cat": "storage",
    "name": "HDD 8 ТБ NAS",
    "desc": "Архивный накопитель",
    "price": 18000,
    "icon": "hdd"
  },
  {
    "id": "ssd_4",
    "cat": "storage",
    "name": "NVMe SSD 4 ТБ Gen5",
    "desc": "Сверхбыстрый накопитель",
    "price": 42000,
    "icon": "ssd"
  },
  {
    "id": "ssd_8",
    "cat": "storage",
    "name": "NVMe SSD 8 ТБ Gen5",
    "desc": "Профессиональное хранилище",
    "price": 99000,
    "icon": "ssd"
  },
  {
    "id": "nvme_16",
    "cat": "storage",
    "name": "NVMe SSD 16 ТБ Enterprise",
    "desc": "Серверный накопитель",
    "price": 260000,
    "icon": "ssd"
  },
  {
    "id": "psu_1600",
    "cat": "power",
    "name": "Блок питания 1600 Вт",
    "desc": "Питание профессиональных систем",
    "price": 62000,
    "icon": "psu"
  },
  {
    "id": "psu_3000",
    "cat": "power",
    "name": "Серверный БП 3000 Вт",
    "desc": "Питание вычислительных кластеров",
    "price": 185000,
    "icon": "psu"
  },
  {
    "id": "cool_custom",
    "cat": "cooling",
    "name": "Кастомная СЖО",
    "desc": "Жидкостное охлаждение высокой мощности",
    "price": 85000,
    "icon": "cooling"
  },
  {
    "id": "cool_server",
    "cat": "cooling",
    "name": "Серверное охлаждение",
    "desc": "Промышленное охлаждение стойки",
    "price": 125000,
    "icon": "cooling"
  },
  {
    "id": "case_server",
    "cat": "case",
    "name": "Серверная стойка 4U",
    "desc": "Корпус для серверной сборки",
    "price": 125000,
    "icon": "case"
  },
  {
    "id": "case_open",
    "cat": "case",
    "name": "Open Frame Extreme",
    "desc": "Открытый стенд для разгона",
    "price": 22000,
    "icon": "case"
  },
  {
    "id": "monitor_4k",
    "cat": "peripherals",
    "name": "Монитор 4K 144 Гц",
    "desc": "Профессиональный дисплей",
    "price": 59000,
    "icon": "monitor"
  },
  {
    "id": "router_pro",
    "cat": "network",
    "name": "Маршрутизатор 10 Гбит/с",
    "desc": "Игровая сетевая карта",
    "price": 18000,
    "icon": "network"
  },
  {
    "id": "capture",
    "cat": "network",
    "name": "Плата захвата и анализа трафика",
    "desc": "Игровой сетевой модуль",
    "price": 12500,
    "icon": "network"
  },
  {
    "id": "ups",
    "cat": "power",
    "name": "ИБП 3000 ВА",
    "desc": "Резервное питание",
    "price": 65000,
    "icon": "psu"
  },
  {
    "id": "mb_am5",
    "cat": "motherboard",
    "name": "Материнская плата X870 AM5",
    "desc": "Современная платформа Ryzen и DDR5",
    "price": 78000,
    "icon": "motherboard"
  },
  {
    "id": "mb_quantum",
    "cat": "motherboard",
    "name": "Quantum Compute Board",
    "desc": "Экспериментальная игровая платформа",
    "price": 950000,
    "icon": "motherboard"
  },
  {
    "id": "laptop_basic",
    "cat": "laptop",
    "name": "Ноутбук офисный 8 ГБ",
    "desc": "Базовая модель для учёбы и удалённой работы",
    "price": 35000,
    "icon": "laptop"
  },
  {
    "id": "laptop_game",
    "cat": "laptop",
    "name": "Ноутбук игровой RTX",
    "desc": "Мобильная рабочая станция для тяжёлых задач",
    "price": 185000,
    "icon": "laptop"
  },
  {
    "id": "laptop_work",
    "cat": "laptop",
    "name": "Ноутбук Workstation Pro",
    "desc": "Профессиональная мобильная система",
    "price": 265000,
    "icon": "laptop"
  },
  {
    "id": "printer_basic",
    "cat": "peripherals",
    "name": "Лазерный принтер",
    "desc": "Печать документов для офиса",
    "price": 8900,
    "icon": "printer"
  },
  {
    "id": "monitor_ultra",
    "cat": "peripherals",
    "name": "Ультраширокий монитор 34 дюйма",
    "desc": "Профессиональный рабочий дисплей",
    "price": 72000,
    "icon": "monitor"
  },
  {
    "id": "router_mesh",
    "cat": "network",
    "name": "Mesh Wi-Fi система",
    "desc": "Покрытие сети для офиса и дома",
    "price": 14500,
    "icon": "wifi"
  },
  {
    "id": "router_enterprise",
    "cat": "network",
    "name": "Корпоративный маршрутизатор",
    "desc": "Маршрутизация и сегментация сети",
    "price": 68000,
    "icon": "network"
  },
  {
    "id": "software_ide",
    "cat": "software",
    "name": "Лицензия IDE Pro",
    "desc": "Игровая лицензия среды разработки",
    "price": 6500,
    "icon": "code"
  },
  {
    "id": "software_design",
    "cat": "software",
    "name": "Пакет графического дизайна",
    "desc": "Инструменты для дизайна интерфейсов",
    "price": 9200,
    "icon": "image"
  },
  {
    "id": "software_security",
    "cat": "software",
    "name": "Пакет защиты Endpoint",
    "desc": "Лицензия игровой системы защиты",
    "price": 12500,
    "icon": "shield"
  },
  {
    "id": "office_desk",
    "cat": "office",
    "name": "Рабочий стол",
    "desc": "Мебель для домашнего офиса",
    "price": 7800,
    "icon": "briefcase"
  },
  {
    "id": "office_chair",
    "cat": "office",
    "name": "Эргономичное кресло",
    "desc": "Удобство при длительной работе",
    "price": 12500,
    "icon": "armchair"
  },
  {
    "id": "office_rack",
    "cat": "office",
    "name": "Серверный шкаф",
    "desc": "Организация серверного оборудования",
    "price": 45000,
    "icon": "server"
  },
  {
    "id": "tool_kit",
    "cat": "tools",
    "name": "Набор инструментов для ПК",
    "desc": "Отвёртки, антистатический браслет и расходники",
    "price": 2800,
    "icon": "wrench"
  },
  {
    "id": "tool_meter",
    "cat": "tools",
    "name": "Цифровой мультиметр",
    "desc": "Диагностика питания и оборудования",
    "price": 3900,
    "icon": "activity"
  },
  {
    "id": "tool_thermal",
    "cat": "tools",
    "name": "Термопаста и комплект обслуживания",
    "desc": "Регламентное обслуживание ПК",
    "price": 950,
    "icon": "thermometer"
  },
  {
    "id": "mb_entry",
    "cat": "motherboard",
    "name": "Материнская плата Intel H110",
    "desc": "Сокет LGA1151 · DDR4 · для начальных Intel Core",
    "price": 3200,
    "icon": "board"
  },
  {
    "id": "psu_5000",
    "cat": "power",
    "name": "Серверный блок питания 5000 Вт",
    "desc": "Резерв мощности для экстремальных вычислительных систем",
    "price": 320000,
    "icon": "psu"
  }
];
const shopCategoryIcons={inventory:'box',premium:'sparkles',food:'utensils',fun:'ticket',internet:'wifi',gpu:'gpu',cpu:'cpu',motherboard:'motherboard',ram:'memory',storage:'hard-drive',power:'power-supply',cooling:'fan',case:'computer-case',peripherals:'monitor',network:'network',laptop:'laptop',software:'code',office:'briefcase',tools:'wrench',clothing:'user-round',home:'house',transport:'car-front'};
const shopCategories=[['inventory','Мой инвентарь'],['premium','Донат и награды'],['food','Еда и вода'],['clothing','Одежда'],['fun','Развлечения'],['internet','Интернет-провайдеры'],['gpu','Видеокарты'],['cpu','Процессоры'],['motherboard','Материнские платы'],['ram','Оперативная память'],['storage','HDD и SSD'],['power','Блоки питания'],['cooling','Охлаждение'],['case','Корпуса'],['peripherals','Мониторы и периферия'],['network','Сеть и звук'],['laptop','Ноутбуки'],['software','Программы и лицензии'],['office','Офис и мебель'],['tools','Инструменты'],['home','Недвижимость'],['transport','Транспорт']];
const uniqueCatalog=[...new Map(pcCatalog.map(item=>[item.id,item])).values()];
return { pcCatalog:uniqueCatalog, shopCategories, shopCategoryIcons };
})();
