(()=> {
'use strict';
const SAVE_KEY='xaker_simulator_mvp01';
const $=id=>document.getElementById(id);
const defaults={name:'Новичок',day:1,hour:8,money:1500,hp:100,energy:85,hunger:85,thirst:85,mood:75,level:1,xp:0,location:'Съёмная комната',food:2,water:2,pc:1,home:0,car:0,skill:0,rep:0,stocks:0,logs:['Система запущена. Добро пожаловать в город.','Твой путь начинается с небольшой комнаты и старого компьютера.'],settings:{sound:true,confirm:true,fast:false,vibrate:false}};
let state=load();let currentTab='work';
function clone(x){return JSON.parse(JSON.stringify(x))}
function load(){try{const x=JSON.parse(localStorage.getItem(SAVE_KEY));return x?{...clone(defaults),...x,settings:{...defaults.settings,...x.settings}}:clone(defaults)}catch(e){return clone(defaults)}}
function save(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(state));toast('Игра сохранена на устройстве')}catch(e){toast('Не удалось сохранить игру')}}
function sound(type){if(!state.settings.sound)return;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=sound.ctx||(sound.ctx=new C());const o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.type='sine';o.frequency.value=type==='buy'?880:type==='start'?660:520;g.gain.setValueAtTime(.04,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.1);o.start();o.stop(c.currentTime+.11)}catch(e){}}
function toast(s){const t=$('toast');t.textContent=s;t.classList.remove('hidden');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.add('hidden'),2100)}
function log(s){state.logs.unshift('День '+state.day+' · '+String(state.hour).padStart(2,'0')+':00 — '+s);state.logs=state.logs.slice(0,12)}
function clamp(v){return Math.max(0,Math.min(100,v))}
function time(hours=1){for(let i=0;i<hours;i++){state.hour++;if(state.hour>=24){state.hour=0;state.day++}state.hunger=clamp(state.hunger-2);state.thirst=clamp(state.thirst-3);state.energy=clamp(state.energy-2);state.mood=clamp(state.mood-1);if(state.hunger===0||state.thirst===0){state.hp=clamp(state.hp-4)}if(state.energy===0)state.hp=clamp(state.hp-2)}if(state.hp<=0){state.hp=25;state.money=Math.max(0,state.money-150);state.location='Городская клиника';state.energy=40;log('Ты потерял сознание. Очнулся в клинике; лечение стоило ₽150.')} }
function pay(n){if(state.money<n){toast('Недостаточно денег');return false}if(state.settings.confirm&&!confirm('Потратить ₽'+n.toLocaleString('ru-RU')+'?'))return false;state.money-=n;return true}
function reward(m,x=0){state.money+=m;gainXP(x)}
function gainXP(n){state.xp+=n;while(state.xp>=state.level*100){state.xp-=state.level*100;state.level++;state.skill++;state.money+=250;log('Новый уровень: '+state.level+'. Бонус ₽250 и очко навыка!')}}
function start(){if(!confirm('Начать новую игру? Текущий прогресс будет заменён.'))return;state=clone(defaults);state.logs=['Новая игра началась. Тебе предстоит построить свою цифровую карьеру.'];saveSilent();$('continueBtn').classList.remove('hidden');sound('start');showGame('work')}
function saveSilent(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(state))}catch(e){}}
function show(id){['mainMenu','gameScreen','settingsScreen','authorScreen'].forEach(x=>$(x).classList.toggle('hidden',x!==id))}
function showGame(tab){show('gameScreen');render(tab)}
function renderStats(){const stats=[['♥','Здоровье',state.hp],['☾','Энергия',state.energy],['◆','Сытость',state.hunger],['水','Вода',state.thirst],['☺','Настроение',state.mood],['⌘','Навык',Math.min(100,state.skill*10+state.level*3)]];$('statsGrid').innerHTML=stats.map(([ic,n,v])=>'<div class="stat"><div class="stat-top"><span>'+ic+' '+n+'</span><b>'+Math.round(v)+'/100</b></div><div class="bar '+(v<25?'low':'')+'"><span style="width:'+v+'%"></span></div></div>').join('')}
function render(tab=currentTab){currentTab=tab;$('playerName').textContent=state.name;$('dateText').textContent='День '+state.day+' · '+String(state.hour).padStart(2,'0')+':00';$('levelText').textContent=state.level;$('xpText').textContent=state.xp+' / '+(state.level*100)+' XP';$('moneyText').textContent='₽ '+state.money.toLocaleString('ru-RU');$('locationText').textContent=state.location;renderStats();document.querySelectorAll('#bottomNav button').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));const titles={work:'РАБОТА',dark:'ТЁМНЫЕ ЗАДАНИЯ',home:'ДОМ И БЫТ',car:'АВТОМОБИЛЬ',market:'ИГРОВАЯ БИРЖА',learn:'ОБУЧЕНИЕ',shop:'МАГАЗИН'};$('sectionTitle').textContent=titles[tab]||'СИСТЕМНЫЙ ЖУРНАЛ';const views={work:workView,dark:darkView,home:homeView,car:carView,market:marketView,learn:learnView,shop:shopView};$('gameContent').innerHTML=views[tab]();$('gameContent').querySelectorAll('[data-action]').forEach(b=>b.addEventListener('click',()=>{sound('tap');act(b.dataset.action,b.dataset.arg)}));$('gameContent').querySelectorAll('[data-buy]').forEach(b=>b.addEventListener('click',()=>{sound('buy');buy(b.dataset.buy)}));if(tab==='work'){} }
function card(title,desc,meta,action,label,disabled=false){return '<div class="action-card"><h3>'+title+'</h3><p>'+desc+'</p><div class="action-meta">'+meta+'</div><button class="action-btn" data-action="'+action+'" data-arg="'+(label||'')+'" '+(disabled?'disabled':'')+'>'+(label||'ВЫПОЛНИТЬ')+'</button></div>'}
function workView(){return '<div class="log-entry">Выбери подработку. Время и потребности расходуются на каждое действие.</div>'+card('Доставка заказов','Развези виртуальные заказы по районам города.','+ ₽350 · +18 XP · 2 часа','job_delivery','ВЫЙТИ НА СМЕНУ')+card('Техподдержка','Помоги игровым клиентам настроить устройства.','+ ₽500 · +25 XP · 3 часа','job_support','НАЧАТЬ')+card('Фриланс: настройка ПК','Выполни безопасную настройку компьютера в симуляции.','+ ₽700 · +35 XP · 3 часа','job_freelance','ВЗЯТЬ ЗАКАЗ')}
function darkView(){return '<div class="log-entry">Раздел сюжетных киберзаданий. Все операции происходят только внутри вымышленного игрового мира.</div>'+card('Поиск уязвимости в учебном стенде','Реши логическую задачу на виртуальном тренировочном сервере.','Нужен навык 0 · + ₽450 · +35 XP · 2 часа','dark_lab','ЗАПУСТИТЬ СИМУЛЯЦИЮ')+card('Цифровой след','Найди несоответствия в наборе игровых логов.','Нужен уровень 2 · + ₽900 · +55 XP · 3 часа','dark_trace','ПРИНЯТЬ ЗАДАНИЕ',state.level<2)+card('Защита корпоративной сети','Настрой защиту вымышленной сети и отрази тестовую атаку.','Нужен уровень 4 · + ₽1800 · +90 XP · 4 часа','dark_defense','НАЧАТЬ',state.level<4)}
function homeView(){return '<div class="log-entry">Жильё: '+(state.home===0?'съёмная комната':state.home===1?'уютная квартира':'собственная квартира')+'.</div>'+card('Отдохнуть и поспать','Восстанавливает энергию, здоровье и настроение.','8 часов · бесплатно','sleep','ЛЕЧЬ СПАТЬ')+card('Приготовить еду','Используй продукты из инвентаря.','−1 еда · +35 сытости · 1 час','eat','ПОЕСТЬ',state.food<1)+card('Выпить воду','Используй запас воды.','−1 вода · +40 жажды','drink','ВЫПИТЬ',state.water<1)+card('Снять квартиру получше','Переезд в комфортную квартиру.','Стоимость ₽5 000','home_upgrade','КУПИТЬ',state.home>=1)+card('Купить собственную квартиру','Собственное жильё повышает комфорт.','Стоимость ₽25 000','home_own','КУПИТЬ',state.home>=2)}
function carView(){return '<div class="log-entry">Транспорт: '+(state.car?'подержанный автомобиль':'нет автомобиля')+'.</div>'+card('Поездка по городу','Небольшая прогулка улучшит настроение.','− ₽100 · 1 час','car_trip','ПОЕХАТЬ',!state.car)+card('Купить подержанный автомобиль','Откроет поездки и новые игровые события.','Стоимость ₽12 000','car_buy','КУПИТЬ',!!state.car)+card('Обслужить автомобиль','Плановое обслуживание виртуального авто.','− ₽500 · + состояние','car_service','ОБСЛУЖИТЬ',!state.car)}
function marketView(){return '<div class="log-entry">Игровая биржа с условными активами. Котировки случайно меняются каждый игровой день. Это не реальные ценные бумаги.</div><div class="action-card"><h3>TECH-COIN</h3><p>Виртуальный технологический актив.</p><div class="action-meta">У тебя: '+state.stocks+' ед. · Цена: ₽'+stockPrice()+'</div><button class="action-btn" data-action="stock_buy">КУПИТЬ 1 ЕДИНИЦУ</button><button class="action-btn" style="margin-top:6px" data-action="stock_sell" '+(state.stocks<1?'disabled':'')+'>ПРОДАТЬ 1 ЕДИНИЦУ</button></div>'+card('Изучить график','Пропусти час и посмотри, как изменится цена.','1 час','stock_wait','ОБНОВИТЬ КОТИРОВКУ')}
function stockPrice(){return 400+((state.day*73+state.hour*19)%401)}
function learnView(){return '<div class="log-entry">Учись, чтобы открывать более сложные игровые заказы. Навык: '+state.skill+'.</div>'+card('Основы компьютеров','Изучи устройство ПК и операционные системы.','− ₽100 · +30 XP · +1 навык · 2 часа','learn_pc','ИЗУЧАТЬ')+card('Сети и протоколы','Пройди безопасный интерактивный урок о сетях.','− ₽200 · +45 XP · +1 навык · 3 часа','learn_net','ИЗУЧАТЬ')+card('Кибербезопасность','Изучи защиту, пароли и анализ событий в учебной лаборатории.','− ₽350 · +60 XP · +2 навыка · 3 часа','learn_security','ИЗУЧАТЬ')}
function shopView(){return '<div class="log-entry">Покупки добавляются в твой инвентарь.</div>'+[['food','Продукты питания','Еда для восстановления сытости','₽120'],['water','Бутылка воды','Восстанавливает жажду','₽50'],['pc','Комплектующие ПК','Улучшение компьютера','₽1 500']].map(([id,n,d,p])=>'<div class="action-card"><h3>'+n+'</h3><p>'+d+'</p><div class="action-meta">'+p+'</div><button class="action-btn" data-buy="'+id+'">КУПИТЬ</button></div>').join('')}
function buy(id){const costs={food:120,water:50,pc:1500};if(!pay(costs[id]))return;if(id==='food')state.food++;if(id==='water')state.water++;if(id==='pc'){state.pc++;state.skill++;}log('Покупка: '+({food:'продукты',water:'вода',pc:'комплектующие ПК'}[id])+'.');time(0);afterAction()}
function act(a){let cost=0,hrs=0,xp=0,msg='';switch(a){
case'job_delivery':cost=0;hrs=2;xp=18;reward(350,xp);msg='Доставка завершена. Получено ₽350.';break;
case'job_support':hrs=3;xp=25;reward(500,xp);msg='Клиент доволен. Получено ₽500.';break;
case'job_freelance':hrs=3;xp=35;reward(700+state.pc*50,xp);msg='Заказ выполнен. Получена оплата.';break;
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
case'learn_pc':if(!pay(100))return;hrs=2;state.skill++;gainXP(30);msg='Основы компьютеров изучены.';break;
case'learn_net':if(!pay(200))return;hrs=3;state.skill++;gainXP(45);msg='Урок по сетям завершён.';break;
case'learn_security':if(!pay(350))return;hrs=3;state.skill+=2;gainXP(60);msg='Курс кибербезопасности пройден.';break;
default:return;
}time(hrs);log(msg);afterAction()}
function afterAction(){saveSilent();render(currentTab);toast('Действие выполнено')}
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