{
const $=s=>document.querySelector(s);
/* ---------- AUDIO ---------- */
let ac=null,timers=[],oscs=[];
function audio(){if(!ac){const A=window.AudioContext||window.webkitAudioContext;ac=new A()}if(ac.state==='suspended')ac.resume();return ac}
function events(p){let ev=[],t=0,f=880;
 if(p.startsWith('L:')){f=440;p=p.slice(2)}
 if(p==='N')return ev;
 if(p==='C')return[{t:0,d:2.6,f}];
 if(p==='R'){for(let i=0;i<10;i++)ev.push({t:i*.26,d:.13,f});return ev}
 if(p==='H'){for(let i=0;i<14;i++)ev.push({t:i*.15,d:.07,f:2200});return ev}
 if(p==='W'){for(let i=0;i<8;i++)ev.push({t:i*.3,d:.28,f:i%2?620:1050});return ev}
 p.split('-').forEach((g,gi)=>{if(gi)t+=.38;for(const c of g){const d=c==='l'?.6:.16;ev.push({t,d,f});t+=d+.14}});
 return ev}
const patOf=(l,p)=>p||l.split('-').map(n=>'s'.repeat(+n)).join('-');
function dotsHTML(p){const ev=events(p);if(!ev.length)return'<span class="sil">sin pitido</span>';
 return ev.map((e,k)=>{const g=k&&e.t-(ev[k-1].t+ev[k-1].d)>.3?' g':'';const c=e.d>2?'c':e.d>=.5?'l':e.d<.1?'x':'';const y=e.f<700?'--y:4px':e.f>1500?'--y:-3px':'';return`<i class="${c}${g}" style="${y}"></i>`}).join('')}
function stop(){timers.forEach(clearTimeout);timers=[];oscs.forEach(o=>{try{o.stop()}catch(e){}});oscs=[];document.querySelectorAll('.dots i.on').forEach(x=>x.classList.remove('on'));document.querySelectorAll('.play.playing').forEach(x=>x.classList.remove('playing'))}
function play(p,dotsEl,btn){stop();let c;try{c=audio()}catch(e){return}
 const ev=events(p),t0=c.currentTime+.06,dots=dotsEl?[...dotsEl.querySelectorAll('i')]:[];
 if(btn)btn.classList.add('playing');
 ev.forEach((e,k)=>{const o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.value=e.f;
  g.gain.setValueAtTime(0,t0+e.t);g.gain.linearRampToValueAtTime(.06,t0+e.t+.01);g.gain.setValueAtTime(.06,t0+e.t+e.d-.02);g.gain.linearRampToValueAtTime(0,t0+e.t+e.d);
  o.connect(g);g.connect(c.destination);o.start(t0+e.t);o.stop(t0+e.t+e.d+.03);oscs.push(o);
  const d=dots[k];if(d){timers.push(setTimeout(()=>d.classList.add('on'),(e.t+.06)*1000));timers.push(setTimeout(()=>d.classList.remove('on'),(e.t+e.d+.06)*1000))}});
 const last=ev[ev.length-1],end=last?last.t+last.d:.3;
 timers.push(setTimeout(()=>{if(btn)btn.classList.remove('playing')},end*1000+200))}

/* ---------- DATOS DE PITIDOS ---------- */
const MEM='Limpia los contactos y reasienta los módulos. Deja solo el primer banco. Si sigue: cambia memoria, fuente y tarjeta madre.';
const MB='Revisa la instalación de la tarjeta madre: tornillos flojos o apretados de más, objetos que hagan corto. Cambia la tarjeta madre.';
const VID='Revisa que la tarjeta de video esté bien instalada. Cambia su memoria o la tarjeta de video. Luego, la tarjeta madre.';
const ROM='Reasienta el chip ROM de la tarjeta madre o vuelve a flashearlo. Cambia la tarjeta madre.';
const CMOS='Cambia la batería CMOS. Cambia la tarjeta madre.';
const CPU=MB+' Retira y vuelve a instalar procesador y disipador; cambia el procesador.';
const CPU2='Retira y vuelve a instalar procesador y disipador. Cambia el procesador y luego la tarjeta madre.';
const KBD=MB+' Cambia teclado, tarjeta madre y procesador.';
const DMA=MB;
const BIOS={
 ami:{n:'AMI',note:'AMI BIOS (American Megatrends). Pitidos cortos seguidos: cuéntalos.',rows:[
  ['1',0,'Error de refresco de memoria',MEM],['2',0,'Error de paridad de memoria',MEM],['3',0,'Error en los primeros 64 KB de memoria','Limpia los contactos y reasienta los módulos.'],['4',0,'Error del temporizador',MB],['5',0,'Error del procesador',CPU],['6',0,'Error 8042 – Gate A20',KBD],['7',0,'Interrupción de excepción del procesador',CPU2],['8',0,'Error de lectura/escritura de la memoria de video',VID],['9',0,'Error de checksum de la ROM',ROM],['10',0,'Error del registro de apagado CMOS',CMOS],['11',0,'Memoria caché dañada','Revisa la configuración de caché en el Setup. Cambia procesador y tarjeta madre.'],['1 largo, 3 cortos','lsss','Error de memoria convencional/extendida',MEM],['1 largo, 8 cortos','lssssssss','Error de pantalla/retrazado',VID]]},
 award:{n:'Award / Phoenix FirstBIOS',note:'Phoenix Award BIOS, Award BIOS y Phoenix FirstBIOS.',rows:[
  ['1 largo, 2 cortos','lss','Error de tarjeta de video','Revisa la instalación; retírala y vuelve a insertarla. Cambia la tarjeta de video y luego la tarjeta madre.'],['1 largo, 3 cortos','lsss','Error de tarjeta de video','Revisa la instalación; retírala y vuelve a insertarla. Cambia la tarjeta de video y luego la tarjeta madre.'],['Continuos','C','Error de memoria',MEM],['Agudos con la PC funcionando','H','CPU sobrecalentado','Revisa ventilador del disipador y del gabinete; cambia los que no giren o giren lento. Mide su velocidad en el monitor de hardware del BIOS. Limpia entradas y salidas de aire.'],['Alto / bajo repetido','W','Problema de CPU','CPU mal instalado, dañado o sobrecalentado. Revisa el disipador activo y la velocidad de su ventilador en el BIOS.']]},
 ph1:{n:'Phoenix antiguo',note:'PhoenixBIOS antes de 1994 (procesadores 286 a 486). 1-3-1 = un pitido, pausa, tres, pausa, uno.',rows:[
  ['1-2',0,'Error de tarjeta de video',VID],['1-3',0,'Error de lectura/escritura de RAM CMOS',CMOS],['1-1-4',0,'Error de checksum de la ROM',ROM],['1-2-1',0,'Error del temporizador',MB],['1-2-2',0,'Error de inicialización DMA',DMA],['1-2-3',0,'Error en registro de página DMA',DMA],['1-3-1',0,'Error de verificación del refresco de RAM',MEM],['1-3-3',0,'Primeros 64 KB de RAM: error de línea de datos',MEM],['1-3-4',0,'Primeros 64 KB de RAM: error lógico par/impar',MEM],['1-4-1',0,'Primeros 64 KB de RAM: error de línea de dirección',MEM],['1-4-2',0,'Primeros 64 KB de RAM: error de paridad',MEM],['2-x-x','ss-s-ss','Error en los primeros 64 KB de RAM (los dos últimos grupos indican el bit que falló)',MEM],['3-1-1',0,'Error en registro DMA esclavo',DMA],['3-1-2',0,'Error en registro DMA maestro',DMA],['3-1-3',0,'Error en máscara de interrupción maestra',DMA],['3-1-4',0,'Error en máscara de interrupción esclava',DMA],['3-2-4',0,'Error del controlador de teclado',KBD],['3-3-4',0,'Error de inicialización de pantalla',VID],['3-4-1',0,'Error de retrazado de pantalla',VID],['3-4-2',0,'Error de la ROM de video',VID],['4-2-1',0,'Error de interrupción del temporizador',MB],['4-2-2',0,'Error de apagado',KBD],['4-2-3',0,'Error de Gate A20',KBD],['4-2-4',0,'Interrupción inesperada en modo protegido','Busca una tarjeta de expansión dañada. '+MB],['4-3-1',0,'Error de dirección de RAM >FFFh',MEM],['4-3-3',0,'Error del canal 2 del temporizador',MB],['4-3-4',0,'Error del reloj de tiempo real',CMOS],['4-4-1',0,'Error del puerto serial','Restablece la configuración del puerto en el Setup o desactívalo.'],['4-4-2',0,'Error del puerto paralelo','Restablece la configuración del puerto en el Setup o desactívalo.'],['4-4-3',0,'Error del coprocesador matemático',CPU],['Grave 1-1-2','L:s-s-ss','Error de selección de tarjeta madre',CPU],['Grave 1-1-3','L:s-s-sss','Error de RAM CMOS extendida',CMOS]]},
 ph4:{n:'Phoenix v4',note:'PhoenixBIOS versión 4 y posteriores (Pentium en adelante): cuatro grupos.',rows:[
  ['1-2-2-3',0,'Error de checksum de la ROM BIOS',ROM],['1-3-1-1',0,'Error de refresco de DRAM',MEM],['1-3-1-3',0,'Error del controlador de teclado 8742',KBD],['1-3-4-1',0,'Error de línea de dirección de memoria',MEM],['1-3-4-3',0,'Error de datos en el byte bajo de memoria',MEM],['1-4-1-1',0,'Error de datos en el byte alto de memoria',MEM],['2-1-2-3',0,'Error del copyright de la ROM',ROM],['2-2-3-1',0,'Interrupciones inesperadas','Busca una tarjeta de expansión dañada. '+MB],['1-2',0,'Error de tarjeta de video',VID]]},
 ibm:{n:'IBM clásico',note:'BIOS de las IBM PC y AT originales.',rows:[
  ['1 corto','s','POST normal: sistema OK',''],['2 cortos','ss','Error de POST: mira el código en pantalla',''],['Sin pitido','N','Fuente de poder o tarjeta madre',''],['Continuo','C','Fuente de poder o tarjeta madre',''],['Cortos repetidos','R','Fuente de poder o tarjeta madre',''],['1 largo, 1 corto','ls','Tarjeta madre',''],['1 largo, 2 cortos','lss','Tarjeta de video (MDA/CGA)',''],['1 largo, 3 cortos','lsss','Tarjeta de video (EGA/VGA)',''],['3 largos','lll','Tarjeta de teclado 3270','']]},
 len:{n:'IBM / Lenovo',note:'Sistemas IBM y Lenovo recientes. La X es cualquier número de pitidos. TM = tarjeta madre.',rows:[
  ['1-1-3',0,'Error de lectura/escritura CMOS','1. Ejecuta el Setup. 2. TM.'],['1-1-4',0,'Error de verificación de la ROM BIOS','TM.'],['1-2-X','s-ss-s','Error de DMA','TM.'],['1-3-X','s-sss-s','Error de módulo de memoria','1. Módulo de memoria. 2. TM.'],['1-4-4',0,'Error de teclado','1. Teclado. 2. TM.'],['1-4-X','s-ssss-s','Error en los primeros 64 KB de RAM','1. Módulo de memoria. 2. TM.'],['2-1-1 / 2-1-2','ss-s-s','La información del Setup puede no ser válida','1. Ejecuta el Setup. 2. TM.'],['2-1-X','ss-s-sss','Fallaron los primeros 64 KB de RAM','1. Módulo de memoria. 2. TM.'],['2-2-2',0,'Error de memoria de video','1. Adaptador de video. 2. TM.'],['2-2-X','ss-ss-s','Fallaron los primeros 64 KB de RAM','1. Módulo de memoria. 2. TM.'],['2-3-X','ss-sss-s','Falla de memoria','1. Módulo de memoria. 2. TM.'],['2-4-X','ss-ssss-s','Falla de Setup o de memoria','1. Ejecuta el Setup. 2. Memoria. 3. TM.'],['3-1-X','sss-s-s','Falló un registro DMA','TM.'],['3-2-4',0,'Falló el controlador de teclado','1. TM. 2. Teclado.'],['3-3-4',0,'Falló la inicialización de pantalla','1. Adaptador de video. 2. TM. 3. Monitor.'],['3-4-1',0,'El retrazado de pantalla detectó error','1. Adaptador de video. 2. TM. 3. Monitor.'],['3-4-2',0,'El POST está buscando la ROM de video','1. Adaptador de video. 2. TM.'],['4',0,'Falló el adaptador de video','1. Adaptador de video. 2. TM.'],['1 largo, 1 corto','ls','Error de memoria base de 640 KB','1. Módulo de memoria. 2. TM.'],['1 largo, 2 o 3 cortos','lss','Error de video','1. Adaptador de video. 2. TM.'],['3 cortos','sss','Tarjeta madre o memoria','1. Módulo de memoria. 2. TM.'],['Continuo','C','Problema de tarjeta madre','TM.'],['Cortos repetidos','R','Tecla atorada o problema de cable','1. ¿Tecla atorada? 2. Cable del teclado. 3. TM.'],['Cualquier otra secuencia','s-s-s-s','Problema de tarjeta madre','TM.']]}
};
let cur='ami';
function renderTabs(){$('#tabs').innerHTML=Object.entries(BIOS).map(([k,b])=>`<button class="tab" role="tab" data-k="${k}" aria-selected="${k===cur}">${b.n}</button>`).join('')}
function renderBeeps(){const b=BIOS[cur],q=$('#q').value.trim().toLowerCase();$('#bnote').textContent=b.note;
 const rows=b.rows.filter(r=>!q||(r[0]+' '+r[2]+' '+r[3]).toLowerCase().includes(q));
 $('#blist').innerHTML=rows.length?rows.map(r=>{const p=patOf(r[0],r[1]);return`<li><button class="play" data-p="${p}" aria-label="Escuchar ${r[0]}">▶</button><div><div class="code"><b>${r[0]}</b><span class="dots">${dotsHTML(p)}</span></div><div class="err">${r[2]}</div>${r[3]?`<div class="act">${r[3]}</div>`:''}</div></li>`}).join(''):'<li style="display:block">Sin resultados en esta marca de BIOS.</li>'}
$('#tabs').addEventListener('click',e=>{const t=e.target.closest('.tab');if(!t)return;cur=t.dataset.k;renderTabs();renderBeeps()});
$('#q').addEventListener('input',renderBeeps);
document.querySelector('.big .dots').innerHTML=dotsHTML('s');
document.addEventListener('click',e=>{const b=e.target.closest('.play');if(!b)return;const holder=b.parentElement.querySelector('.dots');if(b.classList.contains('playing')){stop();return}play(b.dataset.p,holder,b)});
renderTabs();renderBeeps();

/* ---------- PANTALLAS ---------- */
const SCR={off:[],black:[],
 post:[['AMIBIOS (C) AMI','w'],['CPU ........... OK'],['Memoria 8192 MB  OK'],['SATA0: Disco duro  OK'],[''],['SUPR = entrar al Setup']],
 ok:[['POST OK: 1 pitido corto','w'],[''],['Cargando el sistema...'],[''],['[##########--------]']],
 freeze:[['Escritorio de Windows','w'],[''],['imagen congelada...'],['el mouse no responde'],['','']],
 reboot:[['(se apagó y reinició sola)','r'],[''],['AMIBIOS (C) AMI'],['Memoria 8192 MB  OK']],
 noos:[['Missing operating system','w'],['_']],
 garble:[['#%Ñ@ ~~ ¶¶ ▒▒ x8&& ░ ##','r'],['▓▓ %% @@ ¤¤ //\\ ## ==:'],['¥¥ ░░ ** ®® ^^ ▒ ¦¦ ~~'],['&&& ▓ ## ÷÷ ¶ %% ░░ @'],['== ¤ ~~ ## ▒▒ ** \\\\ ®']],
 memfail:[['Memory test fail','r'],['Error en 1F4A0000h'],[''],['F1 para continuar']],
 bios:[['BIOS SETUP UTILITY','w'],['SATA0 ....... [Auto]'],['Memoria ..... [Auto]'],['CPU ......... [Auto]'],[''],['F10: Guardar y salir']],
 safe:[['Opciones de arranque','w'],[''],['> Modo seguro'],['  Video baja resolución'],['  Inicio normal']],
 fix:[['X:\\> bootrec /fixmbr','w'],['Operación completada.'],['X:\\> bootrec /fixboot'],['Operación completada.']]};
const DRAW={
 splash:()=>`<rect x="402" y="48" width="236" height="160" rx="4" fill="#05060a"/><circle cx="520" cy="112" r="34" fill="#7c5cff" opacity=".25" filter="url(#glow)"/><circle class="sring" cx="520" cy="112" r="26" fill="none" stroke="url(#rgb)" stroke-width="5" stroke-dasharray="120 44" stroke-linecap="round"/><path d="M508 112l8 8 16-17" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="pop"/><text x="520" y="166" text-anchor="middle" class="w" style="font-size:16px">Iniciando</text><g fill="#22d3ee"><circle class="dt" cx="508" cy="182" r="3"/><circle class="dt" cx="520" cy="182" r="3" style="animation-delay:.2s"/><circle class="dt" cx="532" cy="182" r="3" style="animation-delay:.4s"/></g>`,
 desk:()=>`<rect x="402" y="48" width="236" height="160" rx="4" fill="url(#wall)"/><circle cx="600" cy="80" r="40" fill="#ffe14d" opacity=".35"/><path d="M402 170q60-40 120-10t116-20v68H402Z" fill="#0b0d13" opacity=".35"/><g fill="#ffffffcc"><rect x="412" y="58" width="14" height="12" rx="2"/><rect x="412" y="80" width="14" height="12" rx="2"/><rect x="412" y="102" width="14" height="12" rx="2"/></g><g class="pop"><rect x="446" y="74" width="168" height="80" rx="7" fill="#fff"/><rect x="446" y="74" width="168" height="16" rx="7" fill="#e9edf5"/><circle cx="455" cy="82" r="2.5" fill="#ff2d55"/><circle cx="463" cy="82" r="2.5" fill="#ffe14d"/><circle cx="471" cy="82" r="2.5" fill="#30d158"/><circle cx="470" cy="120" r="13" fill="#30d158"/><path d="M463 120l5 5 9-10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><text x="489" y="117" style="font:700 12px Inter,sans-serif;fill:#10131a">¡La PC funciona!</text><text x="489" y="132" style="font:500 10.5px Inter,sans-serif;fill:#57607a">Problema resuelto</text></g><rect x="402" y="194" width="236" height="14" fill="#0b0d13" opacity=".8"/><circle cx="414" cy="201" r="4" fill="url(#rgb)"/><text x="600" y="205" style="font-size:12px;fill:#fff">12:00</text>`};
let bootT=[];const boot=(f,ms)=>bootT.push(setTimeout(f,ms));const clearBoot=()=>{bootT.forEach(clearTimeout);bootT=[]};
function setScr(k){if(DRAW[k]){$('#scr').innerHTML=DRAW[k]();return}const L=SCR[k]||[];$('#glass').setAttribute('fill',k==='off'?'#030604':k==='safe'||k==='bios'?'#0b1a3a':'#000');
 $('#scr').innerHTML=L.map((l,i)=>`<text x="414" y="${74+i*22}" class="${l[1]||''}">${l[0].replace(/&/g,'&amp;').replace(/</g,'&lt;')}</text>`).join('')}

/* ---------- PIEZAS ---------- */
const NAME={psu:'Fuente de poder',mb:'Tarjeta madre',cpu:'Procesador y disipador',ram:'Memoria RAM',gpu:'Tarjeta de video',disk:'Disco duro',fan:'Ventilador del gabinete',spk:'Bocina interna',bat:'Batería CMOS',pwr:'Botón de encendido',mon:'Monitor',out:'Contacto de pared'};
const INFO={psu:'Una de las piezas que más falla. Sus salidas deben estar dentro de ±5% del voltaje nominal (mídelas con multímetro). Ten una de repuesto de 500 W o más. Si su señal Power_Good cae un instante, la PC se reinicia.',
 mb:'Guarda la ROM BIOS con el POST. Revisa tornillos flojos o apretados de más y objetos que hagan corto. Hoy se reemplaza, no se repara: es más barato.',
 cpu:'Debe caber en el zócalo, y la tarjeta madre debe soportar su voltaje, su BIOS y su chipset. Usa pasta térmica entre CPU y disipador y no lo sobreacelere.',
 ram:'Si falla: limpia y reasienta, deja solo un banco y prueba en otro zócalo. Que quepa en la ranura no significa que sea compatible.',
 gpu:'Sin imagen: reasiéntala o prueba otra ranura. Si cambias una tarjeta PCI/PCIe de ranura, Windows la ve como nueva y pide drivers otra vez.',
 disk:'Fallas intermitentes casi siempre son el cable. Los cables SATA no tienen seguro y se zafan. LED encendido fijo = cable conectado al revés.',
 fan:'Debe girar sin ruidos: rechinar o gruñir indica rodamientos dañados. Deja varios centímetros entre el gabinete y la pared.',
 spk:'Por aquí salen los códigos de pitidos. Algunas PCs recientes ya no traen bocina.',
 bat:'Mantiene la configuración del BIOS (CMOS). Si se agota, se pierden los parámetros del disco: una causa común de "Missing operating system".',
 pwr:'En fuentes ATX va a la tarjeta madre. Si la PC se congela y no apaga, mantenlo presionado 4 segundos y luego revisa el disco con Chkdsk.',
 mon:'Sube brillo y contraste a por lo menos dos tercios antes de diagnosticar. Imagen chueca o temblorosa: interferencia eléctrica o de radio.',
 out:'Usa un probador de contactos para verificar que esté bien cableado y aterrizado; el voltaje debe estar cerca de 120 V.'};

/* ---------- ESCENARIOS ---------- */
const S=[
 {n:'Prende el LED y los ventiladores, pero nada más',steps:[
  {p:'pwr',a:'Enciende la PC y observa',r:'El LED prende y los ventiladores giran, pero la pantalla sigue negra. Es el clásico sistema "muerto": casi cualquier pieza puede ser la culpable.',scr:'black'},
  {p:'psu',t:'mult',a:'Mide las salidas de la fuente con el multímetro',r:'Deben estar dentro de ±5% de su valor. Que el LED prenda no garantiza que la fuente esté bien.'},
  {p:'psu',t:'psu',a:'Cambia la fuente por una "conocida buena"',r:'La fuente es de lo que más falla. Si aun así no arranca, sigue el método bootstrap.'},
  {p:'disk',t:'screw',a:'Bootstrap: con el desarmador desconecta el disco y lo no indispensable',r:'Quedan solo fuente, tarjeta madre, CPU con disipador, RAM y video.'},
  {p:'ram',a:'Deja un solo módulo de RAM y reasiéntalo',r:'Un banco basta para el POST.'},
  {p:'cpu',a:'Revisa la instalación del CPU y, sobre todo, del disipador',r:'Bien asentado y con pasta térmica.'},
  {p:'pwr',a:'Enciende de nuevo',ok:1,r:'¡Arrancó! Vuelve a conectar las piezas una por una, probando después de cada cambio.'}],
  fin:'Si no hubiera arrancado: usa una tarjeta POST para ver dónde se detiene, y cambia video, RAM, CPU y al final la tarjeta madre.'},
 {n:'Pita al encender y no hay imagen',steps:[
  {p:'pwr',a:'Enciende y escucha con atención',beep:'lsss',r:'Se oyó 1 pitido largo y 3 cortos. Los pitidos son errores fatales: ocurren antes de que el video funcione.',scr:'black'},
  {p:'mb',a:'Identifica la marca del BIOS en la tarjeta madre o su manual',r:'Es AMI BIOS. En su tabla, 1 largo + 3 cortos = error de memoria convencional/extendida.'},
  {p:'ram',t:'clean',a:'Retira los módulos y limpia sus contactos con limpiador',r:'La corrosión en los contactos causa muchas fallas; a veces con solo desarmar y armar se "arregla".'},
  {p:'ram',a:'Instala solo el primer banco de memoria',r:'Así descartas módulos o zócalos dañados.'},
  {p:'pwr',a:'Enciende',ok:1,r:'Un pitido corto = POST correcto.'}],
  fin:'Si el código persiste, cambia en orden: memoria, fuente y tarjeta madre. Consulta la tabla de pitidos de tu BIOS abajo.'},
 {n:'Funciona unos minutos y se congela',steps:[
  {p:'pwr',a:'Enciende y espera unos minutos',r:'Se congeló: síntoma clásico de sobrecalentamiento (CPU, tarjeta de video o chipset).',scr:'freeze'},
  {p:'fan',a:'Revisa que los ventiladores giren y no hagan ruido',r:'Este ventilador está lento y rechina: rodamientos fallando.'},
  {p:'fan',t:'fan',a:'Cambia el ventilador por uno nuevo',r:'Ventilador nuevo instalado.'},
  {p:'cpu',t:'air',a:'Sopla el polvo del disipador con aire comprimido',r:'El polvo tapa las aletas y no deja salir el calor.'},
  {p:'cpu',t:'paste',a:'Reasienta el CPU y pon pasta térmica nueva',r:'Sin buena pasta térmica el calor no pasa del procesador al disipador.'},
  {p:'psu',t:'mult',a:'Verifica los voltajes de la fuente (±5%)',r:'Debe tener potencia suficiente para el sistema (300 W o más).'},
  {p:'pwr',a:'Enciende y deja trabajar',ok:1,r:'Estable. Pregúntate también qué cambió antes de que empezara la falla.'}],
  fin:'Deja espacio entre el gabinete y la pared y no tapes las rejillas. En sistemas armados, quizá haga falta un disipador más grande o más ventiladores.'},
 {n:'Se traba y se reinicia sola',steps:[
  {p:'pwr',a:'Enciende y observa',r:'Se reinició sin aviso: clásico problema de fuente. Si la señal Power_Good cae un instante, el sistema se reinicia.',scr:'reboot'},
  {p:'out',t:'tester',a:'Prueba el contacto de pared con el probador',r:'Debe estar bien cableado, aterrizado y cerca de 120 V.'},
  {p:'psu',t:'mult',a:'Mide las salidas de la fuente',r:'Una fuente puede fallar de forma intermitente aunque mida bien un momento.'},
  {p:'psu',t:'psu',a:'Cambia la fuente por una conocida buena (300 W o más)',r:'Con fallas intermitentes, cambiar la fuente es lo más efectivo.'},
  {p:'cpu',t:'paste',a:'Reasienta el CPU y pon pasta térmica nueva',r:'Descarta calor y mal contacto.'},
  {p:'ram',a:'Reasienta la memoria y prueba con un solo banco',r:'Descarta memoria.'},
  {p:'pwr',a:'Enciende',ok:1,r:'Sin reinicios.'}],
  fin:'Si nada de esto funciona, el último paso es cambiar la tarjeta madre.'},
 {n:'Dice "Missing operating system"',steps:[
  {p:'pwr',a:'Enciende y lee la pantalla',r:'El MBR no encontró la firma 55AAh al final del sector de arranque de la partición.',scr:'noos'},
  {p:'bat',t:'bat',a:'Cambia la batería CMOS por una nueva',r:'Una batería muerta borra los parámetros del disco: de las causas más comunes.'},
  {p:'mon',a:'Entra al Setup del BIOS y pon el disco en Auto',r:'Parámetros incorrectos hacen que se lea el sector equivocado.',scr:'bios'},
  {p:'disk',t:'usb',a:'Arranca con el disco de instalación y usa FixMBR / FixBoot',r:'FixMBR recopia el código del MBR sin tocar la tabla de particiones.',scr:'fix'},
  {p:'pwr',a:'Enciende',ok:1,r:'El sistema operativo carga.'}],
  fin:'Si el disco es nuevo, es normal: falta particionarlo, formatearlo e instalar el sistema. Si la tabla de particiones está dañada y necesitas los datos, acude a un especialista en recuperación.'},
 {n:'La imagen se ve revuelta o ilegible',steps:[
  {p:'pwr',a:'Enciende y observa cuándo se arruina la imagen',r:'El POST se veía bien y se arruinó al cargar Windows: es configuración o driver de video.',scr:'garble'},
  {p:'mon',a:'Reinicia y presiona F8: entra en Modo seguro',r:'Usa el modo VGA básico; ahí cambias resolución, frecuencia o driver.',scr:'safe'},
  {p:'mon',t:'cable',a:'Si falla desde que enciende: cambia el cable de video',r:'Si con otro cable y otro monitor sigue igual, el problema es la tarjeta.'},
  {p:'gpu',t:'gpu',a:'Cambia la tarjeta de video por una conocida buena',r:'Si el video es integrado, instala una tarjeta o cambia la tarjeta madre.'},
  {p:'pwr',a:'Enciende',ok:1,r:'Imagen limpia.'}],
  fin:'Imagen chueca o temblorosa es otra cosa: interferencia de motores, aire acondicionado o radios cercanos. Cambia el monitor de contacto o de lugar.'},
 {n:'Errores de memoria intermitentes',steps:[
  {p:'pwr',a:'Enciende y observa',r:'Error de memoria. Si acabas de agregar o cambiar algo, deshazlo primero.',scr:'memfail'},
  {p:'ram',t:'clean',a:'Retira los módulos y limpia sus contactos',r:'Usa limpiador de contactos y luego potenciador para protegerlos.'},
  {p:'mon',a:'En el BIOS deja la memoria en Automático y actualiza el BIOS',r:'Tiempos manuales mal puestos causan errores.',scr:'bios'},
  {p:'ram',t:'ram',a:'Prueba con un módulo de repuesto, en el 2.º o 3.er zócalo',r:'Un módulo o un zócalo también pueden fallar.'},
  {p:'psu',t:'psu',a:'Si sigue: cambia la fuente por una conocida buena',r:'Una fuente marginal también provoca errores de memoria.'},
  {p:'pwr',a:'Enciende',ok:1,r:'Sin errores.'}],
  fin:'Si llegaste aquí y persiste, el último paso es la tarjeta madre.'}
];
const TOOLS2={
 mult:['Multímetro','medir','m','<rect x="8" y="3" width="22" height="32" rx="4" fill="#ffd60a"/><rect x="11" y="6" width="16" height="8" rx="1" fill="#1a2a1a"/><text x="19" y="12.5" font-size="6" fill="#9dffb8" text-anchor="middle">12.0</text><circle cx="19" cy="23" r="5" fill="#222"/><path d="M19 23l3-3" stroke="#fff" stroke-width="1.5"/><circle cx="14" cy="31" r="1.6" fill="#e00"/><circle cx="24" cy="31" r="1.6" fill="#111"/>'],
 tester:['Probador de contacto','medir','m','<rect x="8" y="8" width="22" height="22" rx="5" fill="#f2f2f2"/><rect x="13" y="2" width="3" height="8" fill="#bbb"/><rect x="22" y="2" width="3" height="8" fill="#bbb"/><circle cx="13" cy="21" r="2.5" fill="#ffd60a"/><circle cx="19" cy="21" r="2.5" fill="#ffd60a"/><circle cx="25" cy="21" r="2.5" fill="#444"/>'],
 screw:['Desarmador','desconectar','s','<path d="M6 32l9-9" stroke="#ff2d55" stroke-width="7" stroke-linecap="round"/><path d="M15 23l15-15" stroke="#c9cfd8" stroke-width="3" stroke-linecap="round"/><path d="M28 6l4 4" stroke="#c9cfd8" stroke-width="2"/>'],
 air:['Aire comprimido','limpiar','c','<rect x="10" y="12" width="16" height="24" rx="4" fill="#2563eb"/><rect x="12" y="7" width="12" height="6" rx="2" fill="#93c5fd"/><path d="M24 9h10" stroke="#ff2d55" stroke-width="2"/><rect x="12" y="20" width="12" height="7" fill="#fff" opacity=".85"/>'],
 clean:['Limpiador de contactos','limpiar','c','<rect x="6" y="12" width="13" height="24" rx="3" fill="#30d158"/><rect x="9" y="6" width="7" height="7" rx="1" fill="#e5e7eb"/><path d="M22 34L32 8" stroke="#eee" stroke-width="2"/><ellipse cx="32" cy="7" rx="2.5" ry="3.5" fill="#fff"/><ellipse cx="22" cy="34" rx="2.5" ry="3.5" fill="#fff"/>'],
 paste:['Pasta térmica','aplicar','p','<rect x="4" y="15" width="24" height="9" rx="3" fill="#9aa3ae"/><rect x="27" y="17" width="6" height="5" fill="#d1d5db"/><path d="M33 19.5h3" stroke="#e5e7eb" stroke-width="2"/><rect x="2" y="13" width="3" height="13" rx="1" fill="#7c5cff"/>'],
 usb:['Disco de instalación','reparar','u','<circle cx="19" cy="19" r="15" fill="url(#rgb)"/><circle cx="19" cy="19" r="15" fill="#fff" opacity=".35"/><circle cx="19" cy="19" r="4" fill="#121620"/>'],
 psu:['Fuente nueva','refacción','r','<rect x="3" y="9" width="32" height="22" rx="3" fill="#151821" stroke="#3a4152"/><circle cx="13" cy="20" r="7" fill="none" stroke="#22d3ee" stroke-width="2"/><rect x="22" y="15" width="11" height="9" rx="2" fill="#ffe14d"/>'],
 ram:['RAM de repuesto','refacción','r','<rect x="2" y="13" width="34" height="13" rx="2" fill="#1a1d26" stroke="#3a4152"/><rect x="2" y="9" width="34" height="5" rx="2" fill="url(#rgb)"/><g fill="#475569"><rect x="5" y="16" width="5" height="6"/><rect x="12" y="16" width="5" height="6"/><rect x="21" y="16" width="5" height="6"/><rect x="28" y="16" width="5" height="6"/></g><rect x="2" y="26" width="34" height="2" fill="#d6b24a"/>'],
 gpu:['Tarjeta de video nueva','refacción','r','<rect x="2" y="11" width="34" height="16" rx="3" fill="#1a1d26" stroke="#3a4152"/><circle cx="12" cy="19" r="5.5" fill="none" stroke="#ff2d55" stroke-width="2"/><circle cx="26" cy="19" r="5.5" fill="none" stroke="#22d3ee" stroke-width="2"/><rect x="4" y="27" width="18" height="3" fill="#d6b24a"/>'],
 fan:['Ventilador nuevo','refacción','r','<rect x="5" y="5" width="28" height="28" rx="5" fill="#151821"/><circle cx="19" cy="19" r="11" fill="none" stroke="url(#rgb)" stroke-width="3"/><path d="M19 10q5 4 0 9q-5-5 0-9ZM28 19q-4 5-9 0q5-5 9 0ZM19 28q-5-4 0-9q5 5 0 9ZM10 19q4-5 9 0q-5 5-9 0Z" fill="#64748b"/>'],
 bat:['Batería CR2032','refacción','r','<circle cx="19" cy="19" r="14" fill="#d1d5db" stroke="#30d158" stroke-width="2"/><circle cx="19" cy="19" r="10" fill="none" stroke="#9ca3af"/><text x="19" y="23" font-size="11" text-anchor="middle" fill="#333">+</text>'],
 cable:['Cable de video','refacción','r','<path d="M6 28C6 10 32 30 32 10" fill="none" stroke="#111" stroke-width="4"/><rect x="2" y="27" width="9" height="7" rx="1" fill="#7c5cff"/><rect x="27" y="4" width="9" height="7" rx="1" fill="#7c5cff"/>']};
let sc=-1,i=0,lastBeep=null;
const svg=$('#pc');
const FAN=document.getElementById('fanb');
svg.querySelectorAll('use[href="#fanb"]').forEach(u=>{const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('transform',u.getAttribute('transform'));g.innerHTML=FAN.innerHTML;u.replaceWith(g)});
function clearT(){document.querySelectorAll('.part.target').forEach(x=>x.classList.remove('target'));document.querySelectorAll('.tool.need').forEach(x=>x.classList.remove('need'))}
function anim(id,c){const el=document.getElementById('p-'+id);el.classList.remove('work','no');void el.getBoundingClientRect();el.classList.add(c);setTimeout(()=>el.classList.remove(c),1100)}
function powerOn(ok,scr,beep){clearBoot();svg.classList.remove('solved');svg.classList.add('on');setScr('black');
 if(beep){lastBeep=beep;$('#replay').hidden=false;boot(()=>play(beep),500)}
 if(ok){document.querySelectorAll('.part.gone').forEach(x=>x.classList.remove('gone'));boot(()=>setScr('post'),500);boot(()=>{play('s');setScr('ok')},2000);boot(()=>setScr('splash'),3300);boot(()=>{setScr('desk');svg.classList.add('solved')},6000)}
 else boot(()=>setScr(scr||'black'),700)}
function render(){clearT();const card=$('#card');card.classList.remove('done');
 if(sc<0){$('#bar').style.width='0';$('#snum').textContent='Modo libre';$('#stxt').textContent='Toca cualquier pieza de la PC para conocerla';$('#shint').textContent='O elige una falla arriba, o presiona el botón de encendido para una falla sorpresa.';return}
 const s=S[sc],n=s.steps.length;$('#bar').style.width=(i/n*100)+'%';
 if(i>=n){$('#snum').textContent='Resuelto';$('#stxt').textContent='¡Problema resuelto!';$('#shint').textContent=s.fin;return}
 const st=s.steps[i];$('#snum').textContent=`Paso ${i+1} de ${n}`;$('#stxt').textContent=st.a;$('#shint').textContent=st.t?`Arrastra «${TOOLS2[st.t][0]}» (brilla en amarillo) hasta ${NAME[st.p]}.`:'Haz clic en: '+NAME[st.p]+' (la pieza que brilla).';if(st.t)document.querySelector(`.tool[data-t='${st.t}']`).classList.add('need');
 document.getElementById('p-'+st.p).classList.add('target')}
function pick(k){stop();clearBoot();document.querySelectorAll('.part.gone').forEach(x=>x.classList.remove('gone'));selectT(null);svg.classList.remove('solved');sc=k;i=0;lastBeep=null;$('#replay').hidden=true;svg.classList.remove('on');setScr('off');$('#log').innerHTML='';$('#sres').textContent='';$('#sres').classList.remove('bad');
 document.querySelectorAll('.chip').forEach((c,j)=>c.setAttribute('aria-pressed',j===k));render()}
function done1(st){const s=S[sc];
 if(st.p==='pwr')powerOn(st.ok,st.scr,st.beep);else{clearBoot();svg.classList.remove('on','solved');setScr(st.scr||'off')}
 $('#sres').classList.remove('bad');$('#sres').textContent=st.r;
 const li=document.createElement('li');li.innerHTML='<b></b> ';li.firstChild.textContent=st.a+'.';li.append(st.r);$('#log').append(li);
 i++;render();if(i>=s.steps.length)$('#card').classList.add('done')}
function badMsg(msg,id){if(id)anim(id,'no');$('#sres').classList.add('bad');$('#sres').textContent=msg}
function hit(id){
 if(selT){const t=selT;selectT(null);useTool(t,id);return}
 if(sc<0&&id==='pwr'){const k=Math.floor(Math.random()*S.length);pick(k);hit('pwr');$('#sres').textContent='Falla sorpresa: '+S[k].n+'. '+$('#sres').textContent;return}
 if(sc<0){$('#snum').textContent='Modo libre';$('#stxt').textContent=NAME[id];$('#shint').textContent='';$('#sres').classList.remove('bad');$('#sres').textContent=INFO[id];anim(id,'work');
  if(id==='spk')play('s');return}
 const s=S[sc];if(i>=s.steps.length){anim(id,'work');return}
 const st=s.steps[i];
 if(id!==st.p)return badMsg(`Esa es: ${NAME[id]}. Para este paso necesitas: ${NAME[st.p]}.`,id);
 if(st.t)return badMsg(`Primero arrastra «${TOOLS2[st.t][0]}» de la caja de herramientas hasta ${NAME[st.p]}.`,id);
 anim(id,'work');done1(st)}
/* ---------- HERRAMIENTAS ---------- */
let selT=null,drag=null;
const tray=$('#tray');
tray.innerHTML=Object.entries(TOOLS2).map(([k,t])=>`<button class="tool" data-t="${k}" aria-label="${t[0]}"><svg viewBox="0 0 38 38">${t[3]}</svg>${t[0]}<span class="k">${t[1]}</span></button>`).join('');
function selectT(t){selT=t;document.querySelectorAll('.tool').forEach(b=>b.classList.toggle('sel',b.dataset.t===t));if(t){$('#sres').classList.remove('bad');$('#sres').textContent=`Tienes «${TOOLS2[t][0]}». Ahora toca la pieza donde quieres usarla.`}}
const SVGNS='http://www.w3.org/2000/svg';
function bb(id){return document.getElementById('p-'+id).getBBox()}
function fxAdd(html,ms){const g=document.createElementNS(SVGNS,'g');g.innerHTML=html;$('#fx').append(g);setTimeout(()=>g.remove(),ms||2400);return g}
function badge(id,txt,col){const b=bb(id),x=b.x+b.width/2,y=Math.max(14,b.y-8),w=txt.length*6.6+18;
 fxAdd(`<g class="bdg" style="transform-box:fill-box;transform-origin:center"><rect x="${x-w/2}" y="${y-12}" width="${w}" height="20" rx="10" fill="${col||'#30d158'}"/><text x="${x}" y="${y+2}" text-anchor="middle" style="font:700 11px Inter,sans-serif;fill:#fff">${txt}</text></g>`,2600)}
function sparkle(id){const b=bb(id),cx=b.x+b.width/2,cy=b.y+b.height/2;let h='';for(let k=0;k<10;k++){const a=k/10*6.28,r=30+Math.random()*20;h+=`<path class="pt" d="M${cx} ${cy-4}l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5Z" fill="${['#ffe14d','#22d3ee','#ff2d55','#30d158'][k%4]}" style="--dx:${Math.cos(a)*r}px;--dy:${Math.sin(a)*r}px"/>`}fxAdd(h,1200)}
function dust(id,air){const b=bb(id),cx=b.x+b.width/2,cy=b.y+b.height/2;let h='';
 if(air)h+=`<g><path class="puff" d="M${cx-70} ${cy-6}L${cx} ${cy-26}L${cx} ${cy+14}Z" fill="#bfdbfe" opacity=".7"/><rect x="${cx-96}" y="${cy-14}" width="26" height="16" rx="4" fill="#2563eb"/></g>`;
 else h+=`<g><path d="M${cx+40} ${cy-40}L${cx+6} ${cy-4}" stroke="#eee" stroke-width="3" stroke-linecap="round"><animateTransform attributeName="transform" type="translate" values="0 0;-6 6;0 0;-6 6;0 0" dur=".8s" repeatCount="2"/></path><ellipse cx="${cx+6}" cy="${cy-4}" rx="4" ry="5" fill="#fff"/></g>`;
 for(let k=0;k<18;k++){const a=Math.random()*6.28,r=25+Math.random()*45;h+=`<circle class="pt" cx="${cx+(Math.random()-.5)*b.width*.6}" cy="${cy+(Math.random()-.5)*b.height*.6}" r="${1.5+Math.random()*2.5}" fill="${air?'#a8a29e':'#cbd5e1'}" style="--dx:${Math.cos(a)*r+(air?40:0)}px;--dy:${Math.sin(a)*r}px;animation-delay:${Math.random()*.4}s"/>`}
 fxAdd(h,1800)}
function measure(id,txt){const b=bb(id),cx=b.x+b.width/2,cy=b.y+b.height/2,mx=Math.min(560,cx+90),my=Math.max(40,cy-70);
 fxAdd(`<path class="probe" d="M${mx} ${my+30}C${mx-20} ${cy} ${cx+30} ${cy} ${cx+4} ${cy}" fill="none" stroke="#ff2d55" stroke-width="2.5"/><path class="probe" d="M${mx+20} ${my+30}C${mx} ${cy+20} ${cx+30} ${cy+16} ${cx+4} ${cy+10}" fill="none" stroke="#111" stroke-width="2.5"/><g class="bdg" style="transform-box:fill-box;transform-origin:center"><rect x="${mx-10}" y="${my-24}" width="${txt.length*9.2+26}" height="56" rx="8" fill="#ffd60a"/><rect x="${mx-4}" y="${my-18}" width="${txt.length*9.2+14}" height="22" rx="3" fill="#13261b"/><text x="${mx+3}" y="${my-3}" style="font:18px VT323,monospace;fill:#9dffb8">${txt}</text><text x="${mx+3}" y="${my+22}" style="font:700 10px Inter,sans-serif;fill:#111">MULTÍMETRO</text></g>`,3000)}
function useTool(t,id){const T=TOOLS2[t];
 const go=()=>{const kind=T[2],el=document.getElementById('p-'+id);
  if(kind==='r'){el.classList.remove('in');el.classList.add('out');setTimeout(()=>{el.classList.remove('out');el.classList.add('in');sparkle(id);badge(id,'¡Nueva!');setTimeout(()=>el.classList.remove('in'),800)},650)}
  else if(kind==='c'){dust(id,t==='air');setTimeout(()=>badge(id,'Limpio'),900)}
  else if(kind==='m'){if(t==='tester')badge(id,'Cableado OK · 120 V','#2563eb');else measure(id,id==='psu'?'12.0V 5.0V 3.3V':'0.0V')}
  else if(kind==='p'){const b=bb(id);fxAdd(`<circle class="blob" cx="${b.x+b.width/2}" cy="${b.y+b.height/2}" r="14" fill="#b8bec7" stroke="#fff" stroke-width="1"/>`,1200);setTimeout(()=>{anim(id,'work');badge(id,'Pasta nueva','#7c5cff')},900)}
  else if(kind==='s'){anim(id,'work');setTimeout(()=>el.classList.add('gone'),500);badge(id,'Desconectado','#ff9f0a')}
  else if(kind==='u'){badge(id,'Reparando MBR…','#7c5cff');anim(id,'work')}};
 if(sc<0){go();$('#snum').textContent='Modo libre';$('#stxt').textContent=`${T[0]} → ${NAME[id]}`;$('#sres').classList.remove('bad');$('#sres').textContent='Practica libre. Elige una falla para que la herramienta cuente como paso.';return}
 const s=S[sc];if(i>=s.steps.length)return go();
 const st=s.steps[i];
 if(!st.t)return badMsg(`Este paso no necesita herramienta: solo haz clic en ${NAME[st.p]}.`);
 if(t!==st.t)return badMsg(`«${T[0]}» no sirve para este paso. Necesitas «${TOOLS2[st.t][0]}».`,id);
 if(id!==st.p)return badMsg(`Lleva «${T[0]}» hasta ${NAME[st.p]}, no a ${NAME[id]}.`,id);
 go();setTimeout(()=>done1(st),T[2]==='r'?1300:1000)}
tray.addEventListener('pointerdown',e=>{const it=e.target.closest('.tool');if(!it)return;e.preventDefault();drag={t:it.dataset.t,x0:e.clientX,y0:e.clientY,g:null,el:it}});
window.addEventListener('pointermove',e=>{if(!drag)return;if(!drag.g&&Math.abs(e.clientX-drag.x0)+Math.abs(e.clientY-drag.y0)>6){drag.g=drag.el.cloneNode(true);drag.g.classList.add('ghost');document.body.append(drag.g)}
 if(drag.g){drag.g.style.left=e.clientX+'px';drag.g.style.top=e.clientY+'px';const p=document.elementFromPoint(e.clientX,e.clientY)?.closest('.part');document.querySelectorAll('.part.drop').forEach(x=>x!==p&&x.classList.remove('drop'));if(p){p.classList.add('drop');showTip(p)}else hideTip()}});
window.addEventListener('pointerup',e=>{if(!drag)return;const d=drag;drag=null;document.querySelectorAll('.part.drop').forEach(x=>x.classList.remove('drop'));
 if(!d.g){selectT(selT===d.t?null:d.t);return}
 d.g.remove();hideTip();const p=document.elementFromPoint(e.clientX,e.clientY)?.closest('.part');if(p){selectT(null);useTool(d.t,p.dataset.id)}});
window.addEventListener('pointercancel',()=>{if(drag&&drag.g)drag.g.remove();drag=null});
const CC=['#ff2d55','#ff9f0a','#e11d74','#7c5cff','#2563eb','#0ea5b7','#16a34a'];
$('#chips').innerHTML=S.map((s,k)=>`<button class="chip" style="--c:${CC[k]}" aria-pressed="false" data-k="${k}">${s.n}</button>`).join('');
const tip=$('#tip'),bench=document.querySelector('.bench');
function showTip(p){const r=p.getBoundingClientRect(),b=bench.getBoundingClientRect();tip.textContent=NAME[p.dataset.id];tip.classList.toggle('t',p.classList.contains('target'));let x=r.left+r.width/2-b.left;const half=tip.offsetWidth/2+6;x=Math.max(half,Math.min(b.width-half,x));tip.style.left=x+'px';tip.style.top=Math.max(r.top-b.top,tip.offsetHeight+12)+'px';tip.classList.add('show')}
const hideTip=()=>tip.classList.remove('show');
svg.addEventListener('pointerover',e=>{const p=e.target.closest('.part');if(p)showTip(p);else hideTip()});
svg.addEventListener('pointerleave',hideTip);
svg.addEventListener('focusin',e=>{const p=e.target.closest('.part');if(p)showTip(p)});svg.addEventListener('focusout',hideTip);
svg.addEventListener('pointerup',e=>{const p=e.target.closest('.part');if(p&&e.pointerType!=='mouse'){showTip(p);clearTimeout(window.__tt);window.__tt=setTimeout(hideTip,1500)}});
$('#chips').addEventListener('click',e=>{const c=e.target.closest('.chip');if(c)pick(+c.dataset.k)});
svg.addEventListener('click',e=>{const p=e.target.closest('.part');if(p)hit(p.dataset.id)});
svg.addEventListener('keydown',e=>{const p=e.target.closest('.part');if(p&&(e.key==='Enter'||e.key===' ')){e.preventDefault();hit(p.dataset.id)}});
$('#reset').addEventListener('click',()=>{if(sc<0){stop();clearBoot();svg.classList.remove('on','solved');setScr('off');$('#sres').textContent='';render()}else pick(sc)});
$('#replay').addEventListener('click',()=>{if(lastBeep)play(lastBeep)});
setScr('off');render();

/* ---------- TABLAS Y LISTAS ---------- */
const MSG=[['BIOS ROM checksum error – System halted','El código del BIOS parece corrupto. Hay que reemplazar o reflashear el BIOS.'],['CMOS battery failed','La batería CMOS ya no sirve: cámbiala.'],['CMOS checksum error – Defaults loaded','El CMOS se corrompió y se cargó la configuración por defecto. Puede ser batería débil.'],['HARD DISK INSTALL FAILURE','No encuentra el disco o su controlador. Revisa la instalación; sin discos, pon NONE en el Setup.'],['Hard disk(s) diagnosis fail','Uno o más discos devolvieron error en su diagnóstico.'],['Keyboard error or no keyboard present','No inicializa el teclado: revisa que esté conectado y que no haya teclas presionadas.'],['Keyboard is locked out – Unlock the key','Se presionaron teclas durante la prueba: que nada descanse sobre el teclado.'],['Memory test fail','Error al probar la memoria; enseguida muestra el tipo y la ubicación.'],['Override enabled – Defaults loaded','No pudo arrancar con la configuración actual y cargó valores mínimos estables.'],['Primary master hard disk fail','Error en el disco IDE maestro primario.'],['Floppy disk(s) fail','No encuentra la unidad de disquete; sin disquetera, pon NONE o AUTO en el Setup.']];
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
$('#msgs').innerHTML=MSG.map(m=>`<tr><td>${esc(m[0])}</td><td>${esc(m[1])}</td></tr>`).join('');
const IBM=[['1xx','Tarjeta madre'],['2xx','Memoria RAM'],['3xx','Teclado'],['4xx','Adaptador monocromático (MDA)'],['5xx','Adaptador de color (CGA)'],['6xx','Unidad o controlador de disquete'],['7xx','Coprocesador matemático'],['9xx','Adaptador de impresora paralela'],['11xx','Puerto serial COM1'],['12xx','Puertos seriales COM2–COM4'],['17xx','Disco fijo ST-506/412 y controlador'],['24xx','Video EGA o VGA'],['30xx','Adaptador de red principal'],['86xx','Dispositivo apuntador (mouse) PS/2'],['104xx','Disco ESDI o IDE MCA'],['210xx','Disco fijo SCSI'],['215xx','Unidad de CD-ROM SCSI']];
$('#ibm').innerHTML=IBM.map(m=>`<tr><td>${m[0]}</td><td>${m[1]}</td></tr>`).join('');
const PRE=['Apaga la PC y los periféricos. Desconecta todo lo externo menos teclado y monitor.','Conéctala a un contacto bien aterrizado.','Con teclado y monitor conectados, sube brillo y contraste a por lo menos dos tercios. Sin imagen pero la PC parece funcionar: prueba la tarjeta de video en otra ranura, otra tarjeta u otro monitor.','Saca discos de las unidades para que arranque del disco duro, o mete uno de arranque con diagnósticos.','Enciende y observa fuente, ventiladores y luces. Si nada gira ni prende, puede ser la fuente o la tarjeta madre.','Observa el POST: sin errores suena un pitido y arranca. Anota cualquier mensaje o pitido y búscalo en las tablas.','Confirma que el sistema operativo carga bien.'];
const POSTC=['¿Todos los cables están bien conectados y asegurados?','¿La configuración del Setup es correcta (procesador, memoria, disco)?','Borra la CMOS (jumper de la tarjeta madre) y revisa el Setup de nuevo.','¿Los jumpers e interruptores están bien, sobre todo si cambiaron de fábrica?','¿La fuente tiene el voltaje de entrada correcto (115 V en México)?','¿La fuente está dañada? Prueba una conocida buena.','¿Tarjetas y discos bien instalados? Reasiéntalos.','¿Teclado y mouse conectados? Prueba otros.','¿Hay un disco de arranque particionado y formateado? Prueba arrancar desde USB o CD.','¿El BIOS soporta el disco y sus parámetros están bien?','¿Los módulos de memoria están bien puestos? Reasiéntalos.'];
const ck=(arr,id)=>{$(id).innerHTML=arr.map((t,k)=>`<li><label><input type="checkbox" id="${id.slice(1)}${k}"><span>${t}</span></label></li>`).join('')};
ck(PRE,'#pre');ck(POSTC,'#postchk');
/* ---------- POST EN VIVO ---------- */
const PS=[['Procesador','5','Error del procesador (AMI: 5 pitidos)',0],['ROM BIOS (checksum)','9','Error de checksum de la ROM (AMI: 9 pitidos)',0],['Memoria RAM','lsss','Error de memoria (AMI: 1 largo, 3 cortos)',0],['Video','lssssssss','Error de video (AMI: 1 largo, 8 cortos)',0],['Teclado',null,'Keyboard error or no keyboard present',1],['Discos',null,'HARD DISK INSTALL FAILURE',1]];
let bad=-1,prun=false;
function drawSteps(){$('#psteps').innerHTML=PS.map((p,k)=>(k===4?'<li class="vline">Desde aquí el video ya funciona: los avisos salen en pantalla</li>':'')+`<li><button data-k="${k}" class="${k===bad?'bad':''}"><span class="dot"></span>${p[0]}<small>${p[3]?'mensaje':'pitidos'}</small></button></li>`).join('')}
drawSteps();
$('#psteps').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||prun)return;const k=+b.dataset.k;bad=bad===k?-1:k;drawSteps()});
$('#pclr').addEventListener('click',()=>{if(prun)return;bad=-1;drawSteps()});
const ms=$('#mscr'),po=$('#pout');
$('#prun').addEventListener('click',()=>{if(prun)return;prun=true;drawSteps();stop();ms.innerHTML='<span class="w">POST en curso...</span>\n';po.textContent='Aviso: —';
 const btns=[...document.querySelectorAll('#psteps button')];let k=0;
 const tick=()=>{btns.forEach(b=>b.classList.remove('run'));
  if(k>=PS.length){ms.innerHTML+='\n<span class="w">POST correcto</span>\nBuscando sistema operativo...';play('s');po.textContent='Aviso: 1 pitido corto = todo bien';prun=false;return}
  const b=btns[k],p=PS[k];b.classList.add('run');
  setTimeout(()=>{b.classList.remove('run');
   if(k===bad){b.classList.add('fail');
    if(p[3]){ms.innerHTML+=`<span class="r">${p[2]}</span>\n`;po.textContent='Aviso: mensaje en pantalla (el video ya funciona)'}
    else{ms.innerHTML='<span class="dim">(pantalla negra: el video aún no funciona)</span>';play(patOf(p[1]));po.textContent='Aviso: pitidos → '+p[2]}
    prun=false;return}
   b.classList.add('pass');if(k>=3)ms.innerHTML+=`${p[0]} ........ OK\n`;else if(k===2)ms.innerHTML+='';k++;tick()},700)};
 tick()});

