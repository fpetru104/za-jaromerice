import * as THREE from 'three';

const textureCache = new Map();

/**
 * Vytvoří opakovatelnou procedurální texturu fasády (1 dlaždice = 1 podlaží × ~4 m šířky).
 */
export function getFacadeTexture(style = 'house') {
  const key = `facade:${style}`;
  if (textureCache.has(key)) return textureCache.get(key);

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const palettes = {
    house: { wall: '#f8f6f0', trim: '#ffffff', window: '#334155', glass: '#64748b', plinth: '#a8a29e' },
    historic: { wall: '#faf5e8', trim: '#ffffff', window: '#451a03', glass: '#475569', plinth: '#78716c' },
    commercial: { wall: '#f5f5f4', trim: '#ffffff', window: '#0f172a', glass: '#38bdf8', plinth: '#475569' },
    apartments: { wall: '#f1f5f9', trim: '#ffffff', window: '#1e293b', glass: '#475569', plinth: '#64748b' },
    industrial: { wall: '#cbd5e1', trim: '#e2e8f0', window: '#1e293b', glass: '#334155', plinth: '#475569' },
    garage: { wall: '#e7e5e4', trim: '#f5f5f4', window: '#292524', glass: '#57534e', plinth: '#78716c' },
    hotel_opera: { wall: '#d5cebc', trim: '#f8fafc', window: '#1e293b', glass: '#4b6178', plinth: '#bfb7a3' },
    radnice: { wall: '#d6d0c4', trim: '#efe9da', window: '#1e293b', glass: '#3b4e63', plinth: '#a8a29e' }
  };

  const p = palettes[style] || palettes.house;

  // Základní omítka
  ctx.fillStyle = p.wall;
  ctx.fillRect(0, 0, 256, 256);

  // Jemná struktura omítky / panelů
  for (let i = 0; i < 900; i++) {
    const x = (i * 73) % 256;
    const y = (i * 137) % 256;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)';
    ctx.fillRect(x, y, 3, 3);
  }

  if (style === 'industrial') {
    // Svislé vlnité plechy + horní pásová okna
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    for (let x = 0; x < 256; x += 16) {
      ctx.fillRect(x, 0, 2, 256);
    }
    ctx.fillStyle = p.glass;
    ctx.fillRect(16, 40, 224, 48);
    ctx.strokeStyle = p.trim;
    ctx.lineWidth = 4;
    ctx.strokeRect(16, 40, 224, 48);
  } else if (style === 'garage') {
    // Garážová vrata
    ctx.fillStyle = '#64748b';
    ctx.fillRect(42, 70, 172, 168);
    ctx.strokeStyle = p.trim;
    ctx.lineWidth = 5;
    ctx.strokeRect(42, 70, 172, 168);
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    for (let y = 90; y < 230; y += 18) {
      ctx.fillRect(46, y, 164, 3);
    }
  } else if (style === 'hotel_opera') {
    // Svislé spáry prefabrikovaných panelů + vodorovný mezipatrový pás
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    for (let x = 0; x < 256; x += 64) {
      ctx.fillRect(x, 0, 2, 256);
    }
    ctx.fillStyle = p.plinth;
    ctx.fillRect(0, 232, 256, 24);
    ctx.fillStyle = 'rgba(0,0,0,0.1)';
    ctx.fillRect(0, 230, 256, 3);

    // Pásová okna s bílými rámy po celé šířce podlaží
    const winY = 58;
    const winH = 114;
    ctx.fillStyle = p.trim;
    ctx.fillRect(0, winY - 6, 256, winH + 12);

    const grad = ctx.createLinearGradient(0, winY, 0, winY + winH);
    grad.addColorStop(0, p.glass);
    grad.addColorStop(1, p.window);
    ctx.fillStyle = grad;
    ctx.fillRect(0, winY, 256, winH);

    // Svislé bílé sloupky oken (každých ~1.5 m)
    ctx.fillStyle = p.trim;
    for (let x = 0; x < 256; x += 64) {
      ctx.fillRect(x - 3, winY, 6, winH);
      ctx.fillRect(x + 30, winY, 3, winH);
    }
    // Parapetní plech
    ctx.fillStyle = '#9ca3af';
    ctx.fillRect(0, winY + winH + 6, 256, 6);
  } else if (style === 'radnice') {
    // Funkcionalistická fasáda Radnice přímo jako textura budovy (bez nalepených desek)
    ctx.fillStyle = p.plinth;
    ctx.fillRect(0, 224, 256, 32);
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    ctx.fillRect(0, 222, 256, 3);

    // Svislá funkcionalistická okna se světlým lemováním a hnědým dřevěným detailem
    for (const wx of [26, 98, 170]) {
      ctx.fillStyle = p.trim;
      ctx.fillRect(wx - 5, 42, 66, 132);
      ctx.fillStyle = '#8b5e34';
      ctx.fillRect(wx - 2, 45, 60, 126);

      const grad = ctx.createLinearGradient(wx, 48, wx + 54, 168);
      grad.addColorStop(0, p.glass);
      grad.addColorStop(1, p.window);
      ctx.fillStyle = grad;
      ctx.fillRect(wx + 2, 48, 52, 120);

      // Členění funkcionalistického okna
      ctx.fillStyle = p.trim;
      ctx.fillRect(wx + 26, 48, 4, 120);
      ctx.fillRect(wx + 2, 102, 52, 4);
    }

    // Decentní modrá úřední deska integrovaná v soklu pod prostředním oknem
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(96, 188, 64, 26);
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2;
    ctx.strokeRect(96, 188, 64, 26);
  } else {
    // Spodní římsa / mezipatrový pás
    ctx.fillStyle = p.plinth;
    ctx.fillRect(0, 238, 256, 18);

    // Dvě okna na šířku dlaždice
    const winW = style === 'apartments' ? 68 : 54;
    const winH = style === 'historic' ? 112 : 96;
    const winY = style === 'historic' ? 58 : 68;

    for (const wx of [34, 152]) {
      // Šambrána / rám
      ctx.fillStyle = p.trim;
      ctx.fillRect(wx - 6, winY - 6, winW + 12, winH + 12);

      // Sklo
      const grad = ctx.createLinearGradient(wx, winY, wx + winW, winY + winH);
      grad.addColorStop(0, p.glass);
      grad.addColorStop(1, p.window);
      ctx.fillStyle = grad;
      ctx.fillRect(wx, winY, winW, winH);

      // Kříž okna
      ctx.fillStyle = p.trim;
      ctx.fillRect(wx + winW / 2 - 2, winY, 4, winH);
      ctx.fillRect(wx, winY + winH * 0.45, winW, 4);

      // Parapet
      ctx.fillStyle = p.plinth;
      ctx.fillRect(wx - 8, winY + winH + 4, winW + 16, 7);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  // 1 dlaždice = 6 m šířky × 3.2 m výšky (jedno podlaží)
  tex.repeat.set(1 / 6.0, 1 / 3.2);

  textureCache.set(key, tex);
  return tex;
}

/**
 * Vytvoří opakovatelnou texturu střechy (pálená taška nebo plochý beton).
 */
export function getRoofTexture(style = 'tile') {
  const key = `roof:${style}`;
  if (textureCache.has(key)) return textureCache.get(key);

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  if (style === 'flat') {
    ctx.fillStyle = '#64748b';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1200; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.07)';
      ctx.fillRect((i * 59) % 256, (i * 97) % 256, 3, 3);
    }
  } else {
    // Pálená střešní taška s přirozenou variací odstínů a výraznější kresbou
    ctx.fillStyle = '#c86042';
    ctx.fillRect(0, 0, 256, 256);

    const rowH = 20;
    const colW = 24;
    for (let row = 0; row * rowH < 256; row++) {
      const y = row * rowH;
      const offsetX = (row % 2) * (colW / 2);
      for (let col = -1; col * colW < 256 + colW; col++) {
        const x = col * colW + offsetX;
        const shade = ((row * 31 + col * 17) & 7) - 3;
        ctx.fillStyle = shade > 0 ? `rgba(255,245,230,${shade * 0.025})` : `rgba(30,10,5,${-shade * 0.03})`;
        ctx.fillRect(x, y, colW - 2, rowH - 2);
        ctx.fillStyle = 'rgba(20,8,4,0.28)';
        ctx.fillRect(x + colW - 2, y, 2, rowH);
      }
      ctx.fillStyle = 'rgba(20,8,4,0.34)';
      ctx.fillRect(0, y + rowH - 2, 256, 2);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.repeat.set(1 / 3.2, 1 / 3.2);

  textureCache.set(key, tex);
  return tex;
}

/**
 * Vytvoří realistickou texturu vozovky (zrnitý asfalt, bílé pruhy, dlažba chodníku).
 */
export function getRoadTexture(type = 'asphalt_plain') {
  const key = `road:${type}`;
  if (textureCache.has(key)) return textureCache.get(key);

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (type === 'footway') {
    ctx.fillStyle = '#a3a8ae';
    ctx.fillRect(0, 0, 256, 512);
    for (let i = 0; i < 1600; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)';
      ctx.fillRect((i * 73) % 256, (i * 139) % 512, 3, 3);
    }
    ctx.fillStyle = 'rgba(40,48,58,0.22)';
    for (let y = 0; y < 512; y += 32) ctx.fillRect(0, y, 256, 2);
    ctx.fillRect(0, 0, 8, 512);
    ctx.fillRect(248, 0, 8, 512);
  } else if (type === 'track') {
    ctx.fillStyle = '#8b5e3c';
    ctx.fillRect(0, 0, 256, 512);
    for (let i = 0; i < 2000; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,235,205,0.07)' : 'rgba(30,18,8,0.12)';
      ctx.fillRect((i * 67) % 256, (i * 113) % 512, 4, 4);
    }
  } else {
    // Asfalt s jemnou zrnitostí a opotřebením kolejí
    ctx.fillStyle = type === 'asphalt_marked' ? '#3d444e' : '#4a525e';
    ctx.fillRect(0, 0, 256, 512);

    for (let i = 0; i < 3200; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.045)' : 'rgba(10,14,20,0.09)';
      ctx.fillRect((i * 53) % 256, (i * 197) % 512, 2, 2);
    }

    // Jemné ztmavení v jízdních stopách
    ctx.fillStyle = 'rgba(15,20,28,0.12)';
    ctx.fillRect(46, 0, 44, 512);
    ctx.fillRect(166, 0, 44, 512);

    // Zvýšený světlejší obrubník po stranách vozovky
    ctx.fillStyle = '#7b838e';
    ctx.fillRect(0, 0, 8, 512);
    ctx.fillRect(248, 0, 8, 512);

    if (type === 'asphalt_marked') {
      // Okrajové vodicí čáry + přerušovaná středová čára
      ctx.fillStyle = 'rgba(241,245,249,0.75)';
      ctx.fillRect(14, 0, 5, 512);
      ctx.fillRect(237, 0, 5, 512);

      ctx.fillStyle = 'rgba(248,250,252,0.86)';
      ctx.fillRect(124, 32, 8, 192);
      ctx.fillRect(124, 288, 8, 192);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  // v je v metrech (1 dlaždice = 12 m délky silnice)
  tex.repeat.set(1, 1 / 12.0);

  textureCache.set(key, tex);
  return tex;
}

