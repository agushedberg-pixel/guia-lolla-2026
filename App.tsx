import { useMemo, useState, useEffect } from "react";

const tabs = [
  { id: 0, label: "📅 Horarios" },
  { id: 1, label: "🗺️ Mapa & Ruta" },
  { id: 2, label: "📵 Sin Señal" },
  { id: 3, label: "✅ Salida & Lista" },
];

// ═══════════════════════════════════════
// RUTA RECOMENDADA - HORARIOS CLAVE
// ═══════════════════════════════════════
const rutaRecomendada = [
  {
    time: "15:45",
    artist: "LANY",
    stage: "Alternative",
    stageColor: "#e65100",
    note: "★ ENTRADA: Llegar juntos por Matta. No separarse.",
    highlight: true,
  },
  {
    time: "18:00",
    artist: "RUEL",
    stage: "Cenco Malls",
    stageColor: "#e91e8c",
    note: "Moverse en grupo desde Alternative (8 min caminata).",
    highlight: true,
  },
  {
    time: "19:00",
    artist: "Horsegirl",
    stage: "Perry's",
    stageColor: "#6a1b9a",
    note: "Cruzar juntos hacia el Arena (7 min).",
    highlight: true,
  },
  {
    time: "20:00",
    artist: "DOECHII",
    stage: "Cenco Malls",
    stageColor: "#e91e8c",
    note: "Volver al escenario principal. Show masivo.",
    highlight: true,
  },
  {
    time: "21:30",
    artist: "BEN BÖHMER",
    stage: "Perry's",
    stageColor: "#6a1b9a",
    note: "Ruta recomendada: cruce directo, sin desvíos.",
    highlight: true,
  },
  {
    time: "22:15",
    artist: "SABRINA CARPENTER",
    stage: "Cenco Malls",
    stageColor: "#e91e8c",
    note: "★ CIERRE: Último tramo juntos. Salir 23:35.",
    highlight: true,
  },
];

// ═══════════════════════════════════════
// HORARIOS COMPLETOS
// ═══════════════════════════════════════
const horariosCompletos = [
  { time: "13:45", artist: "DRACMA", stage: "Banco Chile", stageColor: "#1565c0" },
  { time: "14:00", artist: "CLEAVER", stage: "Alternative", stageColor: "#e65100" },
  { time: "14:00", artist: "BENJA VALENCIA", stage: "Perry's", stageColor: "#6a1b9a" },
  { time: "14:30", artist: "THE WARNING", stage: "Cenco Malls", stageColor: "#e91e8c" },
  { time: "15:00", artist: "BAD NERVES", stage: "Banco Chile", stageColor: "#1565c0" },
  { time: "15:00", artist: "BRYARTZ", stage: "Perry's", stageColor: "#6a1b9a" },
  { time: "15:00", artist: "LOS MACHINGA", stage: "Kidzapalooza", stageColor: "#f9a825" },
  { time: "16:00", artist: "GEPE", stage: "Cenco Malls", stageColor: "#e91e8c" },
  { time: "16:00", artist: "★ LANY", stage: "Alternative", stageColor: "#e65100", highlight: true },
  { time: "16:00", artist: "SASKE", stage: "Perry's", stageColor: "#6a1b9a" },
  { time: "16:00", artist: "CONSEQUENCE OF ENERGY", stage: "Lotus", stageColor: "#1b7a3a" },
  { time: "16:00", artist: "DESPERTANDO LAS NEURONAS", stage: "Kidzapalooza", stageColor: "#f9a825" },
  { time: "17:00", artist: "AIRBAG", stage: "Banco Chile", stageColor: "#1565c0" },
  { time: "17:00", artist: "3BALLMTY", stage: "Perry's", stageColor: "#6a1b9a" },
  { time: "18:00", artist: "★ RUEL", stage: "Cenco Malls", stageColor: "#e91e8c", highlight: true },
  { time: "18:00", artist: "VIAGRA BOYS", stage: "Alternative", stageColor: "#e65100" },
  { time: "18:00", artist: "SIX SEX", stage: "Perry's", stageColor: "#6a1b9a" },
  { time: "18:00", artist: "DRINK THE SEA", stage: "Lotus", stageColor: "#1b7a3a" },
  { time: "18:00", artist: "31 MINUTOS", stage: "Kidzapalooza", stageColor: "#f9a825" },
  { time: "19:00", artist: "INTERPOL", stage: "Banco Chile", stageColor: "#1565c0" },
  { time: "19:00", artist: "★ HORSEGIRL", stage: "Perry's", stageColor: "#6a1b9a", highlight: true },
  { time: "19:00", artist: "AMIGO DE ARTISTAS", stage: "Lotus", stageColor: "#1b7a3a" },
  { time: "20:00", artist: "🔥 DOECHII", stage: "Cenco Malls", stageColor: "#e91e8c", highlight: true },
  { time: "20:00", artist: "MEN I TRUST", stage: "Alternative", stageColor: "#e65100" },
  { time: "20:00", artist: "BUNT.", stage: "Perry's", stageColor: "#6a1b9a" },
  { time: "21:00", artist: "DEFTONES", stage: "Banco Chile", stageColor: "#1565c0" },
  { time: "21:00", artist: "THE LA PLANTA", stage: "Lotus", stageColor: "#1b7a3a" },
  { time: "21:30", artist: "🔥 BEN BÖHMER", stage: "Perry's", stageColor: "#6a1b9a", highlight: true },
  { time: "22:15", artist: "⭐ SABRINA CARPENTER", stage: "Cenco Malls", stageColor: "#e91e8c", highlight: true },
  { time: "22:15", artist: "TOM MORELLO", stage: "Alternative", stageColor: "#e65100" },
  { time: "22:15", artist: "GONDWANA", stage: "Lotus", stageColor: "#1b7a3a" },
  { time: "23:15", artist: "YOUNG MOSTER", stage: "Banco Chile", stageColor: "#1565c0" },
  { time: "23:15", artist: "KYGO", stage: "Perry's", stageColor: "#6a1b9a" },
];

