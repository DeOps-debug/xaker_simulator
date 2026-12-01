/* Hardware compatibility and performance model. All values are game-balance abstractions. */
window.XakerHardware=Object.freeze(()=>{
 const cpu={
  cpu_basic:{socket:'LGA1151',score:150,tdp:65},cpu_mid:{socket:'AM4',score:650,tdp:95},
  cpu_pro:{socket:'LGA1700',score:1500,tdp:125},cpu_ultimate:{socket:'AM5',score:2300,tdp:170},
  cpu_thread:{socket:'sTR5',score:12000,tdp:350},cpu_epyc:{socket:'SP5',score:22000,tdp:400},
  cpu_quantum:{socket:'QX',score:150000,tdp:500}
 };
 const boards={
  mb_entry:{socket:'LGA1151',ram:'DDR4'},mb_basic:{socket:'AM4',ram:'DDR4'},mb_mid:{socket:'AM4',ram:'DDR4'},
  mb_pro:{socket:'LGA1700',ram:'DDR5'},mb_server:{socket:'SP5',ram:'DDR5-ECC'},
  mb_ai:{socket:'sTR5',ram:'DDR5-ECC'},mb_am5:{socket:'AM5',ram:'DDR5'},mb_quantum:{socket:'QX',ram:'DDR5-ECC'}
 };
 const ram={ram_8:{type:'DDR4',score:20},ram_16:{type:'DDR4',score:45},ram_32:{type:'DDR5',score:110},ram_64:{type:'DDR5',score:220},ram_128:{type:'DDR5-ECC',score:550},ram_256:{type:'DDR5-ECC',score:1100},ram_1tb:{type:'DDR5-ECC',score:3000}};
 const gpu={gpu_basic:{score:90,tdp:75},gpu_mid:{score:520,tdp:160},gpu_pro:{score:1700,tdp:220},gpu_ultimate:{score:6500,tdp:575},gpu_work:{score:11000,tdp:300},gpu_ai:{score:26000,tdp:600},gpu_cluster:{score:110000,tdp:2500}};
 const psu={psu_500:500,psu_750:750,psu_1000:1000,psu_1600:1600,psu_3000:3000,psu_5000:5000};
 const cooling={cool_air:170,cool_water:300,cool_custom:650,cool_server:900,fan_case:60};
 const score={case_basic:15,case_mid:35,case_full:65,case_server:150,case_open:40,mb_entry:18,mb_basic:25,mb_mid:55,mb_pro:110,mb_server:450,mb_ai:650,mb_am5:140,mb_quantum:1500,hdd_1:15,hdd_4:25,hdd_8:40,ssd_500:35,ssd_1:60,ssd_2:100,ssd_4:180,ssd_8:300,nvme_16:650};
 const id=x=>x&&x.id||'';
 function canInstall(slot,item,installed){
  const board=boards[id(installed.motherboard)];
  if(slot==='cpu'){if(!board)return {ok:false,reason:'Сначала установи материнскую плату'};const spec=cpu[id(item)];if(!spec||spec.socket!==board.socket)return {ok:false,reason:'Процессор не подходит к сокету материнской платы'};}
  if(slot==='ram'){if(!board)return {ok:false,reason:'Сначала установи материнскую плату'};const spec=ram[id(item)];if(!spec||spec.type!==board.ram)return {ok:false,reason:'Тип памяти не поддерживается материнской платой'};}
  if(slot==='gpu'){const supply=psu[id(installed.power)]||0,required=(gpu[id(item)]?.tdp||0)+(cpu[id(installed.cpu)]?.tdp||65)+150;if(supply&&supply<required*1.2)return {ok:false,reason:'Недостаточно мощности блока питания для этой видеокарты'};}
  if(slot==='power'){const required=(gpu[id(installed.gpu)]?.tdp||0)+(cpu[id(installed.cpu)]?.tdp||65)+150;if((psu[id(item)]||0)<required*1.2)return {ok:false,reason:'Блок питания слаб для установленного CPU и GPU'};}
  if(slot==='motherboard'){const spec=boards[id(item)];if(!spec)return {ok:false,reason:'Неизвестная материнская плата'};const currentCpu=cpu[id(installed.cpu)],currentRam=ram[id(installed.ram)];if(currentCpu&&currentCpu.socket!==spec.socket)return {ok:false,reason:'Материнская плата не подходит к установленному процессору'};if(currentRam&&currentRam.type!==spec.ram)return {ok:false,reason:'Материнская плата не поддерживает установленную память'};}
  return {ok:true,reason:''};
 }
 function calculatePower(installed){
  const p=installed||{};let total=100;
  total+=(cpu[id(p.cpu)]?.score||0)+(gpu[id(p.gpu)]?.score||0)+(ram[id(p.ram)]?.score||0);
  for(const k of ['motherboard','case','storage','power','cooling'])total+=score[id(p[k])]||0;
  return Math.max(300,Math.min(1000000000,Math.round(total)));
 }
 function temperature(installed){
  const p=installed||{},draw=(cpu[id(p.cpu)]?.tdp||65)+(gpu[id(p.gpu)]?.tdp||0);
  const capacity=cooling[id(p.cooling)]||100;
  return Math.max(28,Math.min(100,Math.round(30+draw/capacity*18)));
 }
 return Object.freeze({canInstall,calculatePower,temperature,metadata:{cpu,boards,ram,gpu,psu,cooling}});
})();