/**
 * Jemná přírodní textura louky / terénu.
 */
export function getTerrainGrassTexture() {
  const key = 'terrain:grass';
  if (textureCache.has(key)) return textureCache.get(key);

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#e5ead8';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 6500; i++) {
    const x = (i * 89) % 512;
    const y = (i * 151) % 512;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(45,65,30,0.07)';
    ctx.fillRect(x, y, 4, 4);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.repeat.set(360, 360);

  textureCache.set(key, tex);
  return tex;
}

/**
 * Vytvoří plovoucí popisek (Sprite) nad pojmenovanou budovou / dominantou.
 */
export function createBuildingLabel(text, x, y, z) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');

  ctx.font = 'bold 34px system-ui, -apple-system, sans-serif';
  const metrics = ctx.measureText(text);
  const padX = 28;
  const boxW = Math.min(490, Math.max(140, metrics.width + padX * 2));
  const boxX = (512 - boxW) / 2;

  ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
  roundRect(ctx, boxX, 14, boxW, 64, 16);
  ctx.fill();

  ctx.strokeStyle = 'rgba(253, 230, 138, 0.75)';
  ctx.lineWidth = 3;
  roundRect(ctx, boxX, 14, boxW, 64, 16);
  ctx.stroke();

  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 47, 460);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;

  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    depthWrite: false
  });
  const sprite = new THREE.Sprite(mat);
  sprite.position.set(x, y, z);
  sprite.scale.set(18, 3.4, 1);
  return sprite;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}
