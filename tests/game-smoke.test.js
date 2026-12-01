const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
test('game controller and runtime modules parse',()=>{
 for(const p of ['game/game.js','game/core/math.js','game/core/storage.js','game/data/catalog.js','game/systems/world.js','game/systems/hardware.js','game/sw.js'])assert.doesNotThrow(()=>new Function(read(p)),p);
});
test('world data has playable districts, NPCs, contracts and servers',()=>{
 const context={window:{}};vm.runInNewContext(read('game/systems/world.js'),context);
 const w=context.window.XakerWorld;
 assert.equal(w.districts.length,6);assert.ok(w.npcs.length>=10);assert.ok(w.contracts.length>=6);assert.equal(w.servers.length,4);
 assert.equal(new Set(w.districts.map(x=>x.id)).size,w.districts.length);
});
test('shop catalog has unique products and all declared categories',()=>{
 const context={window:{}};vm.runInNewContext(read('game/data/catalog.js'),context);
 const c=context.window.XakerCatalog;
 assert.ok(c.pcCatalog.length>=55);
 assert.equal(new Set(c.pcCatalog.map(x=>x.id)).size,c.pcCatalog.length);
 const cats=new Set(c.shopCategories.map(x=>x[0]));
 for(const p of c.pcCatalog)assert.ok(cats.has(p.cat),'missing category '+p.cat);
});
test('HTML loads world data before game controller and SW precaches it',()=>{
 const html=read('game/index.html'),sw=read('game/sw.js');
 assert.ok(html.indexOf('./systems/world.js')<html.indexOf('./systems/hardware.js'));assert.ok(html.indexOf('./systems/hardware.js')<html.indexOf('src="game.js"'));
 assert.ok(sw.includes('./systems/world.js'));assert.ok(sw.includes('./systems/hardware.js'));
});
test('every referenced SVG icon exists',()=>{
 const svg=read('game/assets/icons.svg');
 const ids=new Set([...svg.matchAll(/<symbol[^>]+id="([^"]+)"/g)].map(x=>x[1]));
 const source=read('game/index.html')+'\n'+read('game/game.js');
 for(const m of source.matchAll(/icons\.svg#([a-z0-9-]+)/g))assert.ok(ids.has(m[1]),'missing icon '+m[1]);
});
test('approved progression gates and major systems are present',()=>{
 const g=read('game/game.js');
 for(const marker of ['career_promote','от 5 000','от 3 000','pc_program_sell_','function cityView()','function bankView()','function businessView()','function achievementsView()','function serverHourlyIncome()','city_travel_car_','Налог компании 6%'])assert.ok(g.includes(marker),'missing '+marker);
 assert.ok(g.includes("pcPower:300"));assert.ok(g.includes("food:2,water:2"));
});
test('navigation includes all major world screens',()=>{
 const h=read('game/index.html');
 for(const tab of ['work','dark','home','car','market','learn','shop','pc','city','business','bank','achievements'])assert.ok(h.includes('data-tab="'+tab+'"'),'missing tab '+tab);
});

test('hardware model enforces sockets, memory types and PSU limits',()=>{
 const context={window:{}};vm.runInNewContext(read('game/systems/hardware.js'),context);
 const h=context.window.XakerHardware;
 assert.equal(h.canInstall('cpu',{id:'cpu_pro'},{motherboard:{id:'mb_pro'}}).ok,true);
 assert.equal(h.canInstall('cpu',{id:'cpu_mid'},{motherboard:{id:'mb_pro'}}).ok,false);
 assert.equal(h.canInstall('ram',{id:'ram_128'},{motherboard:{id:'mb_basic'}}).ok,false);
 assert.equal(h.canInstall('gpu',{id:'gpu_ai'},{motherboard:{id:'mb_ai'},cpu:{id:'cpu_thread'},power:{id:'psu_500'}}).ok,false);
 assert.ok(h.calculatePower({cpu:{id:'cpu_epyc'},motherboard:{id:'mb_server'},ram:{id:'ram_128'}})>300);
});
test('component replacement is supported in inventory',()=>{
 const g=read('game/game.js');
 for(const slot of ['motherboard','cpu','ram','gpu','power'])assert.ok(g.includes('pc_replace_'+slot),'replacement '+slot);
});

test('starter computer uses compatible Intel socket and DDR4 memory',()=>{const context={window:{}};vm.runInNewContext(read('game/systems/hardware.js'),context);const h=context.window.XakerHardware;assert.equal(h.canInstall('cpu',{id:'cpu_basic'},{motherboard:{id:'mb_entry'}}).ok,true);assert.equal(h.canInstall('ram',{id:'ram_8'},{motherboard:{id:'mb_entry'}}).ok,true);assert.ok(read('game/game.js').includes("motherboard:{id:'mb_entry'"));});
test('city screen includes a responsive clickable district map',()=>{const g=read('game/game.js'),css=read('game/style.css');assert.ok(g.includes('city-map-point')&&g.includes('city_travel_walk_'));assert.ok(css.includes('.city-map-wrap')&&css.includes('.city-map-point'));});

test('X-Net map, clothing wardrobe and bot hardware gate are wired',()=>{const g=read('game/game.js'),c=read('game/data/catalog.js'),css=read('game/style.css');assert.ok(g.includes('xnet-map-wrap')&&g.includes('attack_select_'));assert.ok(g.includes('clothes_wear_')&&g.includes('clothes_basic'));assert.ok(c.includes("['clothing','Одежда']"));assert.ok(g.includes("state.pcApp==='bots'&&Number(state.pcPower||0)<3000"));assert.ok(css.includes('.xnet-map-wrap'));});

test('all shop category icons exist in the SVG sprite',()=>{const svg=read('game/assets/icons.svg'),ids=new Set([...svg.matchAll(/<symbol[^>]+id="([^"]+)"/g)].map(x=>x[1]));const context={window:{}};vm.runInNewContext(read('game/data/catalog.js'),context);for(const icon of Object.values(context.window.XakerCatalog.shopCategoryIcons))assert.ok(ids.has(icon),'missing shop icon '+icon);});

test('preview Android workflow builds APK from foundation branch without publishing a release',()=>{
 const y=read('.github/workflows/android-preview.yml');
 assert.ok(y.includes('branches: [foundation/light-ui]'));
 assert.ok(y.includes('npx cap add android'));
 assert.ok(y.includes('./gradlew assembleDebug'));
 assert.ok(y.includes('actions/upload-artifact@v4'));
 assert.ok(!y.includes('action-gh-release'));
});

test('dark-market jobs are work opportunities, not story missions, and require 5000 PC power',()=>{const g=read('game/game.js');const w=g.slice(g.indexOf('function workView()'),g.indexOf('const missions='));const d=g.slice(g.indexOf('function darkView()'),g.indexOf('function homeView()'));assert.ok(w.includes('РАБОТА НА ТЁМНОМ РЫНКЕ'));assert.ok(w.includes('Number(state.pcPower||0)>=5000'));assert.ok(!d.includes('ЗАКАЗЫ ТЁМНОГО РЫНКА'));assert.ok(d.includes('СЮЖЕТНАЯ КАМПАНИЯ'));assert.ok(g.includes("dark:'СЮЖЕТНЫЕ МИССИИ'"));});

test('food and drinks are stored as inventory items and consumed during work time',()=>{const g=read('game/game.js');assert.ok(g.includes('state.foodInventory.push({id,name:foodNames[id]'));assert.ok(g.includes('state.waterInventory.push({id,name:drinkNames[id]'));assert.ok(g.includes('state.foodInventory.shift()'));assert.ok(g.includes('state.waterInventory.shift()'));assert.ok(g.includes('time(hrs);log(msg);afterAction()'));assert.ok(g.includes('МОЙ ИНВЕНТАРЬ'));});


test('Android preview targets API 36 required for new Google Play apps in 2026',()=>{
 const y=read('.github/workflows/android-preview.yml');
 assert.ok(y.includes('platforms;android-36 build-tools;36.0.0'));
 assert.ok(y.includes('compileSdkVersion')&&y.includes('targetSdkVersion'));
 assert.ok(y.includes('re.subn(pattern'));
 assert.ok(y.includes('API 36'));
});


test('Play Store AAB pipeline is isolated, signed, and never auto-publishes',()=>{
 const y=read('.github/workflows/android-release-aab.yml');
 assert.ok(y.includes('branches: [foundation/light-ui]'));
 assert.ok(y.includes('platforms;android-36 build-tools;36.0.0'));
 assert.ok(y.includes('ANDROID_KEYSTORE_BASE64'));
 assert.ok(y.includes('ANDROID_KEYSTORE_PASSWORD'));
 assert.ok(y.includes('./gradlew bundleRelease'));
 assert.ok(y.includes('actions/upload-artifact@v4'));
 assert.ok(!y.includes('action-gh-release'));
});


test('privacy policy is present and linked from game settings',()=>{
 const p=read('privacy-policy.html'),h=read('game/index.html');
 assert.ok(p.includes('Политика конфиденциальности XAKER SIMULATOR'));
 assert.ok(p.includes('локально на устройстве'));
 assert.ok(h.includes('./privacy-policy.html'));
 assert.ok(read('game/privacy-policy.html').includes('Политика конфиденциальности XAKER SIMULATOR'));
 assert.ok(read('game/sw.js').includes('./privacy-policy.html'));
});


test('bot access and program creation/sale have explicit progression rules',()=>{
 const g=read('game/game.js');
 assert.ok(g.includes("state.pcApp==='bots'&&Number(state.pcPower||0)<3000"));
 assert.ok(g.includes("if(Number(state.pcPower||0)<3000)return toast('Для ботов нужен ПК мощностью от 3 000')"));
 assert.ok(g.includes("case'pc_program_create':if((state.research||0)<1)return toast('Сначала проведи исследование')"));
 assert.ok(g.includes("if(a.startsWith('pc_program_sell_'))"));
 assert.ok(g.includes('state.programsSold=(state.programsSold||0)+1'));
 assert.ok(g.includes("case'pc_sandbox_run':if(!state.programs||!state.programs.length)return toast('Сначала создай программу')"));
});
