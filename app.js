const grid = document.querySelector('#grid');
const nav = document.querySelector('nav');
const detail = document.querySelector('#detail');
const pin = document.querySelector('#pin');
let category = '전체';
let selected = null;
function renderCards() {
  const query = normalize(search.value);
  const isBrandList = category === '맥주 라인업';
  const list = isBrandList ? brands.filter(brand => normalize(brand.name).includes(query)) : menus.filter(menu =>
    (category === '전체' || menu.cat === category) && [menu.name, menu.alias, menu.keyword || "", booths[menu.g].name, booths[menu.g].code].some(name => normalize(name).includes(query))
  );
  document.querySelector('#count').textContent = list.length;
  grid.replaceChildren();
  if (!list.length) grid.textContent = '검색 결과가 없어요. 다른 메뉴명이나 분류를 선택해 주세요.';
  const groups = new Map();
  grid.classList.toggle('grouped', !isBrandList);
  for (const menu of (isBrandList ? list : list.sort((a,b)=>a.g-b.g))) {
    let container = grid;
    if (!isBrandList) {
      if (!groups.has(menu.g)) {
        const booth = booths[menu.g];
        const section = document.createElement('section');
        const heading = document.createElement('h3');
        const code = document.createElement('span');
        code.textContent = booth.code;
        heading.append(code, booth.name);
        const more = document.createElement("button"); more.className="more"; more.textContent="전체 메뉴 ›"; more.onclick=()=>openBooth(menu.g); heading.append(more);
        const cards = document.createElement('div');
        cards.className = 'booth-menus';
        section.append(heading, cards);
        grid.append(section);
        groups.set(menu.g, cards);
      }
      container = groups.get(menu.g);
    }
    const button = document.createElement('button');
    button.className = isBrandList ? 'card brandCard' : 'card';
    button.setAttribute('aria-pressed', String(menu === selected));
    button.innerHTML = '<img loading="lazy" alt=""><strong></strong>';
    button.querySelector('img').src = menu.img;
    button.querySelector('strong').textContent = menu.name;

    button.onclick = () => showMenu(menu, button);
    container.append(button);
  }
}
function showMenu(menu, button) {
  setSheet(false);
  stopDemo();
  selected = menu;
  const beer = brands.includes(menu);
  const index = beer ? brands.indexOf(menu) : menu.g;
  const booth = beer ? {name:menu.name, code:'B' + String(index + 1).padStart(2, '0'), x:60 + index % 5 * 1.6, y:69 + Math.floor(index/5)*1.1} : booths[index];
  focusBooth(booth);
  detail.hidden = false;
  pin.textContent = booth.code;
  pin.hidden = false;
  pin.style.left = booth.x + '%';
  pin.style.top = booth.y + '%';
  document.querySelector('#reset').hidden = false;
  detail.replaceChildren();
  const title = document.createElement('strong');
  const code = document.createElement('span');
  code.className = 'booth-code';
  code.textContent = booth.code;
  title.append(code, booth.name);
  const route = document.createElement('div');
  route.textContent = beer ? 'E 패밀리 테이블존 · 서브 무대 주변 수제맥주존' : menu.name + ' · A 라이브 피크닉존 북쪽 F&B 부스';
  const note = document.createElement('small');
  function updateWait() {
    note.textContent = !navigator.onLine ? '예시 위치 · 오프라인 · 최신 대기 시간을 확인할 수 없어요.' :
      beer ? '부스 위치는 예시입니다' : '예상 대기 ' + booth.wait + '분 · 17:30 기준 (예시)';
  }
  window.ononline = window.onoffline = updateWait;
  updateWait();
  const demo = document.createElement('button');
  demo.id = 'demo';
  demo.textContent = '경로 미리보기';
  demo.onclick = () => playDemo(booth, demo);
  detail.append(title, route, note, demo);
  if (!beer) { const more=document.createElement("button"); more.className="detailMore"; more.textContent="부스 상세 보기 ›"; more.onclick=()=>openBooth(index); detail.append(more); }
  grid.querySelectorAll('button').forEach(card => card.setAttribute('aria-pressed', String(card === button)));
}
function resetMap() {
  stopDemo();
  selected = null;
  pin.hidden = document.querySelector('#reset').hidden = true;
  setView(1, 0, 0);
  detail.hidden = true;
  detail.textContent = '음식 사진이나 맥주 로고를 눌러 부스를 찾아보세요.';
  grid.querySelectorAll('[aria-pressed=true]').forEach(card => card.setAttribute('aria-pressed','false'));
}
document.querySelector('#reset').onclick = () => setView(1, 0, 0);
for (const name of ['전체', '맥주 라인업', ...new Set(menus.map(menu => menu.cat))]) {
  const tab = document.createElement('button');
  tab.textContent = name;
  tab.setAttribute('aria-pressed', String(name === category));
  tab.onclick = () => {
    category = name;
    search.placeholder = name === '맥주 라인업' ? '맥주 검색' : '메뉴 검색';
    selected = null;
    resetMap();
    for (const sibling of nav.children) sibling.setAttribute('aria-pressed', String(sibling === tab));
    renderCards();
  };
  nav.append(tab);
  if (name === '맥주 라인업') tab.hidden = true;
  if (name === '전체' || name === '맥주 라인업') {
    const major = document.querySelector(name === '전체' ? '#foodTab' : '#beerTab');
    major.onclick = () => {
      search.value = "";
      tab.click();
      nav.hidden = name === '맥주 라인업';
      document.querySelector('#foodTab').setAttribute('aria-pressed', String(!nav.hidden));
      document.querySelector('#beerTab').setAttribute('aria-pressed', String(nav.hidden));
    };
  }
}
const search = document.querySelector('#search');
function normalize(text) {
  return text.replaceAll('슬러시', '슬러쉬').replaceAll('도나츠', '도너츠').normalize('NFC').replace(/\s+/g, '').toLowerCase();
}
search.addEventListener('input', () => {
  selected = null;
  resetMap();
  renderCards();
});
renderCards();

