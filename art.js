// ============================================================
// ARTE DO CALDEIRO — ficha de estilo e debuxos (SVG)
// Estilo: manuscrito medieval con marxinalia (tipo Inkulinati):
// tinta sepia con trazo tremido, cores planas de acuarela,
// vermello e azul de iluminador, ouro vello. Luz frontal, sen sombras.
// ============================================================
const ESTILO = {
  nome: "marxinalia medieval (ref.: morgana.jpg, feita con ChatGPT)",
  paleta: {
    papel: "#efe3c8", papel2: "#e2cfa2", tinta: "#1e1814", tinta2: "#5a4632",
    vermello: "#d9582f", azul: "#2f55a4", verde: "#5d7a3a", verde2: "#9db24e",
    ouro: "#e0a63a", ocre: "#b8864b", rosa: "#d98f86", carne: "#ecc3a4",
    branco: "#f6efdd", gris: "#8a8070", morado: "#6b4a7a", ceo: "#7d9cc4"
  },
  contorno: { cor: "tinta", groso: 2.2, tremor: "feTurbulence + feDisplacementMap escala 2" },
  sombreado: "plano; só algún trazado de liñas paralelas",
  proporcions: "bustos alongados, narices longos, ollos de améndoa mirando de lado"
};
const P = ESTILO.paleta, K = P.tinta;

// filtro de trazo tremido (un só <svg> oculto no documento)
const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<filter id="tr" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="2.2" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="tr2" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="3" xChannelSelector="R" yChannelSelector="G"/></filter>
</defs></svg>`;

const g = (inner, w = 2.7) => `<g filter="url(#tr)" stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round">${inner}</g>`;
const ico = inner => `<svg viewBox="0 0 48 48" aria-hidden="true">${g(inner)}</svg>`;

