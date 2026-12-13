const cpuRaw = [
  ['Intel Core i3', [['i3-530/i3-540/i3-550',0.45,16],['i3-2100/i3-2120/i3-2130',0.58,32],['i3-3220/i3-3240/i3-3250',0.62,32],['i3-4130/i3-4150/i3-4160/i3-4170/i3-4330/i3-4370',0.68,32],['i3-6100/i3-6300',0.72,64],['i3-7100/i3-7300/i3-7350K',0.75,64],['i3-8100/i3-8100F/i3-8350K',0.88,64],['i3-9100/i3-9100F/i3-9350KF',0.91,64],['i3-10100/i3-10100F/i3-10105F/i3-10300',1.04,128],['i3-12100/i3-12100F/i3-12300',1.20,128],['i3-13100/i3-13100F/i3-14100/i3-14100F',1.24,128]]],
  ['Intel Core i5', [['i5-650/i5-750/i5-760',0.54,16],['i5-2300/i5-2400/i5-2500/i5-2500K',0.72,32],['i5-3330/i5-3350P/i5-3450/i5-3470/i5-3470S',0.76,32],['i5-3550/i5-3570/i5-3570K',0.78,32],['i5-4430/i5-4440/i5-4460/i5-4460S',0.82,32],['i5-4570/i5-4590/i5-4590S',0.85,32],['i5-4670/i5-4670K/i5-4690/i5-4690K/i5-5675C',0.89,32],['i5-6400/i5-6500/i5-6600/i5-6600K',0.88,64],['i5-7400/i5-7500/i5-7600/i5-7600K',0.91,64],['i5-8400/i5-8500/i5-8600/i5-8600K',1.04,64],['i5-9400/i5-9400F/i5-9500F/i5-9600K/i5-9600KF',1.08,64],['i5-10400/i5-10400F/i5-10500/i5-10600K/i5-10600KF',1.16,128],['i5-11400/i5-11400F/i5-11500/i5-11600K/i5-11600KF',1.22,128],['i5-12400/i5-12400F/i5-12490F/i5-12500',1.35,128],['i5-12600/i5-12600K/i5-12600KF',1.40,128],['i5-13400/i5-13400F/i5-13490F/i5-13500',1.39,192],['i5-13600K/i5-13600KF',1.50,192],['i5-14400/i5-14400F/i5-14490F/i5-14500',1.43,192],['i5-14600K/i5-14600KF',1.55,192]]],
  ['Intel Core i7', [['i7-860/i7-870/i7-875K',0.62,16],['i7-2600/i7-2600K/i7-2700K',0.82,32],['i7-3770/i7-3770S/i7-3770K',0.88,32],['i7-4770/i7-4770K/i7-4790/i7-4790K/i7-5775C',0.96,32],['i7-6700/i7-6700K',1.00,64],['i7-7700/i7-7700K',1.04,64],['i7-8700/i7-8700K/i7-8086K',1.16,64],['i7-9700/i7-9700F/i7-9700K/i7-9700KF',1.19,64],['i7-10700/i7-10700F/i7-10700K/i7-10700KF',1.25,128],['i7-11700/i7-11700F/i7-11700K/i7-11700KF',1.30,128],['i7-12700/i7-12700F/i7-12700K/i7-12700KF',1.46,128],['i7-13700/i7-13700F/i7-13700K/i7-13700KF',1.55,192],['i7-14700/i7-14700F/i7-14700K/i7-14700KF',1.60,192]]],
  ['Intel Core i9 и Core Ultra', [['i9-9900/i9-9900F/i9-9900K/i9-9900KF/i9-9900KS',1.24,64],['i9-10850K/i9-10900/i9-10900F/i9-10900K/i9-10900KF',1.29,128],['i9-11900K/i9-11900KF',1.33,128],['i9-12900K/i9-12900KF',1.49,128],['i9-13900K/i9-13900KF/i9-14900K/i9-14900KF/i9-14900KS',1.63,192],['Core Ultra 5 245K/Core Ultra 5 245KF/Core Ultra 7 265K/Core Ultra 9 285K',1.61,192]]],
  ['Intel Xeon', [['Xeon E3-1230 v2/E3-1240 v2/E3-1270 v2',0.86,32],['Xeon E3-1230 v3/E3-1240 v3/E3-1270 v3',0.93,32],['Xeon E5-2650 v2/E5-2689/E5-1650 v2',0.85,128],['Xeon E5-2640 v3/E5-2650 v4/E5-2670 v3/E5-2680 v4/E5-2666 v3',0.98,128]]],
  ['AMD FX и Ryzen', [['AMD FX-4300/FX-6300/FX-8300/FX-8350',0.68,32],['Ryzen 3 1200/Ryzen 3 2200G/Ryzen 3 3200G/Ryzen 3 3100',0.84,64],['Ryzen 5 1400/Ryzen 5 1600/Ryzen 5 1600AF/Ryzen 5 2600/Ryzen 5 2600X',0.98,64],['Ryzen 5 3400G/Ryzen 5 4500/Ryzen 5 4600G',1.00,64],['Ryzen 5 3500X/Ryzen 5 3600/Ryzen 5 3600X/Ryzen 5 5500/Ryzen 5 5600G',1.16,128],['Ryzen 5 5600/Ryzen 5 5600X',1.32,128],['Ryzen 7 5700X/Ryzen 7 5800X/Ryzen 9 5900X',1.40,128],['Ryzen 7 5700X3D/Ryzen 7 5800X3D',1.54,128],['Ryzen 5 7500F/Ryzen 5 7600/Ryzen 5 7600X/Ryzen 7 7700/Ryzen 5 9600X',1.50,192],['Ryzen 7 7800X3D/Ryzen 7 9800X3D',1.68,192]]]
];

