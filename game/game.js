(()=> {
'use strict';
const SAVE_KEY='xaker_simulator_mvp01';
const $=id=>document.getElementById(id);
const defaults={name:'Новичок',day:1,hour:8,money:1500,hp:100,energy:85,hunger:85,thirst:85,mood:75,level:1,xp:0,location:'Съёмная комната',food:2,water:2,pc:0,pcBuilt:false,pcInstalled:{},pcParts:{},pcInventory:[],home:0,car:0,skill:0,rep:0,stocks:0,portfolio:{tech:0,energy:0,cyber:0,auto:0,med:0},bots:0,shopCategory:'food',pcDesktopOpen:false,pcApp:'desktop',pcFiles:['readme.txt','career.log','network_notes.txt'],terminalHistory:['XAKER OS [Version 0.1]','Введите help для списка игровых команд.'],logs:['Система запущена. Добро пожаловать в город.','Твой путь начинается с небольшой комнаты. Компьютера пока нет.'],settings:{sound:true,confirm:true,fast:false,vibrate:false}};
let state=load();let currentTab='work';
function clone(x){return JSON.parse(JSON.stringify(x))}
function load(){try{const x=JSON.parse(localStorage.getItem(SAVE_KEY));if(!x)return clone(defaults);const s={...clone(defaults),...x,settings:{...defaults.settings,...x.settings}};if(!Object.prototype.hasOwnProperty.call(x,'pcBuilt')){s.pcBuilt=false;s.pc=0;s.pcDesktopOpen=false;s.pcApp='desktop'}s.pcInstalled=s.pcInstalled||{};s.pcInventory=s.pcInventory||[];return s}catch(e){return clone(defaults)}}
function save(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(state));toast('Игра сохранена на устройстве')}catch(e){toast('Не удалось сохранить игру')}}
function sound(type){if(!state.settings.sound)return;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=sound.ctx||(sound.ctx=new C());const o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.type='sine';o.frequency.value=type==='buy'?880:type==='start'?660:520;g.gain.setValueAtTime(.04,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.1);o.start();o.stop(c.currentTime+.11)}catch(e){}}
function toast(s){const t=$('toast');t.textContent=s;t.classList.remove('hidden');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.add('hidden'),2100)}
function log(s){state.logs.unshift('День '+state.day+' · '+String(state.hour).padStart(2,'0')+':00 — '+s);state.logs=state.logs.slice(0,12)}
function clamp(v){return Math.max(0,Math.min(100,v))}
function time(hours=1){for(let i=0;i<hours;i++){if(state.bots)state.money+=state.bots*35;state.hour++;if(state.hour>=24){state.hour=0;state.day++}state.hunger=clamp(state.hunger-2);state.thirst=clamp(state.thirst-3);state.energy=clamp(state.energy-2);state.mood=clamp(state.mood-1);if(state.hunger===0||state.thirst===0){state.hp=clamp(state.hp-4)}if(state.energy===0)state.hp=clamp(state.hp-2)}if(state.hp<=0){state.hp=25;state.money=Math.max(0,state.money-150);state.location='Городская клиника';state.energy=40;log('Ты потерял сознание. Очнулся в клинике; лечение стоило ₽150.')} }
function pay(n){if(state.money<n){toast('Недостаточно денег');return false}if(state.settings.confirm&&!confirm('Потратить ₽'+n.toLocaleString('ru-RU')+'?'))return false;state.money-=n;return true}
function reward(m,x=0){state.money+=m;gainXP(x)}
function gainXP(n){state.xp+=n;while(state.xp>=state.level*100){state.xp-=state.level*100;state.level++;state.skill++;state.money+=250;log('Новый уровень: '+state.level+'. Бонус ₽250 и очко навыка!')}}
function start(){if(!confirm('Начать новую игру? Текущий прогресс будет заменён.'))return;state=clone(defaults);state.logs=['Новая игра началась. Тебе предстоит построить свою цифровую карьеру.'];saveSilent();$('continueBtn').classList.remove('hidden');sound('start');showGame('work')}
function saveSilent(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(state))}catch(e){}}
function show(id){['mainMenu','gameScreen','settingsScreen','authorScreen'].forEach(x=>$(x).classList.toggle('hidden',x!==id))}
function showGame(tab){show('gameScreen');render(tab)}
function renderStats(){const stats=[['♥','Здоровье',state.hp],['☾','Энергия',state.energy],['◆','Сытость',state.hunger],['水','Вода',state.thirst],['☺','Настроение',state.mood],['⌘','Навык',Math.min(100,state.skill*10+state.level*3)]];$('statsGrid').innerHTML=stats.map(([ic,n,v])=>'<div class="stat"><div class="stat-top"><span>'+ic+' '+n+'</span><b>'+Math.round(v)+'/100</b></div><div class="bar '+(v<25?'low':'')+'"><span style="width:'+v+'%"></span></div></div>').join('')}
function render(tab=currentTab){currentTab=tab;$('playerName').textContent=state.name;$('dateText').textContent='День '+state.day+' · '+String(state.hour).padStart(2,'0')+':00';$('levelText').textContent=state.level;$('xpText').textContent=state.xp+' / '+(state.level*100)+' XP';$('moneyText').textContent='₽ '+state.money.toLocaleString('ru-RU');$('locationText').textContent=state.location;renderStats();document.querySelectorAll('#bottomNav button').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));const titles={work:'РАБОТА',dark:'ТЁМНЫЕ ЗАДАНИЯ',home:'ДОМ И БЫТ',car:'АВТОМОБИЛЬ',market:'ИГРОВАЯ БИРЖА',learn:'ОБУЧЕНИЕ',shop:'МАГАЗИН',pc:'МОЙ КОМПЬЮТЕР'};$('sectionTitle').textContent=titles[tab]||'СИСТЕМНЫЙ ЖУРНАЛ';const views={work:workView,dark:darkView,home:homeView,car:carView,market:marketView,learn:learnView,shop:shopView,pc:pcView};$('gameContent').innerHTML=views[tab]();$('gameContent').querySelectorAll('[data-action]').forEach(b=>b.addEventListener('click',()=>{sound('tap');act(b.dataset.action,b.dataset.arg)}));$('gameContent').querySelectorAll('[data-buy]').forEach(b=>b.addEventListener('click',()=>{sound('buy');buy(b.dataset.buy)}));if(tab==='shop')$('gameContent').querySelectorAll('[data-shop-cat]').forEach(b=>b.addEventListener('click',()=>{state.shopCategory=b.dataset.shopCat;render('shop')}));$('gameContent').querySelectorAll('[data-pc-app]').forEach(b=>b.addEventListener('click',()=>{state.pcApp=b.dataset.pcApp;render('pc')}));
const terminalForm=$('gameContent').querySelector('#terminalForm');if(terminalForm)terminalForm.addEventListener('submit',e=>{e.preventDefault();runTerminal($('terminalInput').value)});
const browserForm=$('gameContent').querySelector('#browserForm');if(browserForm)browserForm.addEventListener('submit',e=>{e.preventDefault();state.pcBrowserQuery=$('browserInput').value.trim();render('pc')});
if(tab==='work'){} }
function card(title,desc,meta,action,label,disabled=false){return '<div class="action-card"><h3>'+title+'</h3><p>'+desc+'</p><div class="action-meta">'+meta+'</div><button class="action-btn" data-action="'+action+'" data-arg="'+(label||'')+'" '+(disabled?'disabled':'')+'>'+(label||'ВЫПОЛНИТЬ')+'</button></div>'}
function workView(){return '<div class="log-entry">Работа открывается по мере роста уровня. Чем выше уровень — тем прибыльнее заказы.</div>'+card('Доставка заказов','Виртуальные заказы по районам города.','Уровень 1 · + ₽350 · +18 XP · 2 часа','job_delivery','ВЫЙТИ НА СМЕНУ',state.level<1)+card('Техподдержка','Настройка устройств игровым клиентам.','Уровень 2 · + ₽500 · +25 XP · 3 часа','job_support','НАЧАТЬ',state.level<2)+card('Фриланс: настройка ПК','Безопасная настройка компьютера.','Уровень 3 · + ₽700 · +35 XP · 3 часа','job_freelance','ВЗЯТЬ ЗАКАЗ',state.level<3)+card('Системный администратор','Обслуживание игровой инфраструктуры.','Уровень 5 · + ₽1 600 · +65 XP · 4 часа','job_admin','ПРИНЯТЬ ЗАКАЗ',state.level<5)+card('Архитектор безопасности','Аудит и защита учебных систем.','Уровень 8 · + ₽3 500 · +120 XP · 5 часов','job_architect','ПРИНЯТЬ ЗАКАЗ',state.level<8)}
function darkView(){return '<div class="log-entry">Раздел сюжетных киберзаданий. Все операции происходят только внутри вымышленного игрового мира.</div>'+card('Поиск уязвимости в учебном стенде','Реши логическую задачу на виртуальном тренировочном сервере.','Нужен навык 0 · + ₽450 · +35 XP · 2 часа','dark_lab','ЗАПУСТИТЬ СИМУЛЯЦИЮ')+card('Цифровой след','Найди несоответствия в наборе игровых логов.','Нужен уровень 2 · + ₽900 · +55 XP · 3 часа','dark_trace','ПРИНЯТЬ ЗАДАНИЕ',state.level<2)+card('Защита корпоративной сети','Настрой защиту вымышленной сети и отрази тестовую атаку.','Нужен уровень 4 · + ₽1800 · +90 XP · 4 часа','dark_defense','НАЧАТЬ',state.level<4)}
function homeView(){return '<div class="log-entry">Жильё: '+(state.home===0?'съёмная комната':state.home===1?'уютная квартира':'собственная квартира')+'.</div>'+card('Отдохнуть и поспать','Восстанавливает энергию, здоровье и настроение.','8 часов · бесплатно','sleep','ЛЕЧЬ СПАТЬ')+card('Приготовить еду','Используй продукты из инвентаря.','−1 еда · +35 сытости · 1 час','eat','ПОЕСТЬ',state.food<1)+card('Выпить воду','Используй запас воды.','−1 вода · +40 жажды','drink','ВЫПИТЬ',state.water<1)+card('Снять квартиру получше','Переезд в комфортную квартиру.','Стоимость ₽5 000','home_upgrade','КУПИТЬ',state.home>=1)+card('Купить собственную квартиру','Собственное жильё повышает комфорт.','Стоимость ₽25 000','home_own','КУПИТЬ',state.home>=2)}
function carView(){return '<div class="log-entry">Транспорт: '+(state.car?'подержанный автомобиль':'нет автомобиля')+'.</div>'+card('Поездка по городу','Небольшая прогулка улучшит настроение.','− ₽100 · 1 час','car_trip','ПОЕХАТЬ',!state.car)+card('Купить подержанный автомобиль','Откроет поездки и новые игровые события.','Стоимость ₽12 000','car_buy','КУПИТЬ',!!state.car)+card('Обслужить автомобиль','Плановое обслуживание виртуального авто.','− ₽500 · + состояние','car_service','ОБСЛУЖИТЬ',!state.car)}
const assets=[['tech','TECH-COIN','Технологии',420],['energy','ENERGY-X','Энергетика',280],['cyber','CYBER-SEC','Кибербезопасность',650],['auto','AUTO-MOTORS','Автопром',510],['med','MED-LIFE','Медицина',360]];
function assetPrice(id,base){return Math.max(50,base+((state.day*73+state.hour*19+id.length*31)%301)-120)}
function marketView(){state.portfolio=state.portfolio||{};return '<div class="log-entry">Пять вымышленных компаний. Цены меняются с игровым временем. Это игровая биржа, не реальные инвестиции.</div>'+assets.map(([id,n,d,base])=>{const p=assetPrice(id,base),q=state.portfolio[id]||0;return '<div class="action-card"><h3>'+n+'</h3><p>'+d+'</p><div class="action-meta">Цена ₽'+p+' · У тебя: '+q+' акц.</div><button class="action-btn" data-action="share_buy_'+id+'">КУПИТЬ АКЦИЮ</button><button class="action-btn" style="margin-top:6px" data-action="share_sell_'+id+'" '+(q<1?'disabled':'')+'>ПРОДАТЬ АКЦИЮ</button></div>'}).join('')+card('Обновить котировки','Пропусти час игрового времени.','1 час','stock_wait','ОБНОВИТЬ')}
function stockPrice(){return 400+((state.day*73+state.hour*19)%401)}
function partSlot(part){const id=part.id||'';if(id.startsWith('case_'))return'case';if(id.startsWith('mb_'))return'motherboard';if(id.startsWith('cpu_'))return'cpu';if(id.startsWith('ram_'))return'ram';if(id.startsWith('hdd_')||id.startsWith('ssd_'))return'storage';if(id.startsWith('psu_'))return'power';return''}
function assemblyView(){
const slots=[['case','Корпус'],['motherboard','Материнская плата'],['cpu','Процессор'],['ram','Оперативная память'],['storage','Накопитель HDD / SSD'],['power','Блок питания']];
const installed=state.pcInstalled||{},inventory=state.pcInventory||[];
const rows=slots.map(([key,label])=>{const current=installed[key];const available=inventory.filter(p=>partSlot(p)===key).length;return '<div class="action-card"><h3>'+label+'</h3><p>'+(current?'Установлено: '+escapeHtml(current.name):'Пока не установлено')+'</p><div class="action-meta">Деталей в инвентаре: '+available+'</div><button class="action-btn" data-action="pc_install_'+key+'" '+(!available||current?'disabled':'')+'>'+(current?'УСТАНОВЛЕНО':'УСТАНОВИТЬ ДЕТАЛЬ')+'</button></div>'}).join('');
const complete=slots.every(([key])=>!!installed[key]);
return '<div class="log-entry">У ТЕБЯ ПОКА НЕТ КОМПЬЮТЕРА. Начни с покупки шести обязательных деталей. Купленные комплектующие сначала попадают в инвентарь — они не устанавливаются автоматически.</div><div class="pc-build-progress"><b>СБОРКА ПК</b><span>'+slots.filter(([key])=>installed[key]).length+' / '+slots.length+' компонентов установлено</span></div>'+rows+(complete?'<button class="action-btn" data-action="pc_assemble">СОБРАТЬ И ЗАПУСТИТЬ ПК</button>':'<div class="log-entry">Нужны: корпус, материнская плата, процессор, ОЗУ, HDD или SSD и блок питания.</div>');
}
function pcView(){if(!state.pcBuilt)return assemblyView();if(!state.pcDesktopOpen)return '<div class="log-entry">XAKER OS // Виртуальный компьютер уровня '+state.pc+'. Здесь можно работать с файлами, учебным браузером, терминалом и игровыми ботами.</div>'+card('Включить компьютер','Запуск виртуальной операционной системы.','Бесплатно · ПК уровня '+state.pc,'pc_open','ВКЛЮЧИТЬ ПК')+card('Улучшить компьютер','Повышает производительность и открывает более сложные игровые заказы.','Цена ₽'+(1500*state.pc),'pc_upgrade','УЛУЧШИТЬ ПК');
const apps=[['files','▤','Файлы'],['browser','◎','Браузер'],['terminal','>_','Терминал'],['tasks','▦','Диспетчер'],['bots','◉','Боты']];
let body='';
if(state.pcApp==='desktop')body='<div class="pc-welcome">XAKER OS <small>Рабочий стол · День '+state.day+'</small><p>Система готова. Выбери приложение.</p></div>';
if(state.pcApp==='files')body='<div class="pc-window"><h3>Файловый менеджер</h3><p class="muted">ЛОКАЛЬНЫЕ ИГРОВЫЕ ФАЙЛЫ</p><div class="pc-file-list">'+(state.pcFiles||[]).map(n=>'<div>▤ '+escapeHtml(n)+'</div>').join('')+'</div><button class="action-btn" data-action="pc_new_file">СОЗДАТЬ ФАЙЛ-ЗАМЕТКУ</button></div>';
if(state.pcApp==='browser')body='<div class="pc-window"><h3>Учебный браузер</h3><p>Внутриигровая сеть X-Net. Только вымышленные сайты.</p><form id="browserForm"><input class="inline-input" id="browserInput" placeholder="Поиск по X-Net" value="'+escapeHtml(state.pcBrowserQuery||'')+'"><button class="action-btn">ОТКРЫТЬ</button></form><div class="pc-result">'+(state.pcBrowserQuery?browserResult(state.pcBrowserQuery):'Попробуй: help.xnet, jobs.xnet, academy.xnet')+'</div></div>';
if(state.pcApp==='terminal')body='<div class="pc-window"><h3>Терминал X-Term</h3><div class="terminal-output">'+(state.terminalHistory||[]).slice(-12).map(x=>'<div>'+escapeHtml(x)+'</div>').join('')+'</div><form id="terminalForm"><input class="inline-input" id="terminalInput" autocomplete="off" placeholder="Введите help..."><button class="action-btn">ВЫПОЛНИТЬ</button></form><p class="muted">Команды: help, whoami, ls, date, status, ping training.local, clear</p></div>';
if(state.pcApp==='tasks')body='<div class="pc-window"><h3>Диспетчер задач</h3><p>Процессор: '+(state.pc*22)+'% · Память: '+(state.pc*18)+'% · Уровень ПК: '+state.pc+'</p><p>Активные боты: '+(state.bots||0)+'</p><p>Пассивный доход: ₽'+((state.bots||0)*35)+' за игровой час</p></div>';
if(state.pcApp==='bots')body='<div class="pc-window"><h3>Автоматизация</h3><p>Активных ботов: <b>'+(state.bots||0)+'</b></p><p>Доход: ₽'+((state.bots||0)*35)+' за игровой час, пока идёт игровое время.</p><button class="action-btn" data-action="bot_buy">НАНЯТЬ БОТА · ₽3 000</button><button class="action-btn" data-action="bot_info">ОТЧЁТ ПО БОТАМ</button></div>';
return '<div class="pc-status"><span>XAKER OS v0.1</span><span>PC LVL '+state.pc+' · ₽'+state.money.toLocaleString('ru-RU')+'</span></div><div class="pc-apps">'+apps.map(([id,ic,n])=>'<button class="pc-app '+(state.pcApp===id?'selected':'')+'" data-pc-app="'+id+'"><b>'+ic+'</b>'+n+'</button>').join('')+'</div><div class="pc-body">'+body+'</div><button class="action-btn pc-back" data-pc-app="desktop">← РАБОЧИЙ СТОЛ</button>'+card('Выключить компьютер','Закрыть виртуальную систему.','Состояние и файлы сохранятся.','pc_close','ЗАВЕРШИТЬ РАБОТУ')}
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function browserResult(q){const v=String(q).toLowerCase();if(v.includes('jobs'))return 'X-Net / Работа: доставка, техподдержка, фриланс. Вакансии зависят от уровня.';if(v.includes('academy'))return 'X-Net / Академия: основы ПК, компьютерные сети и цифровая безопасность.';if(v.includes('help'))return 'X-Net / Справка: приложения рабочего стола и команды терминала help.';return 'Найдено 3 учебных результата: основы ПК, цифровая гигиена, учебная лаборатория.'}
function learnView(){return '<div class="log-entry">Учись, чтобы открывать более сложные игровые заказы. Навык: '+state.skill+'.</div>'+card('Основы компьютеров','Изучи устройство ПК и операционные системы.','− ₽100 · +30 XP · +1 навык · 2 часа','learn_pc','ИЗУЧАТЬ')+card('Сети и протоколы','Пройди безопасный интерактивный урок о сетях.','− ₽200 · +45 XP · +1 навык · 3 часа','learn_net','ИЗУЧАТЬ')+card('Кибербезопасность','Изучи защиту, пароли и анализ событий в учебной лаборатории.','− ₽350 · +60 XP · +2 навыка · 3 часа','learn_security','ИЗУЧАТЬ')}