const ICONS = {
urtiga: `<path d="M24 45 C24 34 23 22 24 6" fill="none"/>
<path d="M24 32 C17 33 10 28 7 20 L10 21 L10 18 L13 20 L14 17 L16 21 L18 19 L19 23 L21 22 C22 26 23 29 24 32Z" fill="${P.verde}"/>
<path d="M24 24 C30 23 37 17 40 9 L37 10 L37 7 L34 10 L33 7 L31 11 L29 9 L28 13 L26 12 C25 16 24 20 24 24Z" fill="${P.verde2}"/>
<path d="M24 14 C21 12 19 8 20 4 C23 6 24 10 24 14Z" fill="${P.verde}"/>
<path d="M14 26 l2 -1 M18 28 l1 -2 M33 15 l-2 -1 M30 18 l-1 -2" stroke-width="1.2"/>`,
allo: `<path d="M24 7 C22 14 11 19 11 30 C11 38 17 42 24 42 C31 42 37 38 37 30 C37 19 26 14 24 7Z" fill="${P.branco}"/>
<path d="M24 14 C19 22 18 32 21 41 M24 14 C29 22 30 32 27 41 M24 14 C14 22 13 33 17 40" fill="none" stroke-width="1.4"/>
<path d="M19 42 l-3 4 M24 42 v4 M29 42 l3 4" fill="none" stroke-width="1.4"/>`,
mel: `<path d="M13 19 H35 L33 23 C38 27 40 33 38 38 C36 43 30 45 24 45 S12 43 10 38 C8 33 10 27 15 23Z" fill="${P.ouro}"/>
<path d="M12 12 H36 L35 19 H13Z" fill="${P.vermello}"/>
<path d="M13 19 H35" fill="none"/><path d="M18 12 l1 7 M24 12 v7 M30 12 l-1 7" stroke-width="1.2" fill="none"/>
<path d="M29 23 C29 28 31 30 31 34 C31 36 28 36 28 34 C28 31 28 27 29 23Z" fill="#e9b84a"/>
<path d="M14 33 C16 39 20 41 24 41" fill="none" stroke-width="1.2"/>`,
auga: `<path d="M19 4 H29 V9 H19Z" fill="${P.ocre}"/>
<path d="M20 9 H28 V17 C35 20 39 26 39 32 C39 40 32 44 24 44 S9 40 9 32 C9 26 13 20 20 17Z" fill="${P.branco}"/>
<path d="M10 30 C15 28 19 32 24 30 S33 28 38 30 C38 39 32 43 24 43 S10 39 10 30Z" fill="${P.ceo}" stroke="none"/>
<path d="M20 9 H28 V17 C35 20 39 26 39 32 C39 40 32 44 24 44 S9 40 9 32 C9 26 13 20 20 17Z" fill="none"/>
<path d="M14 24 C15 22 16 21 18 20" fill="none" stroke="${P.branco}" stroke-width="2"/>
<path d="M33 8 C35 11 36 13 35 15 C34 17 31 17 30 15 C29 13 31 11 33 8Z" fill="${P.ceo}" stroke-width="1.4"/>`,
vela: `<ellipse cx="24" cy="42" rx="14" ry="4" fill="${P.ouro}"/>
<path d="M17 20 H31 V41 H17Z" fill="${P.branco}"/>
<path d="M17 20 C17 25 19 27 20 25 C21 29 23 29 23 24 C25 27 27 26 27 22 C28 24 30 24 31 20" fill="${P.branco}"/>
<path d="M24 20 v-4" fill="none"/>
<path d="M24 4 C29 9 29 14 24 16 C19 14 19 9 24 4Z" fill="#e8862f"/>
<path d="M24 9 C26 11 26 13 24 14 C22 13 22 11 24 9Z" fill="#f4d264" stroke="none"/>`,
xeo: `<path d="M24 5 L40 14 V34 L24 43 L8 34 V14Z" fill="#cfe2ee"/>
<path d="M24 9 V39 M11 16 L37 32 M37 16 L11 32" fill="none" stroke="${P.azul}" stroke-width="2"/>
<path d="M20 12 l4 4 4 -4 M20 36 l4 -4 4 4 M12 21 l5 -1 -2 -5 M36 27 l-5 1 2 5 M36 21 l-5 -1 2 -5 M12 27 l5 1 -2 5" fill="none" stroke="${P.azul}" stroke-width="1.5"/>`,
cogomelo: `<path d="M19 26 C18 33 17 39 15 44 H33 C31 39 30 33 29 26Z" fill="${P.branco}"/>
<path d="M6 27 C6 13 15 7 24 7 S42 13 42 27 C34 29 14 29 6 27Z" fill="${P.vermello}"/>
<circle cx="16" cy="17" r="3" fill="${P.branco}" stroke-width="1.3"/><circle cx="27" cy="13" r="2.5" fill="${P.branco}" stroke-width="1.3"/><circle cx="34" cy="21" r="2.6" fill="${P.branco}" stroke-width="1.3"/><circle cx="24" cy="22" r="2" fill="${P.branco}" stroke-width="1.3"/>
<path d="M21 31 l-1 9 M27 31 l1 9" fill="none" stroke-width="1.1"/>`,
landra: `<path d="M24 16 V8 C26 6 29 6 30 7" fill="none"/>
<path d="M13 27 C13 38 19 44 24 45 C29 44 35 38 35 27Z" fill="#c8913f"/>
<path d="M11 24 C11 17 37 17 37 24 C37 27 32 29 24 29 S11 27 11 24Z" fill="#7a5230"/>
<path d="M15 21 l3 6 M20 19 l3 9 M26 19 l3 9 M32 21 l2 6 M14 25 l20 -4 M14 22 l18 4" fill="none" stroke-width="1"/>
<path d="M18 33 C19 38 21 40 23 41" fill="none" stroke-width="1.2"/>`,
pluma: `<path d="M38 5 C28 8 16 19 13 36 C24 32 35 20 38 5Z" fill="#a9845a"/>
<path d="M38 5 C33 15 25 24 13 36" fill="none" stroke-width="1.6"/>
<path d="M33 10 l-6 1 M30 15 l-8 2 M26 21 l-8 2 M22 27 l-6 2 M35 12 l2 5 M32 17 l3 5 M28 22 l3 5" fill="none" stroke-width="1.1"/>
<path d="M27 12 l-3 4 M21 22 l-3 3" fill="none" stroke="${P.branco}" stroke-width="2"/>
<path d="M13 36 L8 44" fill="none" stroke-width="2"/>`,
sauco: `<path d="M24 44 V30 M24 30 L12 18 M24 30 L36 18 M24 30 L24 14 M24 30 L17 12 M24 30 L31 12" fill="none" stroke="${P.verde}" stroke-width="1.6"/>
${[[12,17],[8,13],[15,12],[36,17],[40,13],[33,12],[24,12],[20,8],[28,8],[17,10],[31,10],[24,6],[11,21],[37,21]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.3" fill="${P.branco}" stroke-width="1.2"/>`).join('')}
<path d="M24 38 C18 36 14 38 12 42 C17 43 21 41 24 38Z" fill="${P.verde}" stroke-width="1.3"/>`,
teia: `${[0,45,90,135].map(a=>`<path d="M24 24 L${24+20*Math.cos(a*Math.PI/180)} ${24+20*Math.sin(a*Math.PI/180)} M24 24 L${24-20*Math.cos(a*Math.PI/180)} ${24-20*Math.sin(a*Math.PI/180)}" fill="none" stroke-width="1.2"/>`).join('')}
${[6,11,16].map(r=>`<path d="${Array.from({length:9},(_,i)=>{const a=i*45*Math.PI/180;return (i?'Q':'M')+(i?`${24+r*.75*Math.cos(a-Math.PI/8)} ${24+r*.75*Math.sin(a-Math.PI/8)} `:'')+`${24+r*Math.cos(a)} ${24+r*Math.sin(a)}`}).join(' ')}" fill="none" stroke-width="1.2"/>`).join('')}
<path d="M33 31 V38" fill="none" stroke-width="1"/><circle cx="33" cy="40" r="3" fill="${K}"/>
<path d="M30 38 l-3 -2 M30 41 l-3 1 M36 38 l3 -2 M36 41 l3 1" fill="none" stroke-width="1"/>`,
sapo: `<path d="M8 40 C4 40 4 36 9 34 M40 40 C44 40 44 36 39 34" fill="${P.verde2}"/>
<path d="M7 33 C7 22 15 17 24 17 S41 22 41 33 C41 40 33 43 24 43 S7 40 7 33Z" fill="${P.verde}"/>
<circle cx="15" cy="17" r="6" fill="${P.verde}"/><circle cx="33" cy="17" r="6" fill="${P.verde}"/>
<circle cx="15" cy="16" r="3.4" fill="#f4d264" stroke-width="1.3"/><circle cx="33" cy="16" r="3.4" fill="#f4d264" stroke-width="1.3"/>
<path d="M14 16 h3 M32 16 h3" stroke-width="2.2"/>
<path d="M13 28 C19 32 29 32 35 28" fill="none"/>
<circle cx="21" cy="37" r="1.2" fill="${K}" stroke="none"/><circle cx="29" cy="36" r="1" fill="${K}" stroke="none"/><circle cx="16" cy="35" r="1" fill="${K}" stroke="none"/>`,
lama: `<path d="M15 9 H33 V13 H15Z" fill="${P.tinta2}"/>
<path d="M16 13 H32 C37 17 39 23 39 30 C39 39 32 44 24 44 S9 39 9 30 C9 23 11 17 16 13Z" fill="#6b5236"/>
<path d="M11 26 C16 24 20 28 25 26 S34 24 38 27" fill="none" stroke="#9c7a52" stroke-width="2"/>
<circle cx="18" cy="34" r="2.4" fill="#8a6a46" stroke-width="1.2"/><circle cx="28" cy="37" r="1.8" fill="#8a6a46" stroke-width="1.2"/><circle cx="30" cy="31" r="1.3" fill="#8a6a46" stroke-width="1.1"/>`,
verme: `<path d="M10 36 C14 25 19 40 25 31 S34 19 38 27" fill="none" stroke-width="11"/>
<path d="M10 36 C14 25 19 40 25 31 S34 19 38 27" fill="none" stroke="${P.rosa}" stroke-width="7"/>
<path d="M13 31 l3 2 M19 35 l3 -1 M25 30 l3 1 M31 23 l3 1 M36 22 l2 3" fill="none" stroke-width="1.2"/>
<circle cx="37" cy="25" r="1" fill="${K}" stroke="none"/>`,
nenufar: `<path d="M24 38 C10 40 4 34 6 30 C8 25 18 25 24 28 C30 25 40 25 42 30 C44 34 38 40 24 38Z" fill="${P.verde}"/>
<path d="M24 38 L24 30" fill="none" stroke-width="1.3"/>
<path d="M24 30 C18 26 15 19 17 13 C21 17 23 23 24 30Z" fill="#e8a7b3"/>
<path d="M24 30 C30 26 33 19 31 13 C27 17 25 23 24 30Z" fill="#e8a7b3"/>
<path d="M24 30 C21 22 22 14 24 8 C26 14 27 22 24 30Z" fill="#f2c4cc"/>
<path d="M24 30 C16 30 11 27 9 22 C15 22 20 25 24 30Z M24 30 C32 30 37 27 39 22 C33 22 28 25 24 30Z" fill="#d98a99"/>
<circle cx="24" cy="28" r="2" fill="#f4d264" stroke-width="1"/>`,
neboa: `<path d="M19 4 H29 V9 H19Z" fill="${P.ocre}"/>
<path d="M20 9 H28 V16 C35 19 39 25 39 31 C39 39 32 44 24 44 S9 39 9 31 C9 25 13 19 20 16Z" fill="#dcd8d0"/>
<path d="M13 28 C16 24 21 26 20 30 C19 33 15 32 16 30 M26 22 C31 20 35 25 32 28 C30 30 27 28 28 26 M17 37 C22 35 30 38 33 35" fill="none" stroke="${P.gris}" stroke-width="1.6"/>
<path d="M14 23 C15 21 16 20 18 19" fill="none" stroke="${P.branco}" stroke-width="2"/>`,
ollo: `<path d="M5 24 C12 13 36 13 43 24 C36 35 12 35 5 24Z" fill="${P.branco}"/>
<path d="M10 20 l4 2 M9 28 l5 -1 M38 19 l-4 3 M39 28 l-4 -1" fill="none" stroke="${P.vermello}" stroke-width="1"/>
<circle cx="24" cy="24" r="8" fill="#c9892f"/>
<path d="M24 17 C26 21 26 27 24 31 C22 27 22 21 24 17Z" fill="${K}"/>
<circle cx="21" cy="21" r="1.6" fill="${P.branco}" stroke="none"/>`
};
Object.assign(ICONS,{
oso:`<path d="M12 34 L34 12" fill="none" stroke-width="7"/><path d="M12 34 L34 12" fill="none" stroke="${P.branco}" stroke-width="3.6"/>
<circle cx="10" cy="31" r="5" fill="${P.branco}"/><circle cx="15" cy="37" r="5" fill="${P.branco}"/><circle cx="31" cy="10" r="5" fill="${P.branco}"/><circle cx="37" cy="15" r="5" fill="${P.branco}"/>
<path d="M18 30 L30 18" fill="none" stroke="${P.branco}" stroke-width="3.4"/><path d="M20 30 l2 -2 M26 24 l2 -2" fill="none" stroke-width="1"/>`,
morcego:`<path d="M24 22 C18 14 10 12 4 16 C8 18 9 22 8 26 C12 24 15 26 16 30 C18 26 21 25 24 26 C27 25 30 26 32 30 C33 26 36 24 40 26 C39 22 40 18 44 16 C38 12 30 14 24 22Z" fill="#3a3340"/>
<path d="M12 18 L14 26 M20 18 L20 26 M36 18 L34 26 M28 18 L28 26" fill="none" stroke="#6b6274" stroke-width="1.2"/>
<ellipse cx="24" cy="24" rx="4" ry="6" fill="#2b2433"/><path d="M21 18 l1 -4 2 3 2 -3 1 4" fill="#2b2433" stroke-width="1.4"/>`,
terra:`<path d="M8 40 C8 30 14 24 24 24 S40 30 40 40Z" fill="#5a4030"/>
<path d="M14 34 l3 -2 M22 30 l2 1 M30 34 l3 -1 M18 38 l2 -1 M27 38 l3 0" fill="none" stroke="#8a6a4a" stroke-width="1.6"/>
<path d="M20 26 V8 M14 14 H26" fill="none" stroke-width="5"/><path d="M20 26 V8 M14 14 H26" fill="none" stroke="#a8a29a" stroke-width="2.4"/>
<path d="M32 26 C32 22 36 20 38 22" fill="none" stroke="${P.verde}" stroke-width="2"/>`,
dente:`<path d="M14 8 C22 6 34 8 36 14 C34 24 28 34 22 44 C20 36 16 24 12 14 C12 11 13 9 14 8Z" fill="${P.branco}"/>
<path d="M17 14 C20 22 21 30 22 38" fill="none" stroke="#b3a68e" stroke-width="1.6"/><path d="M14 8 C22 6 34 8 36 14 C28 12 20 12 14 14Z" fill="#d8cdb8" stroke-width="1.4"/>`,
mandragora:`<path d="M24 22 C16 22 14 30 16 36 C17 40 14 44 11 46 M24 22 C32 22 34 30 32 36 C31 40 34 44 37 46 M20 36 C20 42 22 46 24 46 C26 46 28 42 28 36" fill="#c8a07a"/>
<path d="M17 24 C14 28 15 36 20 38 C24 40 30 38 32 32 C33 26 30 22 24 22 C21 22 18 22 17 24Z" fill="#c8a07a"/>
<circle cx="21" cy="29" r="1.4" fill="${K}" stroke="none"/><circle cx="27" cy="29" r="1.4" fill="${K}" stroke="none"/><ellipse cx="24" cy="34" rx="2.4" ry="3" fill="${K}" stroke="none"/>
<path d="M24 22 C20 14 14 10 8 10 C12 14 16 18 22 22 M24 22 C24 14 26 6 30 2 C30 10 28 16 25 22 M25 22 C30 16 36 14 42 14 C38 18 32 20 26 22" fill="${P.verde}" stroke-width="1.8"/>`
});
const SHOP_ICONS={
reloxo:`<path d="M12 6 H36 M12 42 H36" fill="none" stroke-width="4"/><path d="M15 8 C15 18 22 20 22 24 C22 28 15 30 15 40 H33 C33 30 26 28 26 24 C26 20 33 18 33 8Z" fill="#dcf0f4"/><path d="M18 38 C20 32 28 32 30 38Z M20 14 H28 C27 18 25 20 24 21 C23 20 21 18 20 14Z" fill="${P.ouro}" stroke="none"/>`,
cesto:`<path d="M10 20 C10 4 38 4 38 20" fill="none" stroke-width="4"/><path d="M10 20 C10 4 38 4 38 20" fill="none" stroke="${P.ocre}" stroke-width="2"/><path d="M6 20 H42 L37 42 H11Z" fill="${P.ocre}"/><path d="M8 28 H40 M10 35 H38 M17 20 L18 42 M24 20 V42 M31 20 L30 42" fill="none" stroke-width="1.4"/>`,
campa:`<path d="M24 6 C14 6 12 16 12 24 C12 32 8 34 6 38 H42 C40 34 36 32 36 24 C36 16 34 6 24 6Z" fill="${P.ouro}"/><circle cx="24" cy="42" r="4" fill="${P.ouro}"/><path d="M24 6 V2" fill="none" stroke-width="3"/><path d="M17 14 C16 18 16 24 16 30" fill="none" stroke="#f7d77a" stroke-width="2"/>`,
lente:`<circle cx="20" cy="20" r="13" fill="#dcf0f4" stroke-width="3.5"/><path d="M29 29 L42 42" fill="none" stroke-width="7"/><path d="M29 29 L42 42" fill="none" stroke="${P.ocre}" stroke-width="3.5"/><path d="M13 16 C14 12 17 10 21 10" fill="none" stroke="#fff" stroke-width="2.4"/>`,
espantallo:`<path d="M24 14 V46 M8 22 H40" fill="none" stroke-width="5"/><path d="M24 14 V46 M8 22 H40" fill="none" stroke="${P.ocre}" stroke-width="2.4"/><circle cx="24" cy="12" r="7" fill="#e2c06a"/><path d="M14 6 H34 L30 2 H18Z" fill="#7a5230"/><path d="M14 20 H34 L32 34 H16Z" fill="${P.vermello}"/><circle cx="21" cy="12" r="1.2" fill="${K}" stroke="none"/><circle cx="27" cy="12" r="1.2" fill="${K}" stroke="none"/>`
};
function vineStrip(seed=1){
  const R=rng(seed),lv=[],cols=[P.vermello,P.azul,P.ouro,'#efe3c8'];
  for(let i=0;i<9;i++){const x=30+i*43+R()*10,y=i%2?12:28,c=cols[Math.floor(R()*4)],r=(i%2?160:-20)+R()*30;
    lv.push(i%3===1?`<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0 C-2 -5 -10 -6 -10 -13 C-10 -18 -3 -20 0 -15 C3 -20 10 -18 10 -13 C10 -6 2 -5 0 0Z" fill="${c}" stroke="${K}" stroke-width="1.6"/>`
      :`<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0 L-3 -8 L-10 -10 L-5 -13 L-8 -20 L-2 -16 L0 -24 L2 -16 L8 -20 L5 -13 L10 -10 L3 -8Z" fill="${c}" stroke="${K}" stroke-width="1.5"/>`);}
  const d='M0 20 C40 8 70 32 110 20 C150 8 180 32 220 20 C260 8 290 32 330 20 C360 12 385 24 400 20';
  return `<svg viewBox="0 0 400 40" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g filter="url(#tr)" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" fill="none" stroke="${K}" stroke-width="5"/><path d="${d}" fill="none" stroke="#efe3c8" stroke-width="2"/>${lv.join('')}${[96,262].map(x=>`<rect x="${x-4}" y="16" width="8" height="8" transform="rotate(45 ${x} 20)" fill="${P.vermello}" stroke="${K}" stroke-width="1.4"/>`).join('')}</g></svg>`;
}
const GEST = {
  ferver: `<path d="M10 22 H38 C38 32 32 38 24 38 S10 32 10 22Z" fill="${K}"/>
<ellipse cx="24" cy="22" rx="14" ry="3" fill="${P.verde2}"/>
<circle cx="19" cy="15" r="2" fill="none" stroke-width="1.4"/><circle cx="27" cy="11" r="2.6" fill="none" stroke-width="1.4"/>
<path d="M15 46 C13 42 16 40 17 37 C18 40 20 42 18 46Z M24 46 C21 41 24 38 25 35 C26 38 29 41 26 46Z M32 46 C30 42 33 40 34 37 C35 40 37 42 34 46Z" fill="#e8862f" stroke-width="1.5"/>`,
  machucar: `<path d="M32 4 L22 26" fill="none" stroke-width="7"/><path d="M32 4 L22 26" fill="none" stroke="${P.ocre}" stroke-width="3.5"/>
<path d="M8 24 H40 C40 36 33 42 24 42 S8 36 8 24Z" fill="#a89a86"/>
<ellipse cx="24" cy="24" rx="16" ry="3.4" fill="#7d7262"/>
<path d="M14 44 H34" fill="none" stroke-width="3"/>`,
  conxurar: `<path d="M30 6 C18 6 10 15 10 25 C10 36 19 43 29 43 C22 39 18 32 18 25 C18 17 23 10 30 6Z" fill="${P.ouro}"/>
<path d="M35 16 l2 5 5 0 -4 3 2 5 -5 -3 -5 3 2 -5 -4 -3 5 0Z" fill="#f4d264" stroke-width="1.4"/>
<circle cx="31" cy="34" r="1.5" fill="#f4d264" stroke-width="1"/>`
};