const checklistGroups = [
  {
    title: "Esta semana",
    color: "#6a1b9a",
    items: [
      { id: "cashless", icon: "💳", text: "Cargar saldo Cashless", sub: "$25.000–35.000 por persona · en Ticketmaster" },
      { id: "playlist", icon: "🎵", text: "Escuchar playlist Hedberg", sub: "Doechii + Sabrina obligatorio" },
      { id: "mapa", icon: "📱", text: "Screenshot del mapa y guía", sub: "Para usarla sin internet" },
      { id: "encuentro", icon: "🤝", text: "Acordar punto de encuentro", sub: "M1 Matta · 16:00 · 19:40 · 22:05" },
      { id: "powerbank", icon: "🔋", text: "Cargar powerbank completo", sub: "Máx 20.000 mAh · batería fija" },
    ],
  },
  {
    title: "Viernes — antes de salir",
    color: "#c47d00",
    items: [
      { id: "bloqueador", icon: "🧴", text: "Bloqueador solar SPF 50+", sub: "29°C en la tarde" },
      { id: "zapatillas", icon: "👟", text: "Zapatillas cómodas", sub: "Caminarán 4–6 km" },
      { id: "chaqueta", icon: "🧥", text: "Chaqueta en la mochila", sub: "Baja a 15°C después de las 22:00" },
      { id: "botella", icon: "💧", text: "Botella reutilizable vacía 500cc", sub: "Agua gratis en todo el recinto" },
      { id: "pulsera", icon: "💎", text: "Pulsera Cashless puesta y cargada", sub: "Verificar saldo antes de entrar" },
      { id: "ticket", icon: "📱", text: "Ticket descargado sin internet", sub: "Screenshot del QR" },
      { id: "carnet", icon: "🪪", text: "Carnet de identidad", sub: "Para Budgarden +18" },
      { id: "muneca", icon: "🖊️", text: "Número en la muñeca con plumón", sub: "Plan sin señal" },
    ],
  },
  {
    title: "En el festival",
    color: "#1b7a3a",
    items: [
      { id: "store", icon: "🛍️", text: "Lolla Store antes de las 18:00", sub: "Merch se acaba rápido" },
      { id: "foto", icon: "📸", text: "Foto grupal Hedberg antes de las 18:00", sub: "Con luz natural" },
      { id: "cena", icon: "🍔", text: "Cenar entre 19:30–19:45", sub: "Antes de Doechii" },
      { id: "sabrina", icon: "🌟", text: "Juntarse 23:25 en Sabrina", sub: "Para salir juntos por Tupper" },
    ],
  },
];