/* ---------- RETO DE PITIDOS ---------- */
const POOL=['ami','award','ph4','ibm'].flatMap(k=>BIOS[k].rows.map(r=>({b:BIOS[k].n,k,r})));
let qcur=null,qok=0,qn=0;
function newQ(){stop();const q=POOL[Math.floor(Math.random()*POOL.length)];qcur=q;const errs=[...new Set(BIOS[q.k].rows.map(r=>r[2]))].filter(e=>e!==q.r[2]);
 const opts=[q.r[2]];while(opts.length<3&&errs.length)opts.push(errs.splice(Math.floor(Math.random()*errs.length),1)[0]);opts.sort(()=>Math.random()-.5);
 $('#qb').textContent='BIOS: '+q.b+'. ¿Qué significa este código?';$('#qr').textContent='';$('#qagain').disabled=false;
 $('#qo').innerHTML=opts.map(o=>`<button data-o="${o.replace(/"/g,'&quot;')}">${o}</button>`).join('');play(patOf(q.r[0],q.r[1]))}
$('#qnew').addEventListener('click',newQ);
$('#qagain').addEventListener('click',()=>qcur&&play(patOf(qcur.r[0],qcur.r[1])));
$('#qo').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;qn++;const right=b.dataset.o===qcur.r[2];if(right)qok++;
 document.querySelectorAll('#qo button').forEach(x=>{x.disabled=true;if(x.dataset.o===qcur.r[2])x.classList.add('ok')});if(!right)b.classList.add('ko');
 $('#qs').textContent=`Aciertos: ${qok} / ${qn}`;$('#qr').textContent=(right?'¡Correcto! ':'Era otra. ')+'Código: '+qcur.r[0]+'. '+(qcur.r[3]||'')});

