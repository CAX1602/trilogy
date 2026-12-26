/* 三部曲入口页：标题远景与三张作品缩略图（全部为代码生成的原创 SVG） */
(function () {
  'use strict';

  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function stars(rnd, n, w, h) {
    var o = '';
    for (var i = 0; i < n; i++) {
      o += '<circle cx="' + (rnd() * w).toFixed(1) + '" cy="' + (rnd() * h).toFixed(1) + '" r="' + (0.5 + rnd() * 1.0).toFixed(2) + '" fill="#d7dccf" opacity="' + (0.15 + rnd() * 0.5).toFixed(2) + '"/>';
    }
    return o;
  }

  function heroBG() {
    var rnd = rng(313), o = '';
    o += '<svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" class="hero-svg" aria-hidden="true">';
    o += '<defs>' +
      '<filter id="hBlur16" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="16"/></filter>' +
      '<filter id="hGrainF" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" result="t"/><feColorMatrix in="t" type="saturate" values="0"/></filter>' +
      '<linearGradient id="hSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#02060c"/><stop offset=".55" stop-color="#0a1824"/><stop offset="1" stop-color="#15303c"/></linearGradient>' +
      '<linearGradient id="hSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c4650"/><stop offset=".4" stop-color="#0f2a34"/><stop offset="1" stop-color="#05131a"/></linearGradient>' +
      '<linearGradient id="hFog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fa6a8" stop-opacity="0"/><stop offset=".5" stop-color="#8fa6a8" stop-opacity=".2"/><stop offset="1" stop-color="#8fa6a8" stop-opacity="0"/></linearGradient>' +
      '<radialGradient id="hLamp"><stop offset="0" stop-color="#fff6d2"/><stop offset=".5" stop-color="#f8c765"/><stop offset="1" stop-color="#c97a2e"/></radialGradient>' +
      '<radialGradient id="hMoonHalo"><stop offset="0" stop-color="#d8d2b4" stop-opacity=".28"/><stop offset="1" stop-color="#d8d2b4" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="hBeam" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fff3c9" stop-opacity=".42"/><stop offset="1" stop-color="#fff3c9" stop-opacity="0"/></linearGradient>' +
      '<radialGradient id="hVig" cx="50%" cy="46%" r="75%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#04060a" stop-opacity=".72"/></radialGradient>' +
      '</defs>';
    o += '<rect width="1280" height="720" fill="url(#hSky)"/>';
    for (var i = 0; i < 64; i++) {
      o += '<circle cx="' + (rnd() * 1280).toFixed(0) + '" cy="' + (rnd() * 380).toFixed(0) + '" r="' + (0.5 + rnd() * 1.3).toFixed(1) + '" fill="#d7dccf" opacity="' + (0.12 + rnd() * 0.45).toFixed(2) + '"/>';
    }
    o += '<circle cx="640" cy="150" r="210" fill="url(#hMoonHalo)"/>' +
      '<circle cx="640" cy="150" r="80" fill="#d3ccab"/><circle cx="614" cy="132" r="14" fill="#b6ad8c" opacity=".7"/><circle cx="668" cy="170" r="20" fill="#bcb392" opacity=".65"/><circle cx="658" cy="120" r="8" fill="#aba281" opacity=".7"/>' +
      '<path d="M 470 190 Q 560 170 650 178 T 840 162" stroke="#0e1e2a" stroke-width="12" fill="none" opacity=".6" stroke-linecap="round"/>' +
      '<path d="M 720 100 Q 800 88 880 96" stroke="#0e1e2a" stroke-width="7" fill="none" opacity=".5" stroke-linecap="round"/>';
    o += '<rect x="0" y="440" width="1280" height="280" fill="url(#hSea)"/>';
    for (var j = 0; j < 7; j++) {
      var w = 130 - j * 14;
      o += '<rect x="' + (640 - w / 2 + (rnd() - .5) * 20).toFixed(0) + '" y="' + (462 + j * 24) + '" width="' + w + '" height="5" rx="2.5" fill="#c9c69b" opacity="' + (0.34 - j * 0.035).toFixed(2) + '" class="shimmer" style="animation-delay:' + (j * 0.6).toFixed(1) + 's"/>';
    }
    // 左岸：渡鸦旅馆
    o += '<g>' +
      '<path d="M 0 470 L 60 452 L 150 446 L 250 458 L 330 486 L 380 522 L 396 600 L 0 600 Z" fill="#070d12" stroke="#030608" stroke-width="5"/>' +
      '<path d="M 70 470 L 96 380 L 124 396 L 142 330 L 236 310 L 300 366 L 322 420 L 350 474 Z" fill="#0a1116" stroke="#04080b" stroke-width="5"/>' +
      '<rect x="150" y="386" width="42" height="54" fill="#0c151b" stroke="#04080b" stroke-width="3"/>' +
      '<rect x="157" y="393" width="28" height="40" fill="url(#hLamp)"/>' +
      '<circle cx="171" cy="413" r="60" fill="#f2b45a" opacity=".2" filter="url(#hBlur16)"/>' +
      '<rect x="252" y="396" width="34" height="44" fill="#0b1319" stroke="#04080b" stroke-width="3"/>' +
      '<path d="M 100 336 L 142 300 L 146 318 L 104 352 Z" fill="#05090c"/>' +
      '</g>';
    // 右岸：雾潮灯塔
    o += '<g>' +
      '<polygon points="1150,208 880,150 880,214" fill="url(#hBeam)" opacity=".7" class="beam-sweep"/>' +
      '<path d="M 1040 610 L 1064 380 L 1088 300 L 1122 300 L 1146 380 L 1170 610 Z" fill="#0a1218" stroke="#04080c" stroke-width="5"/>' +
      '<rect x="1080" y="268" width="50" height="34" rx="4" fill="#0c141a" stroke="#04080c" stroke-width="4"/>' +
      '<circle cx="1105" cy="285" r="14" fill="url(#hLamp)" class="flicker-soft"/>' +
      '<circle cx="1105" cy="285" r="42" fill="#f2b45a" opacity=".28" filter="url(#hBlur16)"/>' +
      '<path d="M 1076 268 L 1105 242 L 1134 268 Z" fill="#0a1218" stroke="#04080c" stroke-width="4"/>' +
      '<path d="M 980 610 L 1020 570 L 1100 556 L 1210 566 L 1280 590 L 1280 720 L 960 720 Z" fill="#070d11" stroke="#030608" stroke-width="5"/>' +
      '</g>';
    // 中央：夜枭号
    o += '<g class="bob">' +
      '<path d="M 470 560 L 520 640 L 800 640 L 850 560 Z" fill="#0b141a" stroke="#04080b" stroke-width="5"/>' +
      '<rect x="516" y="520" width="288" height="34" rx="3" fill="#0d171e" stroke="#04080b" stroke-width="4"/>' +
      '<rect x="660" y="452" width="112" height="70" rx="3" fill="#0c161d" stroke="#04080b" stroke-width="4"/>' +
      '<rect x="674" y="466" width="28" height="26" fill="#f2b45a" opacity=".75"/>' +
      '<rect x="712" y="466" width="28" height="26" fill="#1a2e3a"/>' +
      '<rect x="676" y="410" width="18" height="44" fill="#0c151b" stroke="#04080b" stroke-width="4"/>' +
      '<rect x="596" y="300" width="10" height="222" fill="#0b1319"/>' +
      '<path d="M 560 330 L 642 330" stroke="#0b1319" stroke-width="6"/>' +
      '<circle cx="601" cy="296" r="10" fill="url(#hLamp)" class="sig-lamp"/>' +
      '<circle cx="601" cy="296" r="30" fill="#f2b45a" opacity=".3" filter="url(#hBlur16)"/>' +
      '<rect x="498" y="596" width="274" height="6" rx="3" fill="#c9974a" opacity=".25"/>' +
      '</g>';
    o += '<path d="M 540 660 L 780 660 M 580 680 L 740 680 M 610 700 L 710 700" stroke="#c9c69b" stroke-width="4" opacity=".16" stroke-linecap="round"/>' +
      '<rect x="-80" y="400" width="1440" height="150" fill="url(#hFog)" class="fog-drift"/>' +
      '<rect x="-80" y="540" width="1440" height="150" fill="url(#hFog)" opacity=".7" class="fog-drift2"/>';
    o += '<rect width="1280" height="720" filter="url(#hGrainF)" opacity=".1" style="mix-blend-mode:overlay" pointer-events="none"/>' +
      '<rect width="1280" height="720" fill="url(#hVig)" pointer-events="none"/>';
    o += '</svg>';
    return o;
  }

  function thumbInn() {
    var rnd = rng(101), o = '';
    o += '<svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" class="thumb-svg" aria-hidden="true">';
    o += '<defs>' +
      '<linearGradient id="t1Sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#150c08"/><stop offset=".55" stop-color="#2b160d"/><stop offset="1" stop-color="#452412"/></linearGradient>' +
      '<linearGradient id="t1Sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d2514"/><stop offset=".45" stop-color="#1e110a"/><stop offset="1" stop-color="#0b0604"/></linearGradient>' +
      '<radialGradient id="t1Lamp"><stop offset="0" stop-color="#fff6d2"/><stop offset=".5" stop-color="#f8c765"/><stop offset="1" stop-color="#c97a2e"/></radialGradient>' +
      '<linearGradient id="t1Fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d0b592" stop-opacity="0"/><stop offset=".5" stop-color="#d0b592" stop-opacity=".22"/><stop offset="1" stop-color="#d0b592" stop-opacity="0"/></linearGradient>' +
      '<radialGradient id="t1Vig" cx="50%" cy="46%" r="72%"><stop offset="58%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#020304" stop-opacity=".34"/></radialGradient>' +
      '<filter id="t1Blur16" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="16"/></filter>' +
      '<filter id="t1Blur6" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="6"/></filter>' +
      '<filter id="t1Grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" result="t"/><feColorMatrix in="t" type="saturate" values="0"/></filter>' +
      '</defs>';
    o += '<rect width="400" height="225" fill="url(#t1Sky)"/>';
    o += stars(rnd, 24, 400, 128);
    o += '<circle cx="324" cy="46" r="46" fill="#e8b56a" opacity=".14"/>' +
      '<circle cx="324" cy="46" r="18" fill="#e6c88f"/>' +
      '<circle cx="318" cy="42" r="3.4" fill="#c7a268" opacity=".6"/><circle cx="329" cy="51" r="4.6" fill="#c7a268" opacity=".5"/>';
    o += '<path d="M 248 62 Q 300 54 352 60 T 424 56" stroke="#2a140c" stroke-width="9" fill="none" opacity=".55" stroke-linecap="round"/>' +
      '<path d="M 10 40 Q 60 34 110 39" stroke="#2a140c" stroke-width="6" fill="none" opacity=".45" stroke-linecap="round"/>';
    o += '<path d="M 0 150 Q 54 132 116 142 T 246 137 T 400 147 L 400 162 L 0 162 Z" fill="#1d100a"/>';
    o += '<rect x="0" y="152" width="400" height="73" fill="url(#t1Sea)"/>';
    for (var j = 0; j < 4; j++) {
      var sw = 42 - j * 8;
      o += '<rect x="' + (324 - sw / 2 + (rnd() - .5) * 8).toFixed(1) + '" y="' + (160 + j * 13) + '" width="' + sw + '" height="3.2" rx="1.6" fill="#e8b56a" opacity="' + (0.3 - j * 0.06).toFixed(2) + '" class="shimmer" style="animation-delay:' + (j * 0.7).toFixed(1) + 's"/>';
    }
    o += '<path d="M 232 172 H 292 M 322 180 H 368 M 250 190 H 286" stroke="#c9b891" stroke-width="1.4" opacity=".13" stroke-linecap="round"/>';
    // 左岸
    o += '<path d="M 0 156 Q 60 150 124 154 T 208 166 L 224 184 L 208 225 L 0 225 Z" fill="#140c08" stroke="#070403" stroke-width="3"/>' +
      '<path d="M 0 172 Q 70 164 150 170" stroke="#2a160d" stroke-width="2" fill="none" opacity=".7"/>';
    // 炊烟与旅馆
    o += '<circle cx="157" cy="52" r="5" fill="#8f7a68" opacity=".22" class="smoke"/>' +
      '<circle cx="161" cy="44" r="7" fill="#8f7a68" opacity=".16" class="smoke" style="animation-delay:2.4s"/>';
    o += '<rect x="150" y="58" width="13" height="30" fill="#1b0f09" stroke="#080503" stroke-width="2"/>' +
      '<rect x="62" y="98" width="112" height="62" fill="#1d110b" stroke="#080503" stroke-width="3"/>' +
      '<path d="M 50 101 L 118 61 L 186 101 Z" fill="#26150c" stroke="#080503" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="111" y="78" width="13" height="13" fill="#0c0705" stroke="#080503" stroke-width="2"/>';
    o += '<circle cx="91" cy="124" r="34" fill="#f2b45a" opacity=".2" filter="url(#t1Blur16)"/>' +
      '<rect x="79" y="111" width="24" height="26" fill="#0c0705" stroke="#080503" stroke-width="2.5"/>' +
      '<rect x="82.5" y="114.5" width="17" height="19" fill="url(#t1Lamp)"/>' +
      '<path d="M 91 114.5 V 133.5 M 82.5 124 H 99.5" stroke="#4a2c14" stroke-width="1.6"/>' +
      '<rect x="129" y="111" width="24" height="26" fill="#0c0705" stroke="#080503" stroke-width="2.5"/>' +
      '<path d="M 141 111 V 137 M 129 124 H 153" stroke="#26150c" stroke-width="1.6"/>' +
      '<rect x="99" y="134" width="21" height="26" fill="#0c0705" stroke="#080503" stroke-width="2.5"/>' +
      '<rect x="103" y="138" width="13" height="8" fill="#3a2212" opacity=".8"/>' +
      '<circle cx="115" cy="150" r="1.4" fill="#c9974a"/>';
    // 招牌与屋顶的渡鸦
    o += '<path d="M 62 106 L 43 106" stroke="#080503" stroke-width="2.5"/><path d="M 43 106 V 111" stroke="#080503" stroke-width="2"/>' +
      '<rect x="32" y="111" width="22" height="17" rx="1" fill="#2b1810" stroke="#080503" stroke-width="2"/>' +
      '<path d="M 37 122 Q 40 116 44 118 Q 48 119 48 124 L 38 124 Z" fill="#d8b477" opacity=".75"/>' +
      '<g fill="#070403"><path d="M 108 59 Q 109 51 116 52 Q 122 53 121 61 Z"/><path d="M 109 59 L 100 66 L 107 62 Z"/><circle cx="120" cy="51" r="3.2"/><path d="M 123 50 L 130 52 L 123 54 Z"/></g>';
    // 栈桥与小船
    o += '<rect x="150" y="178" width="88" height="6" fill="#2a1810" stroke="#080503" stroke-width="2.5"/>' +
      '<rect x="162" y="184" width="5" height="24" fill="#120a06" stroke="#080503" stroke-width="1.5"/>' +
      '<rect x="196" y="184" width="5" height="22" fill="#120a06" stroke="#080503" stroke-width="1.5"/>' +
      '<rect x="230" y="184" width="5" height="20" fill="#120a06" stroke="#080503" stroke-width="1.5"/>' +
      '<circle cx="238" cy="184" r="12" fill="#f2b45a" opacity=".26" filter="url(#t1Blur6)"/>' +
      '<circle cx="238" cy="184" r="2.8" fill="url(#t1Lamp)"/>' +
      '<path d="M 236 188 Q 268 208 306 188 L 296 203 Q 268 213 244 203 Z" fill="#1c110b" stroke="#080503" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M 248 196 Q 270 204 294 196" stroke="#3b2415" stroke-width="2" fill="none"/>' +
      '<path d="M 238 212 Q 258 218 286 214" stroke="#f2b45a" stroke-width="2" fill="none" opacity=".18"/>';
    o += '<rect x="-60" y="138" width="520" height="64" fill="url(#t1Fog)" class="fog-drift"/>';
    o += '<rect width="400" height="225" filter="url(#t1Grain)" opacity=".09" style="mix-blend-mode:overlay"/>' +
      '<rect width="400" height="225" fill="url(#t1Vig)"/>';
    o += '</svg>';
    return o;
  }

  function thumbLighthouse() {
    var rnd = rng(202), o = '';
    o += '<svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" class="thumb-svg" aria-hidden="true">';
    o += '<defs>' +
      '<linearGradient id="t2Sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#03101a"/><stop offset=".55" stop-color="#082430"/><stop offset="1" stop-color="#11343f"/></linearGradient>' +
      '<linearGradient id="t2Sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b4d58"/><stop offset=".45" stop-color="#0c2b34"/><stop offset="1" stop-color="#04141a"/></linearGradient>' +
      '<radialGradient id="t2Lamp"><stop offset="0" stop-color="#fff9df"/><stop offset=".45" stop-color="#f8d27a"/><stop offset="1" stop-color="#c9892e"/></radialGradient>' +
      '<linearGradient id="t2Beam" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#f2f7dc" stop-opacity=".5"/><stop offset=".6" stop-color="#f2f7dc" stop-opacity=".16"/><stop offset="1" stop-color="#f2f7dc" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="t2Fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9c2c4" stop-opacity="0"/><stop offset=".5" stop-color="#a9c2c4" stop-opacity=".2"/><stop offset="1" stop-color="#a9c2c4" stop-opacity="0"/></linearGradient>' +
      '<radialGradient id="t2Vig" cx="50%" cy="46%" r="72%"><stop offset="58%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#020506" stop-opacity=".34"/></radialGradient>' +
      '<filter id="t2Blur16" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="16"/></filter>' +
      '<filter id="t2Blur6" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="6"/></filter>' +
      '<filter id="t2Grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" result="t"/><feColorMatrix in="t" type="saturate" values="0"/></filter>' +
      '</defs>';
    o += '<rect width="400" height="225" fill="url(#t2Sky)"/>';
    o += stars(rnd, 28, 400, 130);
    o += '<circle cx="76" cy="40" r="38" fill="#cfe0dc" opacity=".1"/>' +
      '<circle cx="76" cy="40" r="15" fill="#d5dccf" opacity=".88"/>' +
      '<circle cx="71" cy="37" r="2.6" fill="#aebbb6" opacity=".6"/><circle cx="81" cy="45" r="3.6" fill="#aebbb6" opacity=".5"/>';
    o += '<path d="M 120 56 Q 170 48 220 54 T 320 50" stroke="#0a2230" stroke-width="8" fill="none" opacity=".6" stroke-linecap="round"/>';
    o += '<rect x="0" y="150" width="400" height="75" fill="url(#t2Sea)"/>';
    for (var j = 0; j < 4; j++) {
      var sw = 34 - j * 6;
      o += '<rect x="' + (76 - sw / 2 + (rnd() - .5) * 6).toFixed(1) + '" y="' + (158 + j * 13) + '" width="' + sw + '" height="3" rx="1.5" fill="#cfe0dc" opacity="' + (0.26 - j * 0.05).toFixed(2) + '" class="shimmer" style="animation-delay:' + (j * 0.6).toFixed(1) + 's"/>';
    }
    o += '<path d="M 16 172 H 74 M 96 184 H 150 M 30 196 H 70" stroke="#cfe0dc" stroke-width="1.4" opacity=".13" stroke-linecap="round"/>';
    // 光束
    o += '<polygon points="300,57 6,2 6,98" fill="url(#t2Beam)" class="beam-sweep"/>';
    // 礁石岛
    o += '<path d="M 184 225 L 204 186 L 238 164 L 274 166 L 300 172 L 330 162 L 362 170 L 400 164 L 400 225 Z" fill="#07141a" stroke="#030a0e" stroke-width="3"/>' +
      '<path d="M 238 164 L 274 166 L 300 172" stroke="#1c3d48" stroke-width="2" fill="none" opacity=".8"/>' +
      '<path d="M 330 162 L 362 170 L 400 164" stroke="#1c3d48" stroke-width="2" fill="none" opacity=".6"/>';
    // 守夜人的小屋
    o += '<rect x="330" y="144" width="36" height="24" fill="#0c1a21" stroke="#04090d" stroke-width="2.5"/>' +
      '<path d="M 325 144 L 348 130 L 371 144 Z" fill="#0a161c" stroke="#04090d" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<circle cx="345" cy="154" r="12" fill="#f2b45a" opacity=".2" filter="url(#t2Blur6)"/>' +
      '<rect x="339" y="148" width="11" height="13" fill="#0c0705" stroke="#04090d" stroke-width="2"/>' +
      '<rect x="341" y="150" width="7" height="9" fill="url(#t2Lamp)"/>';
    // 灯塔
    o += '<path d="M 282 170 L 290 74 L 310 74 L 318 170 Z" fill="#0e1c22" stroke="#04090d" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M 288.5 92 L 287.3 106 L 312.7 106 L 311.5 92 Z" fill="#1b3942"/>' +
      '<path d="M 287 134 L 285.8 148 L 314.2 148 L 313 134 Z" fill="#1b3942"/>' +
      '<rect x="293" y="114" width="5" height="10" rx="2" fill="#f2c070" opacity=".85" class="flicker-soft"/>';
    o += '<rect x="283" y="68" width="34" height="6" rx="1.5" fill="#0a151a" stroke="#04090d" stroke-width="2"/>' +
      '<path d="M 285 68 L 285 62 M 315 68 L 315 62 M 300 68 L 300 62" stroke="#0a151a" stroke-width="2"/>' +
      '<rect x="291" y="48" width="18" height="20" fill="#0b161b" stroke="#04090d" stroke-width="2"/>' +
      '<circle cx="300" cy="58" r="26" fill="#ffe9a8" opacity=".3" filter="url(#t2Blur16)"/>' +
      '<circle cx="300" cy="58" r="6.5" fill="url(#t2Lamp)" class="flicker-soft"/>' +
      '<path d="M 287 48 L 300 33 L 313 48 Z" fill="#0b161b" stroke="#04090d" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M 300 33 L 300 24" stroke="#0b161b" stroke-width="2.5"/>';
    o += '<rect x="-60" y="130" width="520" height="64" fill="url(#t2Fog)" class="fog-drift"/>';
    o += '<rect width="400" height="225" filter="url(#t2Grain)" opacity=".09" style="mix-blend-mode:overlay"/>' +
      '<rect width="400" height="225" fill="url(#t2Vig)"/>';
    o += '</svg>';
    return o;
  }

  function thumbFerry() {
    var rnd = rng(303), o = '';
    o += '<svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" class="thumb-svg" aria-hidden="true">';
    o += '<defs>' +
      '<linearGradient id="t3Sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#02070f"/><stop offset=".55" stop-color="#081a28"/><stop offset="1" stop-color="#12303c"/></linearGradient>' +
      '<linearGradient id="t3Sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b4550"/><stop offset=".45" stop-color="#0e2831"/><stop offset="1" stop-color="#05141a"/></linearGradient>' +
      '<radialGradient id="t3Lamp"><stop offset="0" stop-color="#fff6d2"/><stop offset=".5" stop-color="#f8c765"/><stop offset="1" stop-color="#c97a2e"/></radialGradient>' +
      '<linearGradient id="t3Fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb4b8" stop-opacity="0"/><stop offset=".5" stop-color="#9fb4b8" stop-opacity=".22"/><stop offset="1" stop-color="#9fb4b8" stop-opacity="0"/></linearGradient>' +
      '<radialGradient id="t3Vig" cx="50%" cy="46%" r="72%"><stop offset="58%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#020406" stop-opacity=".34"/></radialGradient>' +
      '<filter id="t3Blur16" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="16"/></filter>' +
      '<filter id="t3Blur6" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="6"/></filter>' +
      '<filter id="t3Grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" result="t"/><feColorMatrix in="t" type="saturate" values="0"/></filter>' +
      '</defs>';
    o += '<rect width="400" height="225" fill="url(#t3Sky)"/>';
    o += stars(rnd, 30, 400, 132);
    o += '<circle cx="84" cy="44" r="42" fill="#d8d2b4" opacity=".12"/>' +
      '<circle cx="84" cy="44" r="17" fill="#d3ccab"/>' +
      '<circle cx="78" cy="40" r="3.2" fill="#b6ad8c" opacity=".7"/><circle cx="90" cy="49" r="4.2" fill="#bcb392" opacity=".65"/>';
    o += '<path d="M 132 64 Q 184 56 236 62 T 340 58" stroke="#0a1b26" stroke-width="8" fill="none" opacity=".6" stroke-linecap="round"/>' +
      '<path d="M 240 32 Q 280 26 320 30" stroke="#0a1b26" stroke-width="5" fill="none" opacity=".5" stroke-linecap="round"/>';
    o += '<path d="M 0 149 Q 70 141 150 146 T 300 143 T 400 148 L 400 158 L 0 158 Z" fill="#07131a"/>';
    o += '<rect x="0" y="150" width="400" height="75" fill="url(#t3Sea)"/>';
    for (var j = 0; j < 5; j++) {
      var sw = 46 - j * 8;
      o += '<rect x="' + (84 - sw / 2 + (rnd() - .5) * 8).toFixed(1) + '" y="' + (158 + j * 13) + '" width="' + sw + '" height="3.2" rx="1.6" fill="#c9c69b" opacity="' + (0.3 - j * 0.05).toFixed(2) + '" class="shimmer" style="animation-delay:' + (j * 0.6).toFixed(1) + 's"/>';
    }
    // 栈桥与灯柱
    o += '<rect x="0" y="180" width="118" height="6" fill="#1e2c33" stroke="#070c10" stroke-width="2.5"/>' +
      '<rect x="14" y="186" width="5" height="28" fill="#0c151a" stroke="#070c10" stroke-width="1.5"/>' +
      '<rect x="46" y="186" width="5" height="26" fill="#0c151a" stroke="#070c10" stroke-width="1.5"/>' +
      '<rect x="78" y="186" width="5" height="24" fill="#0c151a" stroke="#070c10" stroke-width="1.5"/>' +
      '<rect x="108" y="186" width="5" height="22" fill="#0c151a" stroke="#070c10" stroke-width="1.5"/>' +
      '<path d="M 14 190 L 46 212 M 78 190 L 108 208" stroke="#0c151a" stroke-width="2.5"/>' +
      '<path d="M 100 180 L 100 118 L 114 118 L 114 126" stroke="#0c151a" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="114" cy="133" r="30" fill="#f2b45a" opacity=".28" filter="url(#t3Blur16)"/>' +
      '<rect x="108.5" y="125" width="11" height="15" rx="2" fill="#0c151a" stroke="#05090c" stroke-width="2"/>' +
      '<rect x="110.5" y="127.5" width="7" height="10" rx="1.2" fill="url(#t3Lamp)"/>' +
      '<path d="M 107 125 L 114 119 L 121 125 Z" fill="#0c151a"/>' +
      '<path d="M 110 192 Q 114 198 118 192 M 111 201 Q 115 207 119 201" stroke="#f2b45a" stroke-width="2" fill="none" opacity=".25" stroke-linecap="round"/>';
    // 夜枭号
    o += '<g class="thumb-bob">' +
      '<circle cx="305" cy="122" r="5" fill="#8fa6a8" opacity=".2" class="smoke"/>' +
      '<path d="M 186 196 L 206 214 L 346 214 L 370 196 Z" fill="#0b151b" stroke="#04090d" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M 198 201 L 358 201" stroke="#c9974a" stroke-width="1.5" opacity=".45"/>' +
      '<rect x="300" y="120" width="11" height="38" fill="#0a141a" stroke="#04090d" stroke-width="2"/>' +
      '<rect x="300" y="120" width="11" height="7" fill="#6c3420"/>' +
      '<rect x="242" y="134" width="46" height="26" rx="2" fill="#0c161d" stroke="#04090d" stroke-width="2.5"/>' +
      '<rect x="237" y="130" width="56" height="5" rx="1.5" fill="#0a141a" stroke="#04090d" stroke-width="1.5"/>' +
      '<rect x="224" y="158" width="94" height="38" rx="2" fill="#0d171e" stroke="#04090d" stroke-width="2.5"/>' +
      '<circle cx="256" cy="146" r="16" fill="#f2b45a" opacity=".26" filter="url(#t3Blur6)"/>' +
      '<rect x="249" y="139" width="14" height="13" fill="#f2b45a" opacity=".92"/>' +
      '<rect x="269" y="139" width="14" height="13" fill="#16303c"/>' +
      '<circle cx="243" cy="181" r="4.5" fill="url(#t3Lamp)" opacity=".9"/><circle cx="243" cy="181" r="11" fill="#f2b45a" opacity=".2" filter="url(#t3Blur6)"/>' +
      '<circle cx="272" cy="181" r="4.5" fill="#16303c"/>' +
      '<circle cx="296" cy="171" r="5.5" fill="none" stroke="#d8c69c" stroke-width="2" opacity=".65"/>' +
      '<path d="M 210 100 L 210 196" stroke="#0a141a" stroke-width="3.5"/>' +
      '<path d="M 194 112 L 226 112" stroke="#0a141a" stroke-width="3"/>' +
      '<circle cx="210" cy="97" r="14" fill="#f2b45a" opacity=".3" filter="url(#t3Blur6)"/>' +
      '<circle cx="210" cy="97" r="4" fill="url(#t3Lamp)" class="sig-lamp"/>' +
      '</g>';
    o += '<path d="M 196 219 H 362 M 226 223 H 330" stroke="#c9c69b" stroke-width="2" opacity=".13" stroke-linecap="round"/>';
    o += '<rect x="-60" y="150" width="520" height="64" fill="url(#t3Fog)" class="fog-drift"/>';
    o += '<rect width="400" height="225" filter="url(#t3Grain)" opacity=".09" style="mix-blend-mode:overlay"/>' +
      '<rect width="400" height="225" fill="url(#t3Vig)"/>';
    o += '</svg>';
    return o;
  }

  var mount = document.getElementById('hero-bg');
  if (mount) mount.innerHTML = heroBG();
  var thumbs = document.querySelectorAll('[data-thumb]');
  for (var i = 0; i < thumbs.length; i++) {
    var kind = thumbs[i].getAttribute('data-thumb');
    thumbs[i].insertAdjacentHTML('afterbegin',
      kind === 'inn' ? thumbInn() : kind === 'lighthouse' ? thumbLighthouse() : kind === 'ferry' ? thumbFerry() : '');
  }
})();