const mapSvg = `
<svg viewBox="0 0 500 300" xmlns="http://www.w3.org/2000/svg" style="width:100%;display:block;padding:4px 8px 8px">
  <rect x="0" y="0" width="500" height="300" fill="#cfd8dc"/>
  <rect x="4" y="0" width="500" height="14" fill="#b0bec5"/>
  <rect x="4" y="284" width="492" height="16" fill="#b0bec5"/>
  <rect x="4" y="0" width="14" height="300" fill="#b0bec5"/>
  <rect x="482" y="0" width="18" height="300" fill="#b0bec5"/>
  <text x="250" y="10" text-anchor="middle" fill="#78909c" font-size="7" font-family="DM Sans" letter-spacing="2">AV. OBANCRE (NORTE)</text>
  <text x="250" y="296" text-anchor="middle" fill="#78909c" font-size="7" font-family="DM Sans">AUTOPISTA CENTRAL</text>
  <text x="11" y="155" text-anchor="middle" fill="#78909c" font-size="6" font-family="DM Sans" transform="rotate(-90,11,155)">AV. SALCEDO</text>
  <text x="489" y="155" text-anchor="middle" fill="#78909c" font-size="6" font-family="DM Sans" transform="rotate(90,489,155)">AV. TUPPER</text>
  <polygon points="18,14 482,14 482,284 430,290 70,290 18,284" fill="#a5d6a7"/>
  <ellipse cx="200" cy="200" rx="130" ry="70" fill="#81c784" opacity=".4"/>
  <g fill="#4caf50" opacity=".7">
    <circle cx="32" cy="28" r="7"/><circle cx="46" cy="42" r="5"/><circle cx="38" cy="22" r="5"/>
    <circle cx="456" cy="28" r="7"/><circle cx="466" cy="42" r="5"/><circle cx="448" cy="22" r="5"/>
    <circle cx="32" cy="238" r="7"/><circle cx="44" cy="254" r="5"/>
    <circle cx="456" cy="235" r="6"/><circle cx="444" cy="250" r="5"/>
    <circle cx="95" cy="263" r="5"/><circle cx="185" cy="268" r="4"/>
    <circle cx="295" cy="268" r="5"/><circle cx="385" cy="260" r="6"/>
  </g>
  <polygon points="22,18 185,18 185,105 130,122 22,105" fill="#fff9c4" stroke="#f9c800" stroke-width="1.5"/>
  <text x="100" y="54" text-anchor="middle" fill="#c47d00" font-size="9" font-weight="800" font-family="DM Sans">LOLLA</text>
  <text x="100" y="66" text-anchor="middle" fill="#c47d00" font-size="9" font-weight="800" font-family="DM Sans">LOUNGE</text>
  <text x="100" y="30" text-anchor="middle" fill="#6d5a00" font-size="7" font-family="DM Sans">Pariugs Chile</text>
  <rect x="192" y="44" width="100" height="54" rx="7" fill="#e91e8c" stroke="#ad1457" stroke-width="1.5"/>
  <text x="242" y="66" text-anchor="middle" fill="#fff" font-size="10" font-weight="800" font-family="DM Sans">CENCO</text>
  <text x="242" y="78" text-anchor="middle" fill="#fff" font-size="10" font-weight="800" font-family="DM Sans">MALLS</text>
  <text x="242" y="89" text-anchor="middle" fill="rgba(255,255,255,.8)" font-size="7" font-family="DM Sans">★ SABRINA · DOECHII · RUEL</text>
  <circle cx="320" cy="76" r="30" fill="#e3f2fd" stroke="#90caf9" stroke-width="1.5"/>
  <text x="320" y="72" text-anchor="middle" fill="#1565c0" font-size="8" font-weight="700" font-family="DM Sans">PANDY'S</text>
  <text x="320" y="83" text-anchor="middle" fill="#5c85c9" font-size="7" font-family="DM Sans">dome</text>
  <rect x="360" y="38" width="100" height="54" rx="7" fill="#1565c0" stroke="#0d47a1" stroke-width="1.5"/>
  <text x="410" y="60" text-anchor="middle" fill="#fff" font-size="9" font-weight="800" font-family="DM Sans">BANCO DE</text>
  <text x="410" y="72" text-anchor="middle" fill="#fff" font-size="9" font-weight="800" font-family="DM Sans">CHILE</text>
  <text x="410" y="84" text-anchor="middle" fill="rgba(255,255,255,.8)" font-size="7" font-family="DM Sans">Deftones · Interpol</text>
  <rect x="360" y="112" width="106" height="54" rx="7" fill="#6a1b9a" stroke="#4a148c" stroke-width="1.5"/>
  <text x="413" y="135" text-anchor="middle" fill="#fff" font-size="11" font-weight="800" font-family="DM Sans">PERRY'S</text>
  <text x="413" y="147" text-anchor="middle" fill="rgba(255,255,255,.8)" font-size="7" font-family="DM Sans">BEN BÖHMER · KYGO</text>
  <text x="413" y="158" text-anchor="middle" fill="rgba(255,255,255,.6)" font-size="7" font-family="DM Sans">Horsegirl · Bunt.</text>
  <rect x="22" y="110" width="98" height="50" rx="7" fill="#e65100" stroke="#bf360c" stroke-width="1.5"/>
  <text x="71" y="131" text-anchor="middle" fill="#fff" font-size="9" font-weight="800" font-family="DM Sans">ALTERNATIVE</text>
  <text x="71" y="143" text-anchor="middle" fill="rgba(255,255,255,.8)" font-size="7" font-family="DM Sans">LANY · Men I Trust</text>
  <text x="71" y="153" text-anchor="middle" fill="rgba(255,255,255,.6)" font-size="7" font-family="DM Sans">Viagra Boys</text>
  <rect x="188" y="180" width="100" height="42" rx="7" fill="#1b7a3a" stroke="#1b5e20" stroke-width="1.5"/>
  <text x="238" y="198" text-anchor="middle" fill="#fff" font-size="11" font-weight="800" font-family="DM Sans">LOTUS</text>
  <text x="238" y="211" text-anchor="middle" fill="rgba(255,255,255,.8)" font-size="7" font-family="DM Sans">Gondwana · Consequence · La Planta</text>
  <rect x="22" y="180" width="100" height="42" rx="7" fill="#f9a825" stroke="#f57f17" stroke-width="1.5"/>
  <text x="72" y="198" text-anchor="middle" fill="#fff" font-size="9" font-weight="800" font-family="DM Sans">KIDZAPALOOZA</text>
  <text x="72" y="210" text-anchor="middle" fill="rgba(255,255,255,.8)" font-size="7" font-family="DM Sans">31 Minutos · Los Machinga</text>
  <rect x="260" y="172" width="82" height="22" rx="5" fill="#fff8e1" stroke="#f9a825" stroke-width="1"/>
  <text x="301" y="186" text-anchor="middle" fill="#c47d00" font-size="8" font-family="DM Sans">Food Garden</text>
  <rect x="158" y="234" width="78" height="20" rx="5" fill="#ffebee" stroke="#e57373" stroke-width="1"/>
  <text x="197" y="247" text-anchor="middle" fill="#c62828" font-size="8" font-family="DM Sans">Budgarden +18</text>
  <rect x="290" y="112" width="62" height="20" rx="5" fill="#f3e8ff" stroke="#9c27b0" stroke-width="1"/>
  <text x="321" y="125" text-anchor="middle" fill="#6a1b9a" font-size="8" font-family="DM Sans">Lolla Store</text>
  <rect x="124" y="115" width="24" height="15" rx="4" fill="#e3f2fd" stroke="#1565c0" stroke-width="1"/>
  <text x="136" y="125" text-anchor="middle" fill="#1565c0" font-size="8" font-weight="800" font-family="DM Sans">WC</text>
  <rect x="190" y="100" width="24" height="15" rx="4" fill="#e3f2fd" stroke="#1565c0" stroke-width="1"/>
  <text x="202" y="110" text-anchor="middle" fill="#1565c0" font-size="8" font-weight="800" font-family="DM Sans">WC</text>
  <rect x="345" y="100" width="24" height="15" rx="4" fill="#e3f2fd" stroke="#1565c0" stroke-width="1"/>
  <text x="357" y="110" text-anchor="middle" fill="#1565c0" font-size="8" font-weight="800" font-family="DM Sans">WC</text>
  <rect x="248" y="152" width="24" height="15" rx="4" fill="#e3f2fd" stroke="#1565c0" stroke-width="1"/>
  <text x="260" y="162" text-anchor="middle" fill="#1565c0" font-size="8" font-weight="800" font-family="DM Sans">WC</text>
  <rect x="349" y="195" width="24" height="15" rx="4" fill="#e3f2fd" stroke="#1565c0" stroke-width="1"/>
  <text x="361" y="205" text-anchor="middle" fill="#1565c0" font-size="8" font-weight="800" font-family="DM Sans">WC</text>
  <rect x="100" y="246" width="24" height="15" rx="4" fill="#e3f2fd" stroke="#1565c0" stroke-width="1"/>
  <text x="112" y="256" text-anchor="middle" fill="#1565c0" font-size="8" font-weight="800" font-family="DM Sans">WC</text>
  <rect x="280" y="248" width="24" height="15" rx="4" fill="#e3f2fd" stroke="#1565c0" stroke-width="1"/>
  <text x="292" y="258" text-anchor="middle" fill="#1565c0" font-size="8" font-weight="800" font-family="DM Sans">WC</text>
  <circle cx="160" cy="164" r="9" fill="#fff" stroke="#e53935" stroke-width="1.5"/>
  <text x="160" y="168" text-anchor="middle" fill="#e53935" font-size="11" font-weight="800" font-family="DM Sans">+</text>
  <circle cx="340" cy="164" r="9" fill="#fff" stroke="#e53935" stroke-width="1.5"/>
  <text x="340" y="168" text-anchor="middle" fill="#e53935" font-size="11" font-weight="800" font-family="DM Sans">+</text>
  <circle cx="244" cy="244" r="9" fill="#fff" stroke="#e53935" stroke-width="1.5"/>
  <text x="244" y="248" text-anchor="middle" fill="#e53935" font-size="11" font-weight="800" font-family="DM Sans">+</text>
  <circle cx="152" cy="144" r="7" fill="#e3f2fd" stroke="#039be5" stroke-width="1"/>
  <text x="152" y="148" text-anchor="middle" fill="#039be5" font-size="9" font-family="DM Sans">💧</text>
  <circle cx="88" cy="164" r="7" fill="#e3f2fd" stroke="#039be5" stroke-width="1"/>
  <text x="88" y="168" text-anchor="middle" fill="#039be5" font-size="9" font-family="DM Sans">💧</text>
  <circle cx="385" cy="228" r="7" fill="#e3f2fd" stroke="#039be5" stroke-width="1"/>
  <text x="385" y="232" text-anchor="middle" fill="#039be5" font-size="9" font-family="DM Sans">💧</text>
  <circle cx="430" cy="264" r="14" fill="#f9c800" stroke="#e6b800" stroke-width="1.5"/>
  <text x="430" y="268" text-anchor="middle" fill="#000" font-size="9" font-weight="800" font-family="DM Sans">M1</text>
  <text x="430" y="280" text-anchor="middle" fill="#c47d00" font-size="7" font-family="DM Sans">MATTA</text>
  <circle cx="321" cy="116" r="14" fill="#f9c800" stroke="#e6b800" stroke-width="1.5"/>
  <text x="321" y="120" text-anchor="middle" fill="#000" font-size="9" font-weight="800" font-family="DM Sans">M2</text>
  <text x="321" y="133" text-anchor="middle" fill="#c47d00" font-size="7" font-family="DM Sans">L.STORE</text>
  <circle cx="55" cy="264" r="14" fill="#f9c800" stroke="#e6b800" stroke-width="1.5"/>
  <text x="55" y="268" text-anchor="middle" fill="#000" font-size="9" font-weight="800" font-family="DM Sans">M3</text>
  <text x="55" y="280" text-anchor="middle" fill="#c47d00" font-size="7" font-family="DM Sans">RONDIZ.</text>
  <rect x="20" y="264" width="74" height="18" rx="5" fill="#fffde7" stroke="#f9c800" stroke-width="1.5"/>
  <circle cx="20" cy="273" r="7" fill="#e53935"/>
  <text x="62" y="276" text-anchor="middle" fill="#6d5a00" font-size="8" font-weight="800" font-family="DM Sans">RONDIZZONI</text>
  <rect x="395" y="264" width="65" height="18" rx="5" fill="#fffde7" stroke="#f9c800" stroke-width="1.5"/>
  <circle cx="395" y="273" r="7" fill="#e53935"/>
  <text x="432" y="276" text-anchor="middle" fill="#6d5a00" font-size="8" font-weight="800" font-family="DM Sans">MATTA</text>
  <rect x="483" y="106" width="17" height="64" rx="5" fill="#fffde7" stroke="#f9c800" stroke-width="1.5"/>
  <text x="491" y="142" text-anchor="middle" fill="#6d5a00" font-size="7" font-weight="800" font-family="DM Sans" transform="rotate(90,491,142)">TUPPER</text>
  <rect x="394" y="244" width="54" height="13" rx="3" fill="#fff" stroke="rgba(0,0,0,.15)" stroke-width="1"/>
  <text x="421" y="253" text-anchor="middle" fill="#5f5f5f" font-size="6" font-family="DM Sans">Lost&amp;Found · Will Call</text>
  <circle cx="468" cy="282" r="8" fill="#e53935"/>
  <text x="468" y="286" text-anchor="middle" fill="#fff" font-size="7" font-weight="800" font-family="DM Sans">M</text>
  <text x="468" y="296" text-anchor="middle" fill="#78909c" font-size="6" font-family="DM Sans">METRO</text>
  <g transform="translate(460,32)">
    <circle cx="0" cy="0" r="13" fill="#fff" stroke="rgba(0,0,0,.1)" stroke-width="1"/>
    <text x="0" y="-3" text-anchor="middle" fill="#000" font-size="8" font-weight="800" font-family="DM Sans">N</text>
    <text x="0" y="9" text-anchor="middle" fill="#888" font-size="6" font-family="DM Sans">S</text>
    <text x="-8" y="3" text-anchor="middle" fill="#888" font-size="6" font-family="DM Sans">O</text>
    <text x="8" y="3" text-anchor="middle" fill="#888" font-size="6" font-family="DM Sans">E</text>
  </g>
  <path d="M426,258 Q290,268 122,155" stroke="#c47d00" stroke-width="2.5" stroke-dasharray="7,4" fill="none" marker-end="url(#ay)"/>
  <path d="M120,134 L190,96" stroke="#ad1457" stroke-width="2.5" stroke-dasharray="7,4" fill="none" marker-end="url(#ap)"/>
  <path d="M292,70 Q328,86 358,122" stroke="#6a1b9a" stroke-width="2.5" stroke-dasharray="7,4" fill="none" marker-end="url(#av)"/>
  <path d="M358,140 Q296,138 292,100" stroke="#ad1457" stroke-width="2" stroke-dasharray="5,4" fill="none" marker-end="url(#ap2)"/>
  <path d="M358,152 Q297,150 293,102" stroke="#6a1b9a" stroke-width="2" stroke-dasharray="5,4" fill="none" marker-end="url(#av2)" opacity=".5"/>
  <defs>
    <marker id="ay" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto"><path d="M0,0 L0,7 L7,3.5 z" fill="#c47d00"/></marker>
    <marker id="ap" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto"><path d="M0,0 L0,7 L7,3.5 z" fill="#ad1457"/></marker>
    <marker id="av" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto"><path d="M0,0 L0,7 L7,3.5 z" fill="#6a1b9a"/></marker>
    <marker id="ap2" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto"><path d="M0,0 L0,7 L7,3.5 z" fill="#ad1457"/></marker>
    <marker id="av2" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto"><path d="M0,0 L0,7 L7,3.5 z" fill="#6a1b9a"/></marker>
  </defs>
</svg>
`;

