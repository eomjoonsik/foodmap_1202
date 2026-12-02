const saveDialog = document.querySelector('#saveDialog');
const saveMap = document.querySelector('#saveMap');
const confirmSave = document.querySelector('#confirmSave');
const saveStatus = document.querySelector('#saveStatus');
const cacheName = 'songdo-map-v14-' + new URL('.', location.href).pathname;
const supported = window.isSecureContext && 'caches' in window && 'serviceWorker' in navigator && location.protocol !== 'file:';
const checkTip = '비행기 모드를 켜고 Wi-Fi도 끈 뒤 이 주소를 다시 열어 보세요. 메뉴 사진을 눌러 부스 위치가 뜨면 준비됐어요. 오프라인에서는 최신 대기 시간을 확인할 수 없어요.';
async function saved() {
  if (!supported || !await caches.has(cacheName)) return false;
  return !!await (await caches.open(cacheName)).match('ready.flag');
}
function showSaved() {
  saveMap.textContent = '✓ 저장됨';
  saveStatus.textContent = checkTip;
  confirmSave.textContent = '다시 저장';
}
saved().then(ok => { if (ok) showSaved(); }).catch(() => {});
saveMap.onclick = () => {
  if (!supported) {
    saveStatus.textContent = '웹 지도 저장은 HTTPS 주소 또는 localhost에서 이용할 수 있어요. 내려받은 ZIP은 압축을 모두 풀면 인터넷 없이도 열 수 있어요.';
    confirmSave.hidden = true;
    if (location.protocol !== 'file:') {
      saveStatus.textContent = '이 브라우저에서는 오프라인 저장이 어려워요. 주소를 복사해 Safari나 Chrome에서 열어 주세요.';
      copyLink.hidden = false;
    }
  }
  if (typeof saveDialog.showModal === 'function') saveDialog.showModal();
  else saveDialog.setAttribute('open', '');
};
document.querySelector('#closeSave').onclick = () => typeof saveDialog.close === 'function' ? saveDialog.close() : saveDialog.removeAttribute('open');
confirmSave.onclick = async () => {
  confirmSave.disabled = true;
  saveStatus.textContent = '지도와 메뉴 사진을 저장하고 있어요…';
  try {
    await navigator.serviceWorker.register('./sw.js');
    await navigator.serviceWorker.ready;
    const response = await fetch('./files.json');
    if (!response.ok) throw new Error('manifest');
    const cache = await caches.open(cacheName);
    await cache.addAll(await response.json());
    await cache.put('ready.flag', new Response('ready'));
    showSaved();
  } catch {
    saveStatus.textContent = '저장을 완료하지 못했어요. 인터넷 연결과 기기 저장 공간을 확인한 뒤 다시 시도해 주세요.';
  } finally {
    confirmSave.disabled = false;
  }
};

const copyLink = document.querySelector('#copyLink');
copyLink.onclick = async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    copyLink.textContent = '복사됨 ✓';
  } catch {
    const address = document.querySelector('#copyAddress');
    address.hidden = false;
    address.value = location.href;
    address.focus();
    address.select();
    saveStatus.textContent = '선택한 주소를 길게 눌러 복사해 주세요.';
  }
};