/* ---------- PROGRESO DE CHECKLISTS ---------- */
['pre','postchk'].forEach(id=>{const ul=document.getElementById(id),upd=()=>{const all=ul.querySelectorAll('input'),n=[...all].filter(x=>x.checked).length;document.getElementById(id+'bar').style.width=(n/all.length*100)+'%';document.getElementById(id+'cnt').textContent=n===all.length?'¡Todo revisado!':`${n} de ${all.length} listos`};ul.addEventListener('change',upd);upd()});

const TOOLS=[['Tarjeta POST','Muestra los códigos checkpoint del puerto 80h; algunas también revisan voltajes.'],['Multímetro digital','Mide las salidas de la fuente: deben estar dentro de ±5%.'],['Probador de contacto','Verifica que el contacto de pared esté bien cableado y aterrizado.'],['Conectores loopback','Regresan la señal de un puerto a sí mismo para probarlo.'],['Sonda lógica','Muestra el estado de una señal digital en un punto del circuito.'],['Probador de memoria','Prueba módulos de RAM fuera del sistema.'],['Termómetro infrarrojo','Mide temperaturas sin tocar, para encontrar piezas que se calientan.'],['Software de diagnóstico','Del fabricante, del sistema operativo o gratuito; más completo que el POST.']];
$('#tools').innerHTML=TOOLS.map(t=>`<div class="box"><h3>${t[0]}</h3><p>${t[1]}</p></div>`).join('');
}