const gpuRaw = [
  ['NVIDIA GTX 600 / 700 / 900', [['GTX 650 1GB/GTX 650 Ti 2GB/GTX 660 2GB/GTX 660 Ti 2GB/GTX 670 2GB/GTX 680 2GB',0.38],['GTX 750 2GB/GTX 750 Ti 2GB/GTX 760 2GB/GTX 770 2GB/GTX 780 3GB/GTX 780 Ti 3GB',0.48],['GTX 950 2GB/GTX 960 2GB/GTX 960 4GB',0.55],['GTX 970 4GB/GTX 980 4GB/GTX 980 Ti 6GB',0.82]]],
  ['NVIDIA GTX 10 / 16 серия', [['GT 1030 2GB/GTX 1050 2GB/GTX 1050 Ti 4GB',0.50],['GTX 1060 3GB',0.76],['GTX 1060 6GB',0.74],['GTX 1650 4GB/GTX 1650 Super 4GB',0.82],['GTX 1660 6GB/GTX 1660 Super 6GB/GTX 1660 Ti 6GB',0.96],['GTX 1070 8GB',0.95],['GTX 1070 Ti 8GB',1.08],['GTX 1080 8GB/GTX 1080 Ti 11GB',1.28]]],
  ['NVIDIA RTX 20 / 30 / 40 / 50', [['RTX 2060 6GB/RTX 2060 Super 8GB/RTX 2070 8GB/RTX 2070 Super 8GB/RTX 2080 8GB/RTX 2080 Ti 11GB',1.36],['RTX 3050 6GB/RTX 3050 8GB',1.06],['RTX 3060 8GB/RTX 3060 12GB',1.34],['RTX 3060 Ti 8GB/RTX 3070 8GB/RTX 3070 Ti 8GB',1.62],['RTX 3080 10GB/RTX 3080 Ti 12GB/RTX 3090 24GB',2.02],['RTX 4060 8GB/RTX 4060 Ti 8GB/RTX 4060 Ti 16GB',1.56],['RTX 4070 12GB/RTX 4070 Super 12GB/RTX 4070 Ti/RTX 4070 Ti Super 16GB',2.12],['RTX 4080/RTX 4080 Super 16GB/RTX 4090 24GB/RTX 5070/RTX 5080/RTX 5090',2.65]]],
  ['AMD Radeon и Intel Arc', [['Radeon HD 7770/HD 7850/HD 7870/R9 270X/R9 280X/R9 380/RX 550/RX 560 4GB',0.48],['Radeon RX 470 4GB/RX 570 4GB/RX 570 8GB/RX 480 8GB/RX 580 8GB/RX 590 8GB',0.82],['Radeon RX 5500 XT/RX 5600 XT/RX 5700/RX 5700 XT',1.22],['Radeon RX 6500 XT/RX 6600 8GB/RX 6600 XT/RX 6650 XT',1.30],['Radeon RX 6700 XT/RX 6750 XT/RX 6800/RX 6800 XT/RX 6900 XT',1.78],['Radeon RX 7600/RX 7700 XT/RX 7800 XT/RX 7900 GRE/RX 7900 XTX/RX 9070 XT',1.95],['Intel Arc A380/A580/A750/A770/B580',1.32]]]
];