const pcCatalog=[
{id:'gpu_basic',cat:'gpu',name:'Видеокарта GeForce GTX 1050',desc:'Начальный графический адаптер · 2 ГБ',price:6500,icon:'gpu'},
{id:'gpu_mid',cat:'gpu',name:'Видеокарта Radeon RX 6600',desc:'Игровая видеокарта · 8 ГБ',price:18500,icon:'gpu'},
{id:'gpu_pro',cat:'gpu',name:'Видеокарта GeForce RTX 4070',desc:'Мощная видеокарта · 12 ГБ',price:62000,icon:'gpu'},
{id:'gpu_ultimate',cat:'gpu',name:'Видеокарта RTX 5090',desc:'Флагманская видеокарта · 32 ГБ',price:220000,icon:'gpu'},
{id:'cpu_basic',cat:'cpu',name:'Процессор Intel Core i3',desc:'4 ядра · базовая производительность',price:5200,icon:'cpu'},
{id:'cpu_mid',cat:'cpu',name:'Процессор AMD Ryzen 5',desc:'6 ядер · универсальный процессор',price:14500,icon:'cpu'},
{id:'cpu_pro',cat:'cpu',name:'Процессор Intel Core i7',desc:'20 потоков · высокая производительность',price:38500,icon:'cpu'},
{id:'cpu_ultimate',cat:'cpu',name:'Процессор AMD Ryzen 9',desc:'16 ядер · флагманская серия',price:69000,icon:'cpu'},
{id:'mb_basic',cat:'motherboard',name:'Материнская плата A520',desc:'Базовая плата AM4',price:4200,icon:'board'},
{id:'mb_mid',cat:'motherboard',name:'Материнская плата B550',desc:'AM4 · PCIe · M.2',price:9500,icon:'board'},
{id:'mb_pro',cat:'motherboard',name:'Материнская плата Z790',desc:'Intel · расширенные возможности',price:23500,icon:'board'},
{id:'ram_8',cat:'ram',name:'Оперативная память DDR4 8 ГБ',desc:'Один модуль памяти',price:1800,icon:'ram'},
{id:'ram_16',cat:'ram',name:'Оперативная память DDR4 16 ГБ',desc:'Комплект для повседневных задач',price:3600,icon:'ram'},
{id:'ram_32',cat:'ram',name:'Оперативная память DDR5 32 ГБ',desc:'Высокая скорость · комплект',price:8900,icon:'ram'},
{id:'ram_64',cat:'ram',name:'Оперативная память DDR5 64 ГБ',desc:'Для тяжёлых задач и рабочих станций',price:17500,icon:'ram'},
{id:'hdd_1',cat:'storage',name:'Жёсткий диск HDD 1 ТБ',desc:'Большой объём для хранения файлов',price:3900,icon:'hdd'},
{id:'hdd_4',cat:'storage',name:'Жёсткий диск HDD 4 ТБ',desc:'Архив и резервные копии',price:9200,icon:'hdd'},
{id:'ssd_500',cat:'storage',name:'SSD SATA 500 ГБ',desc:'Быстрый системный накопитель',price:3200,icon:'ssd'},
{id:'ssd_1',cat:'storage',name:'SSD NVMe 1 ТБ',desc:'Высокая скорость чтения и записи',price:6900,icon:'ssd'},
{id:'ssd_2',cat:'storage',name:'SSD NVMe 2 ТБ',desc:'Быстрый накопитель большого объёма',price:13900,icon:'ssd'},
{id:'psu_500',cat:'power',name:'Блок питания 500 Вт',desc:'Для базовой конфигурации',price:2800,icon:'psu'},
{id:'psu_750',cat:'power',name:'Блок питания 750 Вт 80+ Gold',desc:'Для мощной игровой сборки',price:8900,icon:'psu'},
{id:'psu_1000',cat:'power',name:'Блок питания 1000 Вт',desc:'Запас мощности для топовых систем',price:15900,icon:'psu'},
{id:'cool_air',cat:'cooling',name:'Башенный кулер CPU',desc:'Воздушное охлаждение процессора',price:2400,icon:'fan'},
{id:'cool_water',cat:'cooling',name:'Жидкостное охлаждение 240 мм',desc:'СЖО с двумя вентиляторами',price:7800,icon:'cooler'},
{id:'fan_case',cat:'cooling',name:'Корпусный вентилятор RGB',desc:'Дополнительный обдув корпуса',price:750,icon:'fan'},
{id:'case_basic',cat:'case',name:'Корпус Mini Tower',desc:'Компактный корпус',price:2900,icon:'case'},
{id:'case_mid',cat:'case',name:'Корпус Mid Tower с окном',desc:'Игровой корпус с подсветкой',price:6500,icon:'case'},
{id:'case_full',cat:'case',name:'Корпус Full Tower',desc:'Большой корпус для мощной системы',price:12800,icon:'case'},
{id:'monitor_24',cat:'peripherals',name:'Монитор 24 дюйма 75 Гц',desc:'Базовый Full HD монитор',price:8500,icon:'monitor'},
{id:'monitor_27',cat:'peripherals',name:'Монитор 27 дюймов 165 Гц',desc:'Игровой монитор',price:21900,icon:'monitor'},
{id:'keyboard',cat:'peripherals',name:'Механическая клавиатура',desc:'Игровая клавиатура с подсветкой',price:3900,icon:'keyboard'},
{id:'mouse',cat:'peripherals',name:'Игровая мышь',desc:'Оптический сенсор и боковые кнопки',price:1900,icon:'mouse'},
{id:'headset',cat:'peripherals',name:'Игровая гарнитура',desc:'Наушники с микрофоном',price:3200,icon:'headset'},
{id:'sound',cat:'network',name:'Звуковая карта 7.1',desc:'Отдельная игровая аудиокарта',price:4600,icon:'sound'},
{id:'wifi',cat:'network',name:'Wi-Fi 6 адаптер',desc:'Беспроводное подключение',price:2100,icon:'wifi'},
{id:'lan',cat:'network',name:'Сетевая карта 2.5 Гбит/с',desc:'Высокоскоростной Ethernet',price:2800,icon:'network'}
];
const shopCategories=[['food','Еда и вода'],['gpu','Видеокарты'],['cpu','Процессоры'],['motherboard','Материнские платы'],['ram','Оперативная память'],['storage','HDD и SSD'],['power','Блоки питания'],['cooling','Охлаждение'],['case','Корпуса'],['peripherals','Мониторы и периферия'],['network','Сеть и звук'],['home','Недвижимость'],['transport','Транспорт']];
function partIcon(type){
const shapes={
gpu:'<rect x="13" y="18" width="48" height="27" rx="4"/><circle cx="28" cy="31" r="8"/><circle cx="48" cy="31" r="8"/><path d="M61 25h8v13h-8M20 45v7m34-7v7M8 25h5m-5 9h5"/>',
cpu:'<rect x="20" y="17" width="34" height="34" rx="4"/><rect x="27" y="24" width="20" height="20" rx="2"/><path d="M27 8v9m10-9v9m10-9v9M27 51v9m10-9v9m10-9v9M11 24h9m-9 10h9m-9 10h9m34-20h9m-9 10h9m-9 10h9"/>',
board:'<rect x="13" y="10" width="54" height="48" rx="4"/><rect x="22" y="18" width="20" height="20" rx="2"/><rect x="47" y="18" width="12" height="8"/><path d="M47 33h12m-12 6h12M22 44h37M28 38v6"/>',
ram:'<rect x="12" y="25" width="56" height="18" rx="3"/><path d="M20 25v-6h8v6m4 0v-6h8v6m4 0v-6h8v6m4 0v-6h8v6M20 43v8m8-8v8m8-8v8m8-8v8m8-8v8m8-8v8"/>',
hdd:'<rect x="12" y="13" width="56" height="42" rx="5"/><circle cx="40" cy="34" r="14"/><circle cx="40" cy="34" r="4"/><path d="M40 20l12 14-9 3"/>',
ssd:'<rect x="12" y="19" width="56" height="30" rx="5"/><path d="M20 27h14m-14 8h8m26-8h6m-6 8h6M22 49v5m36-5v5"/>',
psu:'<rect x="12" y="13" width="56" height="42" rx="5"/><circle cx="37" cy="34" r="13"/><path d="M37 21v26m-13-13h26m-22-9 18 18m0-18L28 43"/>',
fan:'<circle cx="40" cy="34" r="21"/><circle cx="40" cy="34" r="4"/><path d="M40 30c-4-17 8-17 10-10 2 6-4 10-10 14m4 0c17-4 17 8 10 10-6 2-10-4-14-10m-4 4c4 17-8 17-10 10-2-6 4-10 10-14m-4-4c-17 4-17-8-10-10 6-2 10 4 14 10"/>',
cooler:'<rect x="15" y="12" width="50" height="44" rx="5"/><circle cx="29" cy="34" r="10"/><circle cx="51" cy="34" r="10"/><path d="M29 24v20m-10-10h20m12-10v20m-10-10h20"/>',
case:'<rect x="23" y="8" width="34" height="54" rx="4"/><rect x="29" y="15" width="22" height="30" rx="2"/><circle cx="40" cy="52" r="3"/>',
monitor:'<rect x="10" y="10" width="60" height="38" rx="4"/><path d="M40 48v10m-13 4h26"/>',
keyboard:'<rect x="8" y="20" width="64" height="30" rx="4"/><path d="M17 28h5m5 0h5m5 0h5m5 0h5m5 0h5M17 36h5m5 0h5m5 0h5m5 0h5m5 0h5M25 43h30"/>',
mouse:'<path d="M40 9c-12 0-19 9-19 21v12c0 12 7 19 19 19s19-7 19-19V30C59 18 52 9 40 9z"/><path d="M40 10v19m-19 0h38"/>',
headset:'<path d="M13 38v-7a27 27 0 0 1 54 0v7M13 36h12v20H18a5 5 0 0 1-5-5zm54 0H55v20h7a5 5 0 0 0 5-5z"/>',
sound:'<path d="M14 28h12l16-13v38L26 40H14z"/><path d="M50 25q14 9 0 18m5-25q23 16 0 32"/>',
wifi:'<path d="M10 26q30-26 60 0M19 36q21-18 42 0M29 46q11-10 22 0"/><circle cx="40" cy="57" r="3"/>',
network:'<rect x="29" y="8" width="22" height="15" rx="2"/><rect x="8" y="49" width="22" height="15" rx="2"/><rect x="50" y="49" width="22" height="15" rx="2"/><path d="M40 23v12M19 49V35h42v14"/>'
};
return '<svg class="part-icon" viewBox="0 0 80 72" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+(shapes[type]||shapes.cpu)+'</g></svg>';
}
function shopView(){
const cat=state.shopCategory==='pc'?'gpu':(state.shopCategory||'food');
const cats=shopCategories.map(([id,n])=>'<button class="shop-cat '+(cat===id?'active':'')+'" data-shop-cat="'+id+'">'+(cat===id?'▸ ':'')+n+'</button>').join('');
let products='';
if(cat==='food')products=[['food','Продукты питания','Восстанавливают сытость',120,'food'],['water','Бутылка воды','Восстанавливает жажду',50,'water']].map(([id,n,d,p])=>'<div class="action-card"><div class="shop-product"><span class="shop-product-icon">'+partIcon(id==='water'?'water':'food')+'</span><div><h3>'+n+'</h3><p>'+d+'</p><div class="action-meta">₽'+p.toLocaleString('ru-RU')+'</div></div></div><button class="action-btn" data-buy="'+id+'">КУПИТЬ</button></div>').join('');
else if(cat==='home')products=[['home_item','Комфортное жильё','Переезд в квартиру',5000],['own_item','Собственная квартира','Покупка жилья',25000]].map(([id,n,d,p])=>'<div class="action-card"><h3>'+n+'</h3><p>'+d+'</p><div class="action-meta">₽'+p.toLocaleString('ru-RU')+'</div><button class="action-btn" data-buy="'+id+'">КУПИТЬ</button></div>').join('');
else if(cat==='transport')products=[['car_item','Подержанный автомобиль','Личный транспорт',12000]].map(([id,n,d,p])=>'<div class="action-card"><h3>'+n+'</h3><p>'+d+'</p><div class="action-meta">₽'+p.toLocaleString('ru-RU')+'</div><button class="action-btn" data-buy="'+id+'">КУПИТЬ</button></div>').join('');
else products=pcCatalog.filter(x=>x.cat===cat).map(x=>{const owned=(state.pcParts&&state.pcParts[x.id])||0;return '<div class="action-card pc-part-card"><div class="shop-product"><span class="shop-product-icon">'+partIcon(x.icon)+'</span><div class="shop-product-info"><h3>'+x.name+'</h3><p>'+x.desc+'</p><div class="action-meta">₽'+x.price.toLocaleString('ru-RU')+' · В инвентаре: '+owned+'</div></div></div><button class="action-btn" data-buy="'+x.id+'">КУПИТЬ КОМПЛЕКТУЮЩУЮ</button></div>'}).join('');
return '<div class="shop-head"><div class="log-entry">МАГАЗИН X-TECH // Комплектующие, периферия и товары для персонажа. Купленные детали сохраняются в инвентаре.</div><div class="shop-cats">'+cats+'</div></div><div class="shop-products">'+(products||'<div class="log-entry">В этой категории пока нет товаров.</div>')+'</div>';
}
function buy(id){
const basic={food:120,water:50,pc:1500,home_item:5000,own_item:25000,car_item:12000};
const part=pcCatalog.find(x=>x.id===id);
const price=part?part.price:basic[id];
if(price===undefined)return;
if(!pay(price))return;
if(part){state.pcParts=state.pcParts||{};state.pcParts[id]=(state.pcParts[id]||0)+1;state.pcInventory=state.pcInventory||[];state.pcInventory.push({id:part.id,name:part.name,day:state.day});if(['gpu_basic','gpu_mid','gpu_pro','gpu_ultimate','cpu_basic','cpu_mid','cpu_pro','cpu_ultimate','ram_8','ram_16','ram_32','ram_64','ssd_500','ssd_1','ssd_2'].includes(id)){state.pc++;}log('Куплена комплектующая: '+part.name+'.');}
else {if(id==='food')state.food++;if(id==='water')state.water++;if(id==='pc'){state.pc++;state.skill++;}if(id==='home_item'){state.home=1;state.location='Комфортная квартира'}if(id==='own_item'){state.home=2;state.location='Собственная квартира'}if(id==='car_item')state.car=1;log('Покупка: '+id+'.');}
time(0);afterAction();
}
function act(a){let cost=0,hrs=0,xp=0,msg='';switch(a){
case'job_delivery':cost=0;hrs=2;xp=18;reward(350,xp);msg='Доставка завершена. Получено ₽350.';break;
case'job_support':hrs=3;xp=25;reward(500,xp);msg='Клиент доволен. Получено ₽500.';break;
case'job_freelance':hrs=3;xp=35;reward(700+state.pc*50,xp);msg='Заказ выполнен. Получена оплата.';break;case'job_admin':hrs=4;reward(1600+state.pc*100,65);msg='Смена системного администратора завершена.';break;case'job_architect':hrs=5;reward(3500+state.pc*150,120);msg='Аудит безопасности завершён.';break;
case'dark_lab':hrs=2;reward(450+state.skill*20,35);state.rep++;msg='Учебный стенд успешно пройден. Репутация выросла.';break;
case'dark_trace':hrs=3;reward(900+state.skill*30,55);state.rep+=2;msg='Логи проанализированы. Найдены игровые аномалии.';break;
case'dark_defense':hrs=4;reward(1800+state.skill*50,90);state.rep+=3;msg='Защита учебной сети настроена.';break;
case'sleep':hrs=8;state.energy=clamp(state.energy+75);state.hp=clamp(state.hp+20);state.mood=clamp(state.mood+20);msg='Ты хорошо выспался.';break;
case'eat':if(state.food<1)return toast('Нет еды. Загляни в магазин.');state.food--;state.hunger=clamp(state.hunger+35);hrs=1;msg='Ты поел.';break;
case'drink':if(state.water<1)return toast('Нет воды. Загляни в магазин.');state.water--;state.thirst=clamp(state.thirst+40);msg='Жажда утолена.';break;
case'home_upgrade':if(state.home>=1||!pay(5000))return;state.home=1;state.location='Комфортная квартира';msg='Ты переехал в комфортную квартиру.';break;
case'home_own':if(state.home>=2||!pay(25000))return;state.home=2;state.location='Собственная квартира';msg='Теперь у тебя собственное жильё.';break;
case'car_trip':if(!state.car||!pay(100))return;hrs=1;state.mood=clamp(state.mood+15);msg='Небольшая поездка подняла настроение.';break;
case'car_buy':if(state.car||!pay(12000))return;state.car=1;msg='Поздравляем с покупкой автомобиля!';break;
case'car_service':if(!state.car||!pay(500))return;msg='Автомобиль обслужен.';break;
case'stock_buy':if(!pay(stockPrice()))return;state.stocks++;msg='Куплена 1 единица TECH-COIN.';break;
case'stock_sell':if(state.stocks<1)return;state.stocks--;reward(stockPrice(),5);msg='Актив продан по текущей игровой цене.';break;
case'stock_wait':hrs=1;msg='Котировка обновлена.';break;
case'pc_install_case':case'pc_install_motherboard':case'pc_install_cpu':case'pc_install_ram':case'pc_install_storage':case'pc_install_power':{const slot=a.replace('pc_install_','');state.pcInventory=state.pcInventory||[];state.pcInstalled=state.pcInstalled||{};const idx=state.pcInventory.findIndex(p=>partSlot(p)===slot);if(idx<0)return toast('Нет подходящей детали в инвентаре');if(state.pcInstalled[slot])return toast('Этот слот уже занят');const item=state.pcInventory.splice(idx,1)[0];state.pcInstalled[slot]=item;state.pcParts[item.id]=Math.max(0,(state.pcParts[item.id]||1)-1);msg='Установлено: '+item.name+'.';break;}
case'pc_assemble':{const required=['case','motherboard','cpu','ram','storage','power'];if(!required.every(k=>state.pcInstalled&&state.pcInstalled[k]))return toast('Не хватает обязательных деталей');state.pcBuilt=true;state.pc=1;state.pcDesktopOpen=false;state.pcApp='desktop';gainXP(50);msg='Поздравляем! Компьютер собран и готов к запуску.';break;}
case'pc_open':if(!state.pcBuilt)return toast('Сначала собери компьютер в разделе «Мой ПК»');state.pcDesktopOpen=true;state.pcApp='desktop';msg='XAKER OS запущена. Добро пожаловать на рабочий стол.';break;case'pc_close':state.pcDesktopOpen=false;state.pcApp='desktop';msg='Компьютер выключен. Все игровые файлы сохранены.';break;case'pc_new_file':state.pcFiles=state.pcFiles||[];state.pcFiles.push('note_'+(state.pcFiles.length+1)+'.txt');msg='Создан новый файл заметки.';break;case'pc_upgrade':if(!state.pcBuilt)return toast('Сначала собери компьютер');if(!pay(1500*state.pc))return;state.pc++;gainXP(20);msg='Компьютер улучшен до уровня '+state.pc+'.';break;case'bot_buy':if(!pay(3000))return;state.bots=(state.bots||0)+1;msg='Нанят бот. Доход ₽35 за каждый игровой час.';break;case'bot_info':msg='Активных ботов: '+(state.bots||0)+'. Доход за игровой час: ₽'+((state.bots||0)*35)+'.';break;
case'learn_pc':if(!pay(100))return;hrs=2;state.skill++;gainXP(30);msg='Основы компьютеров изучены.';break;
case'learn_net':if(!pay(200))return;hrs=3;state.skill++;gainXP(45);msg='Урок по сетям завершён.';break;
case'learn_security':if(!pay(350))return;hrs=3;state.skill+=2;gainXP(60);msg='Курс кибербезопасности пройден.';break;
default:if(a.startsWith('share_buy_')||a.startsWith('share_sell_')){const id=a.substring(a.lastIndexOf('_')+1),asset=assets.find(x=>x[0]===id);if(!asset)return;state.portfolio=state.portfolio||{};state.portfolio[id]=state.portfolio[id]||0;const p=assetPrice(id,asset[3]);if(a.startsWith('share_buy_')){if(!pay(p))return;state.portfolio[id]++;msg='Акция '+asset[1]+' куплена.'}else{if(state.portfolio[id]<1)return;state.portfolio[id]--;reward(p,5);msg='Акция '+asset[1]+' продана.'}break;}return;
}time(hrs);log(msg);afterAction()}
function runTerminal(command){const cmd=String(command||'').trim().toLowerCase();if(!cmd)return;state.terminalHistory=state.terminalHistory||[];let out='';if(cmd==='help')out='Команды: help, whoami, ls, date, status, ping training.local, clear';else if(cmd==='whoami')out='user: '+state.name+' | rank: LVL '+state.level;else if(cmd==='ls')out=(state.pcFiles||[]).join('  ')||'Папка пуста';else if(cmd==='date')out='День '+state.day+', '+String(state.hour).padStart(2,'0')+':00';else if(cmd==='status')out='HP '+state.hp+' | энергия '+state.energy+' | ₽'+state.money+' | PC LVL '+state.pc;else if(cmd==='ping training.local')out='Ответ учебного стенда: 4 пакета получено, задержка 12 мс. Это локальная игровая симуляция.';else if(cmd==='clear'){state.terminalHistory=[];saveSilent();render('pc');return}else out='Неизвестная команда. Введи help.';state.terminalHistory.push('> '+command,out);state.terminalHistory=state.terminalHistory.slice(-30);saveSilent();render('pc')}function afterAction(){saveSilent();render(currentTab);toast('Действие выполнено')}
function openSettings(){show('settingsScreen');$('soundSetting').checked=state.settings.sound;$('confirmSetting').checked=state.settings.confirm;$('fastSetting').checked=state.settings.fast;$('vibrateSetting').checked=state.settings.vibrate}
function bindSettings(){[['soundSetting','sound'],['confirmSetting','confirm'],['fastSetting','fast'],['vibrateSetting','vibrate']].forEach(([id,key])=>$(id).addEventListener('change',e=>{state.settings[key]=e.target.checked;saveSilent()}))}
$('newGameBtn').addEventListener('click',start);
$('continueBtn').addEventListener('click',()=>{if(!localStorage.getItem(SAVE_KEY)){toast('Сохранение не найдено. Начни новую игру.');return}state=load();showGame('work')});
$('settingsBtn').addEventListener('click',openSettings);
$('authorBtn').addEventListener('click',()=>show('authorScreen'));
document.querySelectorAll('[data-back]').forEach(b=>b.addEventListener('click',()=>show('mainMenu')));
$('saveBtn').addEventListener('click',save);
$('resetBtn').addEventListener('click',()=>{if(confirm('Удалить сохранение и настройки?')){localStorage.removeItem(SAVE_KEY);state=clone(defaults);toast('Сохранение сброшено');show('mainMenu')}});
$('bottomNav').addEventListener('click',e=>{const b=e.target.closest('button[data-tab]');if(b)render(b.dataset.tab)});
bindSettings();
$('continueBtn').classList.toggle('hidden',!localStorage.getItem(SAVE_KEY));
})();