const mapView = document.querySelector('.viewport');
const mapLayer = document.querySelector('.map');
let zoom = 1, offsetX = 0, offsetY = 0;
const fingers = new Map();
function setView(scale, x, y) {
  zoom = Math.max(1, Math.min(5, scale));
  const limitX = Math.max(0, (mapLayer.offsetWidth * zoom - mapView.clientWidth) / 2);
  const limitY = Math.max(0, (mapLayer.offsetHeight * zoom - mapView.clientHeight) / 2);
  offsetX = Math.min(limitX, Math.max(-limitX, x));
  offsetY = Math.min(limitY, Math.max(-limitY, y));
  mapLayer.style.transform = 'translate(' + offsetX + 'px,' + offsetY + 'px) scale(' + zoom + ')';
  pin.style.setProperty('--inverse', 1 / zoom);
  document.querySelector('#reset').hidden = zoom === 1;
}
function focusBooth(booth) {
  const scale = Math.max(zoom, 1.6);
  setView(scale, (0.5 - booth.x / 100) * mapLayer.offsetWidth * scale,
    (0.5 - booth.y / 100) * mapLayer.offsetHeight * scale);
}
function gesture() {
  const [a,b = a] = fingers.values();
  return {x:(a.x+b.x)/2, y:(a.y+b.y)/2, span:Math.hypot(a.x-b.x,a.y-b.y)};
}
mapView.onpointerdown = event => {
  if (event.target.closest('button')) return;
  mapView.setPointerCapture(event.pointerId);
  fingers.set(event.pointerId, {x:event.clientX,y:event.clientY});
};
mapView.onpointermove = event => {
  if (!fingers.has(event.pointerId)) return;
  const old = gesture();
  fingers.set(event.pointerId, {x:event.clientX,y:event.clientY});
  const next = gesture();
  const bounds = mapView.getBoundingClientRect();
  const relativeX = old.x - bounds.left - bounds.width / 2;
  const relativeY = old.y - bounds.top - bounds.height / 2;
  const ratio = old.span ? Math.min(5, Math.max(1, zoom * next.span / old.span)) / zoom : 1;
  setView(zoom * ratio, relativeX + next.x-old.x + (offsetX-relativeX)*ratio,
    relativeY + next.y-old.y + (offsetY-relativeY)*ratio);
};
mapView.onlostpointercapture = mapView.onpointercancel = mapView.onpointerup = e => fingers.delete(e.pointerId);

const walker = document.querySelector('#walker');
let animationFrame = null;
function stopDemo() {
  cancelAnimationFrame(animationFrame);
  animationFrame = null;
  walker.hidden = true;
  document.querySelector("#routeLine").hidden=true;
  const button = document.querySelector('#demo');
  if (button) button.textContent = '경로 미리보기';
}
function playDemo(booth, button) {
  if (animationFrame !== null) {
    stopDemo();
    return;
  }
  setView(1, 0, 0);
  const points = [[49,24], [52,31], [54,42], [booth.x,booth.y]];
  document.querySelector("#routeLine polyline").setAttribute("points",points.map(p=>p.join(",")).join(" "));
  document.querySelector("#routeLine").hidden=false;
  const began = performance.now();
  button.textContent = '미리보기 중지';
  function draw(now) {
    const progress = Math.min(3, (now - began) / 1800);
    const segment = Math.min(2, Math.floor(progress));
    const fraction = progress - segment;
    const [x,y] = points[segment];
    const [nextX,nextY] = points[segment + 1];
    walker.style.left = (x + (nextX-x)*fraction) + '%';
    walker.style.top = (y + (nextY-y)*fraction) + '%';
    walker.hidden = false;
    if (progress < 3) animationFrame = requestAnimationFrame(draw);
    else {
      animationFrame = null;
      button.textContent = '다시 보기';
    }
  }
  draw(began);
}

const sheet = document.querySelector('.catalog');
const handle = document.querySelector('#sheetHandle');
function setSheet(expanded) {
  const wasExpanded = sheet.classList.contains('expanded');
  sheet.classList.toggle('expanded', expanded);
  sheet.classList.toggle('closing', wasExpanded && !expanded);
  if (wasExpanded && !expanded) setTimeout(() => sheet.classList.remove('closing'), 220);
  handle.setAttribute('aria-expanded', String(expanded));
  handle.setAttribute('aria-label', expanded ? '메뉴 영역 축소' : '메뉴 영역 확장');
}
let dragStart = null, suppressClick = false;
handle.addEventListener('pointerdown', e => {
  dragStart = e.clientY; suppressClick = false;
  handle.setPointerCapture(e.pointerId);
});
handle.addEventListener('pointerup', e => {
  if (dragStart === null) return;
  const delta = e.clientY - dragStart; dragStart = null;
  if (Math.abs(delta) > 20) { suppressClick = true; setSheet(delta < 0); }
});
handle.addEventListener('pointercancel', () => { dragStart = null; suppressClick = false; });
handle.addEventListener('click', () => {
  if (suppressClick) { suppressClick = false; return; }
  setSheet(!sheet.classList.contains('expanded'));
});

const bottomNav = document.querySelector(".bottomnav");
function updateNavHeight(){document.querySelector("main").style.setProperty("--nav-height", bottomNav.offsetHeight + "px");}
updateNavHeight();
window.addEventListener("resize", updateNavHeight);