const rams = [['4 ГБ (4×1)',0.68,4],['8 ГБ (8×1)',0.84,8],['8 ГБ (4×2)',0.91,8],['16 ГБ (16×1)',0.94,16],['16 ГБ (8×2)',1.00,16],['32 ГБ (16×2)',1.04,32],['64 ГБ (32×2)',1.05,64]];
const mainGames = [['Counter-Strike 2',120,96,76],['GTA V',110,88,68],['Мир Танков',140,115,92],['Ведьмак 3',92,72,58],['Cyberpunk 2077',58,46,36],['Fortnite',115,88,65]];
const allGames = [['Dota 2',135,108,85],['Valorant',185,150,120],['Rust',76,60,48],['Red Dead Redemption 2',72,58,46],['PUBG',102,82,64],['Apex Legends',115,90,72],['Call of Duty: Warzone',82,65,50],['Forza Horizon 5',96,78,62],['Metro Exodus',76,60,48],['BeamNG.drive',75,58,45],['Atomic Heart',82,66,52],['Hogwarts Legacy',66,52,40],['S.T.A.L.K.E.R. 2',52,40,30],['Escape from Tarkov',70,56,44],['DayZ',95,75,58],['War Thunder',140,112,88],['Genshin Impact',115,95,78],['Minecraft (шейдеры)',90,70,54],['Far Cry 6',78,62,50],['Resident Evil 4 Remake',82,66,52],['God of War',74,60,48],['Spider-Man Remastered',78,62,50],['The Last of Us Part I',56,44,34],['Baldur’s Gate 3',80,64,50],['Elden Ring',76,62,52],['Battlefield 2042',78,62,48],['Rainbow Six Siege',165,132,105],['World of Warcraft',120,95,74],['Overwatch 2',150,120,95],['Euro Truck Simulator 2',105,82,64],['Helldivers 2',68,54,42],['Ghost of Tsushima',74,60,48]];

function fillGroups(el, groups, def, hasRam) {
  el.innerHTML = '';
  groups.forEach(g => {
    const og = document.createElement('optgroup');
    og.label = g[0];
    g[1].forEach(it => {
      it[0].split('/').forEach(m => {
        const o = document.createElement('option');
        o.value = it[1];
        if (hasRam) o.dataset.maxram = it[2];
        o.textContent = m.trim();
        if (o.textContent === def) o.selected = true;
        og.appendChild(o);
      });
    });
    el.appendChild(og);
  });
}

function updateRam() {
  const c = document.getElementById('selCpu');
  const max = parseInt(c.options[c.selectedIndex].dataset.maxram || 64);
  const r = document.getElementById('selRam');
  const prev = r.options[r.selectedIndex] ? parseInt(r.options[r.selectedIndex].dataset.gb) : 16;
  r.innerHTML = '';
  let idx = 0;
  rams.forEach(x => {
    if (x[2] <= max) {
      const o = document.createElement('option');
      o.value = x[1]; o.dataset.gb = x[2]; o.textContent = x[0];
      r.appendChild(o);
      if (x[2] <= prev) idx = r.options.length - 1;
    }
  });
  r.selectedIndex = idx;
}