export function App() {
  const [activeTab, setActiveTab] = useState(0);
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const [shareUrl, setShareUrl] = useState("");

  useEffect(() => {
    setShareUrl(window.location.href);
  }, []);

  const totalTasks = useMemo(
    () => checklistGroups.reduce((acc, group) => acc + group.items.length, 0),
    []
  );

  const toggleCheck = (id: string) => {
    const newChecked = new Set(checked);
    if (newChecked.has(id)) {
      newChecked.delete(id);
    } else {
      newChecked.add(id);
    }
    setChecked(newChecked);
  };

  const shareWhatsApp = () => {
    const text = `🎵 *Guía Hedberg - Lolla 2026* ⚡\n\nRuta recomendada para el Viernes 13 de Marzo:\n• 15:45 - LANY (Alternative)\n• 18:00 - RUEL (Cenco Malls)\n• 19:00 - Horsegirl (Perry's)\n• 20:00 - DOECHII (Cenco Malls)\n• 21:30 - BEN BÖHMER (Perry's)\n• 22:15 - SABRINA CARPENTER (Cenco Malls)\n\n¡Grupo unido todo el día! \n\n${shareUrl}`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  const installApp = () => {
    alert("Para instalar:\n\n1. En iPhone: Toca Compartir → Agregar a inicio\n2. En Android: Menú ⋮ → Instalar app\n\n¡Así tendrás la guía como una app!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white font-sans text-slate-800">
      {/* ═══════════════════════════════════════
          HEADER
      ═══════════════════════════════════════ */}
      <header className="bg-gradient-to-r from-yellow-400 to-amber-400 border-b-4 border-amber-500 shadow-lg">
        <div className="max-w-3xl mx-auto px-4 py-6 text-center">
          <div className="text-xs font-bold tracking-[0.3em] text-amber-900/70 uppercase mb-2">
            Lollapalooza Chile 2026 · Parque O'Higgins
          </div>
          <h1 className="text-5xl font-black text-black leading-none mb-2" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
            GUÍA HEDBERG ⚡
          </h1>
          <p className="text-sm text-amber-900/70 font-medium">
            Augusta · Steffany · Bayron · Viernes 13 de Marzo
          </p>
          
          {/* BOTONES DE ACCIÓN */}
          <div className="flex gap-2 justify-center mt-4 flex-wrap">
            <button
              onClick={shareWhatsApp}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full font-bold text-sm transition-all shadow-md flex items-center gap-2"
            >
              <span>📱</span> Compartir por WhatsApp
            </button>
            <button
              onClick={installApp}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full font-bold text-sm transition-all shadow-md flex items-center gap-2"
            >
              <span>📲</span> Instalar App
            </button>
          </div>
        </div>
      </header>

      {/* ═══════════════════════════════════════
          TABS
      ═══════════════════════════════════════ */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
        <div className="max-w-3xl mx-auto px-2 py-2 flex gap-2 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all border-2 ${
                activeTab === tab.id
                  ? tab.id === 0
                    ? "bg-yellow-400 border-transparent text-black"
                    : tab.id === 1
                    ? "bg-cyan-200 border-transparent text-black"
                    : tab.id === 2
                    ? "bg-orange-200 border-transparent text-black"
                    : "bg-green-200 border-transparent text-black"
                  : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-3 py-4 pb-20">
        {/* ═══════════════════════════════════════
            TAB 0: HORARIOS
        ═══════════════════════════════════════ */}
        {activeTab === 0 && (
          <div className="space-y-4 animate-fadeIn">
            {/* ═══════════════════════════════════════
                RUTA RECOMENDADA - DESTACADO
            ═══════════════════════════════════════ */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-400 rounded-2xl p-5 shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">🎯</span>
                <h2 className="text-lg font-black text-amber-800 uppercase tracking-wide">
                  ESTA ES LA RUTA RECOMENDADA
                </h2>
              </div>
              
              <div className="bg-amber-100/70 border border-amber-300 rounded-xl p-3 mb-4">
                <p className="text-sm font-bold text-amber-900 text-center">
                  ⚠️ EL GRUPO DEBE ESTAR JUNTO EN TODOS ESTOS HORARIOS
                </p>
              </div>

              <div className="space-y-3">
                {rutaRecomendada.map((ruta, idx) => (
                  <div
                    key={idx}
                    className={`relative pl-4 border-l-4 rounded-lg p-3 ${
                      ruta.highlight
                        ? "bg-white border-amber-500 shadow-md"
                        : "bg-slate-50 border-slate-300"
                    }`}
                  >
                    {ruta.highlight && (
                      <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center text-white text-xs font-black shadow-lg">
                        ✓
                      </div>
                    )}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-2xl font-black text-slate-800">{ruta.time}</span>
                          <span
                            className="px-2 py-0.5 rounded text-xs font-bold text-white"
                            style={{ backgroundColor: ruta.stageColor }}
                          >
                            {ruta.stage}
                          </span>
                        </div>
                        <div className="text-lg font-black text-slate-800">{ruta.artist}</div>
                        <div className="text-sm text-slate-600 mt-1">{ruta.note}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ═══════════════════════════════════════
                HORARIOS COMPLETOS
            ═══════════════════════════════════════ */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">📋</span>
                <h2 className="text-lg font-black text-slate-800 uppercase tracking-wide">
                  Cartel Completo - Viernes 13
                </h2>
              </div>
              <p className="text-xs text-slate-500 mb-3">
                Apertura de puertas: 13:00 hrs
              </p>

              <div className="space-y-2">
                {horariosCompletos.map((show, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-3 p-3 rounded-lg border ${
                      show.highlight
                        ? "bg-amber-50 border-amber-300"
                        : "bg-slate-50 border-slate-200"
                    }`}
                  >
                    <div className="text-lg font-black text-slate-800 min-w-[50px]">
                      {show.time}
                    </div>
                    <div
                      className="px-2 py-1 rounded text-xs font-bold text-white min-w-[80px] text-center"
                      style={{ backgroundColor: show.stageColor }}
                    >
                      {show.stage}
                    </div>
                    <div className={`font-bold ${show.highlight ? "text-amber-800" : "text-slate-700"}`}>
                      {show.artist}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════════
            TAB 1: MAPA
        ═══════════════════════════════════════ */}
        {activeTab === 1 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl overflow-hidden shadow-lg">
              <div className="bg-white px-4 py-2 border-b border-slate-200">
                <div className="text-xs font-bold tracking-[0.2em] text-slate-500 uppercase text-center">
                  Parque O'Higgins — Distribución oficial
                </div>
              </div>
              <div dangerouslySetInnerHTML={{ __html: mapSvg }} />
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
              <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                <span>🚶</span> Ruta paso a paso
              </h3>
              <div className="space-y-3">
                {[
                  { n: 1, color: "#e65100", from: "Entrar Matta → Alternative", detail: "Caminar al norte-izquierda desde acceso Matta", walk: "5 min · llegar 15:45" },
                  { n: 2, color: "#e91e8c", from: "Alternative → Cenco Malls", detail: "Bajar al centro-sur hasta la Elipse", walk: "8 min · salir 17:00" },
                  { n: 3, color: "#6a1b9a", from: "Cenco → Perry's (Arena)", detail: "Cruzar hacia la derecha del parque", walk: "7 min · salir 18:50" },
                  { n: 4, color: "#e91e8c", from: "Perry's → Cenco (Doechii)", detail: "Volver. Comer en Food Garden en el camino", walk: "7 min · salir 19:40" },
                  { n: 5, color: "#6a1b9a", from: "Cenco → Perry's (Ben Böhmer)", detail: "Cruzar de vuelta al Arena", walk: "7 min · salir 21:05" },
                  { n: 6, color: "#1b7a3a", from: "Perry's → Cenco ¡RÁPIDO! (Sabrina)", detail: "Ir directo. Va a estar masivo", walk: "⚡ 7 min · salir 22:05" },
                ].map((step) => (
                  <div key={step.n} className="flex gap-3 items-start bg-slate-50 border border-slate-200 rounded-xl p-3">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-black flex-shrink-0"
                      style={{ backgroundColor: step.color }}
                    >
                      {step.n}
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-slate-800" style={{ color: step.color }}>
                        {step.from}
                      </div>
                      <div className="text-sm text-slate-600 mt-1">{step.detail}</div>
                      <div
                        className="inline-block text-xs font-bold text-white px-3 py-1 rounded-full mt-2"
                        style={{ backgroundColor: step.color }}
                      >
                        🚶 {step.walk}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
              <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest mb-3">
                Si se pierden — Puntos de encuentro
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { n: "M1", name: "Acceso MATTA", desc: "Sur-derecha. Will Call + Lost&Found" },
                  { n: "M2", name: "LOLLA STORE", desc: "Centro del parque. Toldo morado" },
                  { n: "M3", name: "RONDIZZONI", desc: "Sur-izquierda. Staff presente" },
                ].map((m) => (
                  <div key={m.n} className="bg-amber-50 border-2 border-amber-400 rounded-xl p-3 text-center">
                    <div className="text-2xl font-black text-amber-600">{m.n}</div>
                    <div className="text-xs font-bold text-slate-800 mt-1">{m.name}</div>
                    <div className="text-[10px] text-slate-600 mt-1">{m.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════════
            TAB 2: SIN SEÑAL
        ═══════════════════════════════════════ */}
        {activeTab === 2 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="bg-orange-50 border-2 border-orange-300 rounded-2xl p-4 shadow-lg">
              <h3 className="text-sm font-black text-orange-800 uppercase tracking-wide mb-3 flex items-center gap-2">
                <span>📵</span> PLAN SIN SEÑAL — acuerden ANTES de entrar
              </h3>
              <div className="space-y-3">
                {[
                  { n: 1, text: "Punto fijo: si se pierden, todos van a M1 — Entrada Matta. Sin excepciones." },
                  { n: 2, text: "Captura este mapa ahora — screenshot. Sin internet igual lo tienen." },
                  { n: 3, text: "Número en la muñeca con plumón antes de entrar." },
                  { n: 4, text: "SMS funciona sin datos — mandan texto si no carga WhatsApp." },
                  { n: 5, text: "Modo avión + WiFi ahorra batería sin perder mapas." },
                  { n: 6, text: "Totalmente perdidos: ir al Lost&Found junto a Matta — staff con radio." },
                ].map((item) => (
                  <div key={item.n} className="flex gap-3 items-start">
                    <div className="w-6 h-6 rounded-lg bg-orange-400 text-white text-xs font-black flex items-center justify-center flex-shrink-0">
                      {item.n}
                    </div>
                    <div className="text-sm text-slate-800">
                      <strong>{item.text.split(":")[0]}:</strong> {item.text.split(":").slice(1).join(":")}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-yellow-50 border-2 border-yellow-300 rounded-2xl p-4 shadow-lg">
              <h3 className="text-xs font-black text-amber-700 uppercase tracking-widest mb-3">
                Horarios fijos de encuentro — M1 Matta
              </h3>
              <div className="space-y-2">
                {[
                  { time: "16:00", where: "M1 Matta — al entrar", note: "Si alguien llega tarde" },
                  { time: "19:40", where: "M1 Matta — antes Doechii", note: "El show más masivo del día" },
                  { time: "22:05", where: "Frente a Cenco — Sabrina", note: "Juntarse antes del cierre" },
                  { time: "23:25", where: "Mismo spot en Sabrina", note: "Para salir juntos por Tupper" },
                ].map((t, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-white border border-slate-200 rounded-lg p-2">
                    <div className="text-2xl font-black text-amber-600 min-w-[55px]">{t.time}</div>
                    <div>
                      <div className="text-sm font-bold text-slate-800">{t.where}</div>
                      <div className="text-xs text-slate-500">{t.note}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
              <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-3">
                ¿Dónde estás? — referencia rápida
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { name: "Alternative", color: "#e65100", desc: "Noroeste · Matta → norte-izquierda" },
                  { name: "Cenco Malls", color: "#e91e8c", desc: "Centro · al lado del domo" },
                  { name: "Perry's", color: "#6a1b9a", desc: "Derecha · sector Arena" },
                  { name: "Lotus", color: "#1b7a3a", desc: "Centro-sur · cerca Budgarden" },
                ].map((w) => (
                  <div key={w.name} className="bg-slate-50 border border-slate-200 rounded-lg p-2">
                    <div className="text-sm font-black" style={{ color: w.color }}>
                      {w.name}
                    </div>
                    <div className="text-[10px] text-slate-600 mt-1">{w.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════════
            TAB 3: CHECKLIST
        ═══════════════════════════════════════ */}
        {activeTab === 3 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 shadow-lg">
              <h3 className="text-xs font-black text-emerald-800 uppercase tracking-wide mb-3">
                Sabrina termina ~23:35 — plan de salida
              </h3>
              <div className="space-y-2 text-sm text-emerald-900">
                <div className="flex gap-2">
                  <span>⏰</span>
                  <span><strong>23:25</strong> — juntarse los 3 en el mismo spot del show</span>
                </div>
                <div className="flex gap-2">
                  <span>🚪</span>
                  <span>Salir por <strong>TUPPER</strong> — más cercano a Cenco, menos gente</span>
                </div>
                <div className="flex gap-2">
                  <span>🚇</span>
                  <span>Metro <strong>Parque O'Higgins L2</strong> con refuerzo nocturno</span>
                </div>
                <div className="flex gap-2">
                  <span>🚕</span>
                  <span>Uber/Cabify: pedir en <strong>Av. Rondizzoni</strong>, no en la puerta</span>
                </div>
                <div className="flex gap-2">
                  <span>📍</span>
                  <span>Si se separan: <strong>McDonalds Estación Central</strong> — abierto 24h</span>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-4 text-center shadow-sm">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                Checklist completado
              </div>
              <div className="text-4xl font-black text-slate-800 mb-2">
                {checked.size} / {totalTasks}
              </div>
              <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-emerald-500 transition-all duration-500"
                  style={{ width: `${(checked.size / totalTasks) * 100}%` }}
                />
              </div>
            </div>

            {checklistGroups.map((group) => (
              <div key={group.title} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                <h3
                  className="text-xs font-black uppercase tracking-widest mb-3"
                  style={{ color: group.color }}
                >
                  {group.title}
                </h3>
                <div className="space-y-2">
                  {group.items.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => toggleCheck(item.id)}
                      className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                        checked.has(item.id)
                          ? "bg-slate-100 border-slate-300 opacity-50"
                          : "bg-white border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <div
                        className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                          checked.has(item.id)
                            ? "bg-emerald-500 border-emerald-500 text-white"
                            : "border-slate-300"
                        }`}
                      >
                        {checked.has(item.id) && <span className="text-sm">✓</span>}
                      </div>
                      <span className="text-xl flex-shrink-0">{item.icon}</span>
                      <div className="flex-1">
                        <div className={`text-sm font-bold ${checked.has(item.id) ? "line-through" : ""}`}>
                          {item.text}
                        </div>
                        <div className="text-xs text-slate-500">{item.sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* ═══════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════ */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur border-t border-slate-200 py-3 px-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between text-xs text-slate-500">
          <span>Guía Hedberg ⚡</span>
          <span>Vie 13 Mar · 13:00–01:00</span>
        </div>
      </footer>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