// ---------- persoaxes: animais de marxinalia, de perfil mirando á dereita ----------
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const ROBES=[P.vermello,P.azul,P.vermello,P.azul,P.ouro,P.verde,'#8a3a2a'];
function eyeP(x,y,m,iris){
  if(m==='h')return `<path d="M${x-6} ${y+1} Q${x} ${y-5} ${x+6} ${y+1}" fill="none" stroke-width="2.2"/>`;
  const brow=m==='a'?`<path d="M${x-7} ${y-9} L${x+6} ${y-4}" fill="none" stroke-width="2.6"/>`:'';
  return `${brow}<path d="M${x-7} ${y} Q${x} ${y-6} ${x+7} ${y-1} Q${x} ${y+5} ${x-7} ${y}Z" fill="${iris?iris:P.branco}" stroke-width="1.8"/><circle cx="${x+3}" cy="${y-.5}" r="2.8" fill="${K}" stroke="none"/><path d="M${x-8} ${y-1} Q${x} ${y-8} ${x+8} ${y-2}" fill="none" stroke-width="3"/>`;
}
const SP={
coello:{f:['#e6d3b0','#b9a58a','#a8a29a'],ey:[70,62],hat:null,
  back:c=>`<path d="M60 50 C60 30 66 12 74 8 C78 16 74 36 66 52Z" fill="${c}"/><path d="M63 46 C64 32 68 20 72 14 C74 22 70 34 66 46Z" fill="#e8a7a0" stroke-width="1"/>`,
  head:'M40 94 C34 80 36 62 48 54 C58 47 74 48 84 58 C92 66 92 76 86 80 C80 84 72 84 66 88 C60 94 52 98 40 94Z',
  front:c=>`<path d="M50 54 C44 34 42 14 48 6 C56 12 60 32 60 52Z" fill="${c}"/><path d="M51 48 C48 34 47 20 49 12 C54 20 56 34 56 48Z" fill="#e8a7a0" stroke-width="1"/>
  <path d="M86 67 C90 67 90 72 87 73 C84 73 84 68 86 67Z" fill="${P.rosa}" stroke-width="1.4"/><path d="M84 72 l12 -3 M84 74 l12 2" fill="none" stroke-width="1"/><path d="M46 84 C52 88 58 88 64 86" fill="none" stroke-width="1.2"/>`,
  mouth:{n:'M86 74 C84 78 80 79 77 78',h:'M86 74 C84 81 78 82 74 78',a:'M86 77 C83 74 79 75 76 77'}},
burro:{f:['#9d958e','#7d746c'],ey:[66,63],hat:null,
  back:c=>`<path d="M58 52 C60 36 66 22 74 18 C76 28 70 42 64 52Z" fill="${c}"/><path d="M40 60 C34 66 32 78 36 92 C40 82 42 70 46 62Z" fill="#3f3530"/>`,
  head:'M38 94 C32 78 38 58 52 52 C64 46 78 50 92 64 C100 72 100 84 92 88 C84 92 72 88 64 92 C56 98 46 100 38 94Z',
  front:c=>`<path d="M50 54 C42 40 40 22 46 14 C54 22 58 38 58 52Z" fill="${c}"/><path d="M50 46 C46 36 46 26 48 20 C52 28 54 38 54 46Z" fill="#d8cfc4" stroke-width="1"/>
  <path d="M82 62 C94 66 100 78 95 86 C89 91 80 87 78 80 C76 72 77 66 82 62Z" fill="#d8cfc4"/><ellipse cx="93" cy="76" rx="1.8" ry="2.6" fill="${K}" stroke="none"/><path d="M44 50 C48 44 54 44 56 48" fill="#3f3530" stroke-width="1.4"/>`,
  mouth:{n:'M91 88 C87 90 83 90 80 88',h:'M92 86 C88 92 82 92 78 87',a:'M91 90 C87 87 83 87 80 90'}},
can:{f:['#c08a4e','#e2d2b2','#6e5a48'],ey:[72,62],hat:[64,52],ear:'#7a5230',
  back:()=>'',
  head:'M40 94 C34 80 38 60 52 52 C64 46 78 50 86 60 L96 64 C102 68 100 76 94 77 L82 80 C76 86 68 90 60 92 C54 96 46 98 40 94Z',
  front:c=>`<ellipse cx="97" cy="67" rx="4.2" ry="3.2" fill="${K}" stroke-width="1"/><path d="M52 56 C40 56 36 74 42 86 C50 86 57 72 59 60Z" fill="#7a5230"/><path d="M80 72 l1 0 M84 74 l1 0 M86 70 l1 0" stroke-width="1.6"/>`,
  mouth:{n:'M94 77 C88 80 82 80 78 78',h:'M95 77 C89 85 81 85 76 79 M84 82 C85 88 89 88 89 83',a:'M94 80 C88 76 82 77 78 80'}},
raposo:{f:['#d06a2c','#b0582a'],ey:[72,60],hat:null,
  back:c=>`<path d="M60 52 L66 26 L76 50Z" fill="${c}"/>`,
  head:'M40 94 C34 80 38 62 50 54 C62 46 74 48 82 56 L102 70 C104 72 102 74 100 74 L84 78 C76 84 68 90 60 92 C52 96 46 98 40 94Z',
  front:c=>`<path d="M84 76 L100 74 C96 80 86 85 76 85 C70 85 66 88 62 90 C66 84 74 78 84 76Z" fill="${P.branco}" stroke-width="1.4"/><circle cx="101" cy="72" r="2.6" fill="${K}" stroke="none"/>
  <path d="M50 56 L48 28 L64 50Z" fill="${c}"/><path d="M52 50 L51 36 L59 48Z" fill="#3a2a22" stroke-width="1"/>`,
  mouth:{n:'M96 76 C90 79 84 79 80 78',h:'M96 76 C90 83 82 83 78 79',a:'M96 79 C90 76 84 77 80 80'}},
oca:{f:['#f6efdd'],ey:[68,54],hat:[64,48],only:['cofia',null],
  back:()=>'',
  head:'M46 98 C44 82 46 66 52 56 C58 46 72 44 78 52 C82 58 80 64 76 66 C70 70 66 80 66 98Z',
  front:()=>`<path d="M77 54 L100 61 C101 65 97 68 92 68 L77 66Z" fill="#e0742f"/><path d="M79 61 L96 63" fill="none" stroke-width="1.2"/><path d="M76 52 C78 48 82 48 82 52" fill="#2b2433" stroke-width="1"/>`,
  mouth:{n:'',h:'',a:''}},
porco:{f:['#e2a49a','#d8b0a2'],ey:[72,60],hat:[66,50],
  back:()=>'',
  head:'M38 92 C30 78 34 58 50 50 C64 44 80 48 88 58 C92 62 94 68 94 72 C94 80 88 86 80 88 C72 92 62 94 54 96 C48 98 42 96 38 92Z',
  front:()=>`<path d="M89 61 C98 61 101 76 93 79 C88 79 86 70 89 61Z" fill="${P.rosa}"/><ellipse cx="94" cy="67" rx="1.3" ry="2" fill="${K}" stroke="none"/><ellipse cx="95" cy="73" rx="1.3" ry="2" fill="${K}" stroke="none"/>
  <path d="M54 52 C52 40 58 32 66 30 C66 40 64 48 60 54Z" fill="${P.rosa}"/><path d="M50 80 C52 84 56 86 60 86" fill="none" stroke-width="1"/>`,
  mouth:{n:'M88 84 C84 86 80 86 76 84',h:'M89 82 C85 89 78 89 74 84',a:'M88 87 C84 84 80 84 76 86'}},
oso:{f:['#7a5230','#5a3d2a','#a8845a'],ey:[70,60],hat:[62,48],
  back:c=>`<circle cx="54" cy="50" r="9" fill="${c}"/><circle cx="54" cy="51" r="4.5" fill="#c8a07a" stroke-width="1"/>`,
  head:'M38 94 C30 80 32 60 46 52 C58 44 76 46 86 56 C92 62 98 66 98 72 C98 80 90 84 82 84 C74 88 64 92 56 96 C48 98 42 98 38 94Z',
  front:()=>`<path d="M83 61 C95 63 100 71 96 78 C90 82 82 80 80 74 C78 68 79 64 83 61Z" fill="#c8a07a"/><ellipse cx="96" cy="67" rx="3.6" ry="3" fill="${K}" stroke-width="1"/>`,
  mouth:{n:'M93 79 C88 81 84 80 81 78',h:'M94 78 C89 85 83 84 80 79',a:'M93 81 C88 78 84 78 81 80'}},
cabra:{f:['#e8e0cc','#b8ab98'],ey:[70,62],hat:null,
  back:()=>`<path d="M56 54 C52 40 40 30 28 34 C36 38 44 46 48 58Z" fill="#a89a86"/><path d="M40 36 l3 4 M46 40 l2 4" fill="none" stroke-width="1"/>`,
  head:'M42 94 C36 80 40 62 52 54 C62 48 74 50 84 60 C92 68 96 78 92 84 C86 88 78 86 72 88 C64 92 54 98 42 94Z',
  front:c=>`<path d="M80 86 C77 94 79 102 84 106 C87 97 87 90 85 86Z" fill="${c}"/><path d="M62 58 C54 62 46 63 40 61 C46 55 54 53 62 55Z" fill="${c}"/><ellipse cx="91" cy="77" rx="1.4" ry="2.2" fill="${K}" stroke="none"/>`,
  mouth:{n:'M90 84 C87 86 84 86 82 85',h:'M91 83 C88 88 84 88 81 85',a:'M90 86 C87 84 84 84 82 86'}},
corvo:{f:['#2b2433'],ey:[68,63],hat:[60,42],iris:'#f4d264',
  back:()=>'',
  head:'M40 94 C34 80 38 62 50 54 C60 48 72 48 80 56 C84 60 84 64 82 66 C76 72 70 82 66 96Z',
  front:()=>`<path d="M78 57 C88 58 100 64 108 72 C98 72 88 72 80 72Z" fill="#6b6470"/><path d="M80 66 L100 70" fill="none" stroke-width="1"/><path d="M44 70 C48 66 50 64 54 64 M46 78 C50 74 52 72 56 72" fill="none" stroke="#5c5068" stroke-width="1.4"/>`,
  mouth:{n:'',h:'',a:''}}
};
const HATG={
  beret:c=>`<ellipse cx="60" cy="40" rx="22" ry="8" fill="${c}"/><path d="M60 32 v-5" fill="none" stroke-width="3"/>`,
  palla:()=>`<path d="M46 40 C46 27 74 27 74 40Z" fill="#d9b25a"/><ellipse cx="60" cy="41" rx="30" ry="6" fill="#e2c06a"/><path d="M46 37 H74" fill="none" stroke="${P.vermello}" stroke-width="3"/><path d="M33 41 l5 1 M87 41 l-5 1" fill="none" stroke-width="1"/>`,
  capucha:c=>`<path d="M32 50 C32 28 48 18 62 20 C78 22 86 34 84 48 C72 38 48 36 32 50Z" fill="${c}"/><path d="M40 32 C50 26 66 26 76 32" fill="none" stroke-width="1.2"/>`,
  cofia:()=>`<path d="M40 50 C38 32 50 24 62 24 C74 24 82 32 80 44 C70 38 52 38 40 50Z" fill="${P.branco}"/><path d="M40 50 C36 60 38 70 44 74" fill="none" stroke="${P.branco}" stroke-width="4"/>`,
  bruxa:()=>`<path d="M28 46 C44 40 76 40 94 46 C76 52 44 52 28 46Z" fill="#2b2433"/><path d="M42 44 C48 30 52 14 74 0 C68 16 74 30 80 44 C66 47 54 47 42 44Z" fill="#2b2433"/><path d="M43 41 C55 44 67 44 79 41" fill="none" stroke="${P.morado}" stroke-width="3"/>`,
  coroa:()=>`<path d="M46 42 L48 25 L54 33 L60 21 L66 33 L72 25 L74 42Z" fill="${P.ouro}"/><circle cx="60" cy="37" r="2.6" fill="${P.vermello}" stroke-width="1"/>`
};
function robeSVG(c,o){
  return `<path d="M8 132 C10 106 30 94 60 94 C90 94 110 106 112 132Z" fill="${c}"/>
<path d="M36 98 C44 110 70 112 82 98" fill="none" stroke-width="1.6"/><path d="M28 112 c4 8 4 14 2 20 M92 112 c-4 8 -4 14 -2 20" fill="none" stroke-width="1.2"/>
${o.cape?`<path d="M14 116 C20 100 36 94 60 94 C84 94 100 100 106 116 C92 108 80 112 60 112 C40 112 28 108 14 116Z" fill="${o.cape}"/>`:''}
${o.chain?`<path d="M38 98 C44 118 76 118 82 98" fill="none" stroke="${P.ouro}" stroke-width="4"/><circle cx="60" cy="116" r="6.5" fill="${P.ouro}"/><circle cx="60" cy="116" r="2.5" fill="${P.vermello}" stroke-width="1"/>`:''}
${o.pend?`<path d="M48 98 L60 112 L72 98" fill="none" stroke-width="1.2"/><circle cx="60" cy="114" r="3.4" fill="${o.pend}" stroke-width="1.2"/>`:''}`;
}
function animal(o,mood){
  const S=SP[o.sp],fur=o.fur||S.f[0];
  const hat=o.hat&&HATG[o.hat]&&S.hat?`<g transform="translate(${S.hat[0]-60} ${S.hat[1]-40})">${HATG[o.hat](o.hc)}</g>`:'';
  const m=S.mouth[mood]||S.mouth.n;
  return `<svg viewBox="0 -6 120 136" aria-hidden="true">${g(`
${robeSVG(o.robe,o)}<g transform="translate(60 96) scale(1.12) translate(-60 -96)">${S.back(fur)}
<path d="${S.head}" fill="${fur}"/>
${S.front(fur)}
${eyeP(S.ey[0],S.ey[1],mood,S.iris)}
${m?`<path d="${m}" fill="${mood==='h'&&o.sp==='can'?'#d98f86':'none'}" stroke-width="1.8"/>`:''}
${hat}${o.feather?`<path d="M${S.hat[0]+16} ${S.hat[1]-6} C${S.hat[0]+26} ${S.hat[1]-16} ${S.hat[0]+30} ${S.hat[1]-28} ${S.hat[0]+28} ${S.hat[1]-34} C${S.hat[0]+20} ${S.hat[1]-26} ${S.hat[0]+16} ${S.hat[1]-16} ${S.hat[0]+16} ${S.hat[1]-6}Z" fill="${P.branco}"/>`:''}</g>`)}</svg>`;
}
function villager(seed,mood){
  const R=rng(seed),pk=a=>a[Math.floor(R()*a.length)];
  const sp=pk(['coello','burro','can','raposo','oca','porco','oso','cabra']),S=SP[sp];
  const hats=S.only||[null,'beret','palla','capucha',null];
  return animal({sp,fur:pk(S.f),robe:pk(ROBES),hc:pk(ROBES),hat:S.hat?pk(hats):null,cape:R()<.3?pk(ROBES):null,pend:R()<.25?pk([P.ouro,P.vermello,P.azul]):null},mood);
}
const SPECIAL={
  alcalde:{sp:'porco',robe:P.vermello,hat:'beret',hc:P.azul,chain:1,feather:1},
  grimalda:{sp:'corvo',robe:'#2b2433',hat:'bruxa',cape:P.morado},
  principe:{sp:'coello',fur:'#a8a29a',robe:P.morado,cape:P.vermello,pend:P.ouro}
};
function ghost(mood){
  const m=mood==='h'?`<path d="M52 80 Q60 88 68 80" fill="none" stroke-width="2.4"/>`:mood==='a'?`<ellipse cx="60" cy="84" rx="5" ry="3" fill="${K}"/>`:`<ellipse cx="60" cy="82" rx="5" ry="7" fill="${K}"/>`;
  return `<svg viewBox="0 0 120 130" aria-hidden="true">${g(`
<path d="M18 132 C20 66 32 22 60 22 C88 22 100 66 102 132 C96 124 90 124 84 132 C78 124 70 124 64 132 C58 124 50 124 44 132 C38 124 30 124 24 132Z" fill="${P.branco}" opacity=".95"/>
<path d="M30 70 C34 90 36 110 34 128 M86 70 C84 94 84 112 88 128" fill="none" stroke-width="1.2" opacity=".6"/>
<ellipse cx="48" cy="58" rx="6" ry="${mood==='h'?3:8}" fill="${K}"/><ellipse cx="72" cy="58" rx="6" ry="${mood==='h'?3:8}" fill="${K}"/>${m}`)}</svg>`;
}
function frogPrince(mood){
  return `<svg viewBox="0 0 120 130" aria-hidden="true">${g(`
<path d="M10 132 C12 106 32 92 60 92 C88 92 108 106 110 132Z" fill="${P.morado}"/>
<path d="M44 94 C50 106 70 106 76 94" fill="none" stroke="${P.ouro}" stroke-width="3"/>
<path d="M24 74 C22 52 38 38 60 38 S98 52 96 74 C94 92 78 98 60 98 S26 92 24 74Z" fill="${P.verde}"/>
<circle cx="40" cy="42" r="13" fill="${P.verde}"/><circle cx="80" cy="42" r="13" fill="${P.verde}"/>
<circle cx="40" cy="41" r="8" fill="#f4d264" stroke-width="1.5"/><circle cx="80" cy="41" r="8" fill="#f4d264" stroke-width="1.5"/>
<path d="M35 41 h${mood==='a'?8:10} M75 41 h${mood==='a'?8:10}" stroke-width="3.5"/>
<path d="${mood==='h'?'M34 72 Q60 92 86 72':mood==='a'?'M38 80 Q60 70 82 80':'M34 74 Q60 84 86 74'}" fill="none" stroke-width="2.4"/>
<circle cx="50" cy="62" r="1.6" fill="${K}" stroke="none"/><circle cx="70" cy="62" r="1.6" fill="${K}" stroke="none"/>
<path d="M48 34 L50 18 L56 26 L60 14 L64 26 L70 18 L72 34Z" fill="${P.ouro}"/>`)}</svg>`;
}
function bust(c,mood='n'){
  if(c.t==='v')return villager(c.s,mood);
  if(c.t==='pantasma')return ghost(mood);
  if(c.t==='sapo')return frogPrince(mood);
  return animal(SPECIAL[c.t],mood);
}
function cat(mood='n'){
  const e=mood==='h'?`<path d="M38 40 q5 -4 10 0 M54 40 q5 -4 10 0" fill="none" stroke="#f4d264" stroke-width="2.4"/>`:
   `<path d="M37 40 Q43 34 49 40 Q43 44 37 40Z M53 40 Q59 34 65 40 Q59 44 53 40Z" fill="#f4d264" stroke-width="1.2"/><path d="M43 36.5 v7 M59 36.5 v7" stroke-width="2.2"/>`;
  return `<svg viewBox="0 0 100 110" aria-hidden="true">${g(`
<path d="M70 98 C92 98 98 80 88 72 C84 69 80 72 82 76 C86 82 82 90 70 90" fill="#2b2433"/>
<path d="M26 104 C18 84 24 60 40 56 H62 C78 60 84 84 76 104Z" fill="#2b2433"/>
<path d="M30 46 C26 30 28 22 32 16 L42 26 H60 L70 16 C74 22 76 30 72 46 C70 60 60 64 51 64 S32 60 30 46Z" fill="#2b2433"/>
<path d="M34 22 L40 27 M68 22 L62 27" fill="none" stroke="${P.rosa}" stroke-width="2"/>
${e}
<path d="M49 48 L53 48 L51 51Z" fill="${P.rosa}" stroke-width="1"/>
<path d="M51 51 C50 54 47 55 45 54 M51 51 C52 54 55 55 57 54" fill="none" stroke="${P.gris}" stroke-width="1.2"/>
<path d="M40 50 l-14 -2 M40 53 l-13 3 M62 50 l14 -2 M62 53 l13 3" fill="none" stroke="${P.gris}" stroke-width="1"/>
<path d="M22 26 C36 20 66 20 80 26 C66 31 36 31 22 26Z" fill="${P.morado}"/>
<path d="M34 24 C40 14 44 4 60 -4 C56 8 62 16 68 24 C56 26 44 26 34 24Z" fill="${P.morado}"/>
<path d="M36 22 C46 24 58 24 67 22" fill="none" stroke="${P.ouro}" stroke-width="2.6"/>
<path d="M38 104 v-10 M64 104 v-10" fill="none" stroke="${P.gris}" stroke-width="1"/>`)}</svg>`;
}
function cauldronSVG(){
  return `<svg viewBox="0 0 140 124" aria-hidden="true" style="overflow:visible">
<g id="bubs"><circle class="bub" cx="58" cy="30" r="5" fill="#b5c77a" stroke="${K}" stroke-width="1.6"/><circle class="bub" cx="80" cy="28" r="3.5" fill="#b5c77a" stroke="${K}" stroke-width="1.6"/><circle class="bub" cx="94" cy="34" r="4.5" fill="#b5c77a" stroke="${K}" stroke-width="1.6"/></g>
${g(`<path d="M36 120 L104 104 M36 104 L104 120" fill="none" stroke-width="8"/><path d="M36 120 L104 104 M36 104 L104 120" fill="none" stroke="${P.ocre}" stroke-width="4"/>
<path d="M50 112 C44 100 52 94 54 84 C58 92 60 84 64 76 C70 88 76 92 74 80 C82 90 90 98 84 112Z" fill="#e8862f" stroke-width="2"/>
<path d="M58 110 C56 102 62 98 63 92 C66 98 70 100 72 94 C76 100 78 106 76 110Z" fill="#f4d264" stroke="none"/>
<path d="M28 96 L18 122 M112 96 L122 122" fill="none" stroke-width="6"/>
<path d="M14 40 C6 40 4 52 12 56 M126 40 C134 40 136 52 128 56" fill="none" stroke="#8f8a96" stroke-width="5"/>
<path d="M12 42 C8 88 38 106 70 106 S132 88 128 42 C108 52 32 52 12 42Z" fill="#26222b"/>
<path d="M24 58 C26 80 38 94 56 100" fill="none" stroke="#5c5466" stroke-width="3"/>
<ellipse id="liq" cx="70" cy="42" rx="56" ry="9" fill="${P.verde2}"/>
<ellipse cx="70" cy="40" rx="62" ry="10" fill="none" stroke-width="6"/>`)}
</svg>`;
}
// ---------- pequenas pezas de interface ----------
const coinSVG=()=>ico(`<circle cx="24" cy="24" r="17" fill="${P.ouro}"/><circle cx="24" cy="24" r="11" fill="none" stroke-width="1.4"/><path d="M24 16 v16 M19 20 h10" fill="none" stroke-width="1.6"/>`);
const moonSVG=()=>ico(`<path d="M31 6 C19 6 10 15 10 25 C10 36 19 43 30 43 C22 39 18 32 18 25 C18 17 23 10 31 6Z" fill="${P.ouro}"/><circle cx="36" cy="14" r="1.6" fill="${P.ouro}" stroke-width="1"/>`);
const lockSVG=()=>ico(`<path d="M15 22 V16 C15 8 33 8 33 16 V22" fill="none" stroke-width="3.5"/><rect x="10" y="22" width="28" height="20" rx="3" fill="${P.ouro}"/><path d="M24 29 v6" fill="none" stroke-width="3"/>`);
const bookSVG=()=>ico(`<path d="M8 10 C16 8 22 10 24 13 C26 10 32 8 40 10 V40 C32 38 26 40 24 42 C22 40 16 38 8 40Z" fill="${P.vermello}"/><path d="M24 13 V42" fill="none"/><path d="M12 16 h8 M12 21 h8 M28 16 h8 M28 21 h8" fill="none" stroke="${P.papel}" stroke-width="1.6"/>`);
const medal=c=>ico(`<path d="M16 4 L24 18 L32 4" fill="none" stroke="${P.vermello}" stroke-width="5"/><circle cx="24" cy="30" r="13" fill="${c}"/><path d="M24 22 l2.4 5 5.4.6 -4 3.6 1.2 5.4 -5 -2.8 -5 2.8 1.2 -5.4 -4 -3.6 5.4 -.6Z" fill="${P.papel}" stroke-width="1.2"/>`);