function calcFps() {
  updateRam();
  const cpu = parseFloat(document.getElementById('selCpu').value);
  const gpu = parseFloat(document.getElementById('selGpu').value);
  const ram = parseFloat(document.getElementById('selRam').value);
  const kLow = Math.pow(cpu, 0.60) * Math.pow(gpu, 0.45) * ram;
  const kMed = Math.pow(cpu, 0.35) * Math.pow(gpu, 0.70) * ram;
  const kHigh = Math.pow(cpu, 0.15) * Math.pow(gpu, 0.90) * ram;
  const tb = document.getElementById('fpsBody');
  tb.innerHTML = '';
  mainGames.forEach(g => {
    const tr = document.createElement('tr');
    [g[0], Math.round(g[1]*kLow)+' FPS', Math.round(g[2]*kMed)+' FPS', Math.round(g[3]*kHigh)+' FPS'].forEach((v, i) => {
      const td = document.createElement('td');
      td.textContent = v;
      if (i === 0) td.style.fontWeight = '700';
      if (i === 3) td.className = 'fps-hi';
      tr.appendChild(td);
    });
    tb.appendChild(tr);
  });
  const cg = allGames[parseInt(document.getElementById('selGame').value || 0)];
  document.getElementById('cLow').textContent = Math.round(cg[1]*kLow) + ' FPS';
  document.getElementById('cMed').textContent = Math.round(cg[2]*kMed) + ' FPS';
  document.getElementById('cHigh').textContent = Math.round(cg[3]*kHigh) + ' FPS';
}

function selectByText(el, text) {
  for (let i = 0; i < el.options.length; i++) {
    if (el.options[i].textContent === text) { el.selectedIndex = i; return; }
  }
}

function setPresetByName(c, g, r) {
  selectByText(document.getElementById('selCpu'), c);
  updateRam();
  selectByText(document.getElementById('selGpu'), g);
  selectByText(document.getElementById('selRam'), r);
  calcFps();
}

fillGroups(document.getElementById('selCpu'), cpuRaw, 'i5-3550', true);
fillGroups(document.getElementById('selGpu'), gpuRaw, 'GTX 1060 6GB', false);
const gEl = document.getElementById('selGame');
allGames.forEach((x, i) => { const o = document.createElement('option'); o.value = i; o.textContent = x[0]; gEl.appendChild(o); });
calcFps();
      tr.appendChild(td);
    });
    tb.appendChild(tr);
  });
  const cg = allGames[parseInt(document.getElementById('selGame').value || 0)];
  document.getElementById('cLow').textContent = Math.round(cg[1]*kLow) + ' FPS';
  document.getElementById('cMed').textContent = Math.round(cg[2]*kMed) + ' FPS';
  document.getElementById('cHigh').textContent = Math.round(cg[3]*kHigh) + ' FPS';
}

function selectByText(el, text) {
  for (let i = 0; i < el.options.length; i++) {
    if (el.options[i].textContent === text) { el.selectedIndex = i; return; }
  }
}

function setPresetByName(c, g, r) {
  selectByText(document.getElementById('selCpu'), c);
  updateRam();
  selectByText(document.getElementById('selGpu'), g);
  selectByText(document.getElementById('selRam'), r);
  calcFps();
}

fillGroups(document.getElementById('selCpu'), cpuRaw, 'i5-3550', true);
fillGroups(document.getElementById('selGpu'), gpuRaw, 'GTX 1060 6GB', false);
const gEl = document.getElementById('selGame');
allGames.forEach((x, i) => { const o = document.createElement('option'); o.value = i; o.textContent = x[0]; gEl.appendChild(o); });
calcFps();
