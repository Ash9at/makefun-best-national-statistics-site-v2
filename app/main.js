// main.js — ハッシュルーティングと描画
import { viewOverview, viewPopulation, viewPyramid, viewEconomy, viewLabor, viewPrices, viewPrefectures, mountPrefectures, viewExplorer, mountExplorer } from './views.js';

const ROUTES = {
  '/': { title: '概要', render: viewOverview },
  '/population': { title: '人口', render: viewPopulation },
  '/pyramid': { title: '年齢ピラミッド', render: viewPyramid },
  '/economy': { title: '経済', render: viewEconomy },
  '/labor': { title: '労働', render: viewLabor },
  '/prices': { title: '物価', render: viewPrices },
  '/prefectures': { title: '47都道府県', render: viewPrefectures, mount: mountPrefectures },
  '/explorer': { title: '指標エクスプローラ', render: viewExplorer, mount: mountExplorer },
};

const app = document.getElementById('app');

function route() {
  const hash = location.hash.replace(/^#/, '') || '/';
  const path = hash.split('?')[0];
  const r = ROUTES[path] || ROUTES['/'];
  document.title = r.title + ' — 日本統計アトラス';
  app.innerHTML = r.render();
  document.querySelectorAll('.nav-link').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + path);
  });
  if (r.mount) r.mount();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
