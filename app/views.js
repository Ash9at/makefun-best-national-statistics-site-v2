// views.js — 各ページの描画
import { SOURCES, POP_TREND, POP_2024, PYRAMID, GDP_NOMINAL, UNEMPLOYMENT, CPI, PREFECTURES, INDICATORS, fmt, man } from './data.js';
import { lineChart, barChart, hbarChart, pyramid, donut } from './charts.js';

function kpi(label, value, sub) {
  return `<div class="kpi"><div class="kpi-label">${label}</div><div class="kpi-value">${value}</div><div class="kpi-sub">${sub}</div></div>`;
}
function src(text) { return `<p class="source">出典：${text}</p>`; }
function h2(title, lead) { return `<h2>${title}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}`; }
function cards(list) {
  return `<div class="card-grid">${list.map((c) => `<a class="card" href="${c.href}"><div class="card-title">${c.title}</div><div class="card-body">${c.body}</div><div class="card-link">${c.link} →</div></a>`).join('')}</div>`;
}

// ---------- 概要 ----------
export function viewOverview() {
  const trend = lineChart({
    data: POP_TREND, x: 'year', y: 'pop', color: '#2f4a7a',
    yLabel: '総人口（千人）', yFmt: (v) => fmt(v),
  });
  return `
  <section class="hero">
    <p class="hero-eyebrow">日本の公的統計を、ひと目で。出典と年つきで。</p>
    <h1>日本統計アトラス</h1>
    <p class="hero-lead">人口・経済・労働・物価——日本の「いま」を数字で読むポータル。すべての数値に総務省・内閣府などの公的統計の出典と年を明記しています。</p>
    <div class="kpi-row">
      ${kpi('総人口', '1億2,380万人', '2024年10月1日現在・前年比−55万人')}
      ${kpi('65歳以上の割合', '29.3%', '2024年10月1日現在・75歳以上は16.8%')}
      ${kpi('名目GDP', '609.3兆円', '2024年（暦年）・前年比＋2.9%')}
      ${kpi('完全失業率', '2.5%', '2024年平均・就業者6,781万人')}
    </div>
  </section>
  <section>
    ${h2('人口は14年連続で減少', '総人口の推移（2015〜2024年）')}
    <div class="chart-box">${trend}</div>
    ${src(SOURCES.pop)}
    <p>2024年10月1日現在の総人口は1億2,380万2千人。前年から55万人（−0.44%）減り、減少は14年連続です。日本人人口は1億2,029万6千人で89万8千人の減少と、減少幅は13年連続で拡大。一方、外国人人口は350万6千人と3年連続で過去最多を更新しています。</p>
  </section>
  <section>
    ${h2('分野から探す', '知りたいテーマを選んでください')}
    ${cards([
      { href: '#/population', title: '人口', body: '総人口の推移、年齢3区分、出生・死亡。日本の人口減少の全体像。', link: '人口を見る' },
      { href: '#/pyramid', title: '年齢ピラミッド', body: '5歳階級・男女別の人口ピラミッド。団塊世代と少子化のかたち。', link: 'ピラミッドを見る' },
      { href: '#/economy', title: '経済', body: '名目GDP 609.3兆円。暦年・年度のGDPと設備投資。', link: '経済を見る' },
      { href: '#/labor', title: '労働', body: '完全失業率2.5%、就業者6,781万人。働く人のいま。', link: '労働を見る' },
      { href: '#/prices', title: '物価', body: '消費者物価指数108.5、前年比＋2.7%。3年連続の上昇。', link: '物価を見る' },
      { href: '#/prefectures', title: '47都道府県', body: '都道府県別の人口ランキングと詳細。あなたの県は？', link: '都道府県を見る' },
      { href: '#/explorer', title: '指標エクスプローラ', body: '29の主要指標を検索・絞り込み。出典と年つきの一覧。', link: '指標を探す' },
    ])}
  </section>
  <section>
    ${h2('数字で見る日本 2024', '主要な数字をひと目で')}
    <table class="data-table">
      <thead><tr><th>指標</th><th>数値</th><th>出典</th></tr></thead>
      <tbody>
        <tr><td>総人口</td><td>1億2,380万2千人</td><td>総務省統計局「人口推計」2024年</td></tr>
        <tr><td>名目GDP</td><td>609.3兆円</td><td>内閣府「国民経済計算」2024年</td></tr>
        <tr><td>完全失業率</td><td>2.5%</td><td>総務省「労働力調査」2024年平均</td></tr>
        <tr><td>消費者物価指数（総合）</td><td>108.5（前年比＋2.7%）</td><td>総務省「消費者物価指数」2024年平均</td></tr>
      </tbody>
    </table>
  </section>`;
}

// ---------- 人口 ----------
export function viewPopulation() {
  const trend = lineChart({
    data: POP_TREND, x: 'year', y: 'pop', color: '#2f4a7a',
    yLabel: '総人口（千人）', yFmt: (v) => fmt(v),
  });
  const d = donut({
    parts: [
      { label: '15歳未満', value: POP_2024.under15 },
      { label: '15〜64歳', value: POP_2024.age15to64 },
      { label: '65歳以上', value: POP_2024.over65, pct: '29.3%' },
    ],
    colors: ['#7fb069', '#2f4a7a', '#c8442c'],
  });
  return `
  ${h2('人口', '日本の人口は2008年をピークに減少が続いています。2024年10月1日現在の総人口は1億2,380万2千人です。')}
  <div class="kpi-row">
    ${kpi('総人口', '1億2,380万人', '2024年10月1日・前年比−55万人（−0.44%）')}
    ${kpi('男性', '6,023万人', '総人口の48.7%')}
    ${kpi('女性', '6,357万人', '総人口の51.3%')}
    ${kpi('外国人人口', '351万人', '前年から34万人増・過去最多')}
  </div>
  <section>
    <h3>総人口の推移（2015〜2024年）</h3>
    <div class="chart-box">${trend}</div>
    ${src(SOURCES.pop)}
    <p>2015年の1億2,709万5千人から2024年の1億2,380万2千人へ、10年で約329万人減少しました。減少は2011年から14年連続です。</p>
  </section>
  <section class="split">
    <div>
      <h3>年齢3区分（2024年10月1日）</h3>
      <div class="chart-box">${d}</div>
    </div>
    <div>
      <table class="data-table">
        <thead><tr><th>区分</th><th>人口</th><th>割合</th></tr></thead>
        <tbody>
          <tr><td>15歳未満</td><td>1,383万人</td><td>11.2%（過去最低）</td></tr>
          <tr><td>15〜64歳（生産年齢人口）</td><td>7,373万人</td><td>59.6%</td></tr>
          <tr><td>65歳以上</td><td>3,624万人</td><td>29.3%</td></tr>
          <tr><td>うち75歳以上</td><td>2,078万人</td><td>16.8%（過去最高）</td></tr>
        </tbody>
      </table>
      ${src(SOURCES.pop)}
      <p>75歳以上の人口は初めて2,000万人を超えました。第1次ベビーブーム（1947〜49年生まれ）の世代がすべて75歳以上になったことが背景にあります。</p>
    </div>
  </section>
  <section>
    <h3>人口の動き（2023年10月〜2024年9月の1年間）</h3>
    <table class="data-table">
      <thead><tr><th>項目</th><th>数値</th></tr></thead>
      <tbody>
        <tr><td>出生児数</td><td>71万7千人</td></tr>
        <tr><td>死亡者数</td><td>160万7千人</td></tr>
        <tr><td>自然増減（出生−死亡）</td><td>−89万0千人</td></tr>
        <tr><td>社会増減（入国−出国など）</td><td>＋34万0千人</td></tr>
        <tr><td>人口増減（計）</td><td>−55万0千人</td></tr>
      </tbody>
    </table>
    ${src(SOURCES.pop)}
    <p>自然増減のマイナス幅が社会増減のプラスを大きく上回り、人口は減少しています。</p>
  </section>`;
}

// ---------- 年齢ピラミッド ----------
export function viewPyramid() {
  const chart = pyramid({ rows: PYRAMID });
  const rows = PYRAMID.map((r) => {
    const t = r.m + r.f;
    return `<tr><td>${r.age}</td><td>${fmt(r.m)}</td><td>${fmt(r.f)}</td><td>${fmt(t)}</td></tr>`;
  }).join('');
  return `
  ${h2('年齢ピラミッド', '2024年10月1日現在の日本人人口を、5歳階級・男女別に見たものです。50〜54歳が最も多く、若い世代ほど細くなる「つぼ型」になっています。')}
  <div class="chart-box">${chart}</div>
  ${src(SOURCES.popDetail)}
  <p>最も人口が多いのは50〜54歳の約961万人（団塊ジュニア世代）。次いで45〜49歳の約854万人、55〜59歳の約834万人と続きます。一方、0〜4歳は約384万人と、50〜54歳の4割ほどです。80歳以上では女性が男性を大きく上回ります。</p>
  <section>
    <h3>5歳階級別人口（日本人人口、2024年10月1日現在）</h3>
    <div class="table-scroll"><table class="data-table">
      <thead><tr><th>年齢</th><th>男（人）</th><th>女（人）</th><th>計（人）</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    ${src(SOURCES.popDetail)}
  </section>`;
}

// ---------- 経済 ----------
export function viewEconomy() {
  const chart = barChart({
    data: GDP_NOMINAL, x: 'year', y: 'gdp', color: '#c8442c',
    yLabel: '名目GDP（兆円）', yFmt: (v) => v.toFixed(1),
  });
  return `
  ${h2('経済', '2024年の名目GDPは609.3兆円と、暦年で初めて600兆円を超えました。実質GDPは前年比＋0.1%と、4年連続のプラス成長です。')}
  <div class="kpi-row">
    ${kpi('名目GDP（暦年）', '609.3兆円', '2024年・前年比＋2.9%・過去最高')}
    ${kpi('実質GDP成長率', '＋0.1%', '2024年（暦年）・4年連続プラス')}
    ${kpi('名目GDP（年度）', '616.9兆円', '2024年度・前年度比＋3.7%')}
    ${kpi('実質GDP成長率（年度）', '＋0.8%', '2024年度・4年連続プラス')}
  </div>
  <section>
    <h3>名目GDPの推移（暦年）</h3>
    <div class="chart-box">${chart}</div>
    ${src(SOURCES.gdp)}
    <p>2024年は賃金と物価がともに上昇するなか、名目GDPが初めて600兆円を超えました。第4四半期（10〜12月期）には年換算で約620兆円と過去最高を記録しています。</p>
  </section>
  <section>
    <h3>2024年の経済を読み解く</h3>
    <table class="data-table">
      <thead><tr><th>項目</th><th>数値</th><th>出典</th></tr></thead>
      <tbody>
        <tr><td>名目GDP（暦年）</td><td>609.3兆円（前年比＋2.9%）</td><td>内閣府「国民経済計算」2024年</td></tr>
        <tr><td>実質GDP（暦年）</td><td>557.4兆円（前年比＋0.1%）</td><td>内閣府「国民経済計算」2024年</td></tr>
        <tr><td>名目GDP（年度）</td><td>616.9兆円（前年度比＋3.7%）</td><td>内閣府「国民経済計算」2024年度</td></tr>
        <tr><td>実質GDP（年度）</td><td>559.8兆円（前年度比＋0.8%）</td><td>内閣府「国民経済計算」2024年度</td></tr>
        <tr><td>民間企業設備投資（名目）</td><td>105.7兆円（過去最高）</td><td>内閣府「国民経済計算」2024年</td></tr>
      </tbody>
    </table>
    ${src(SOURCES.gdp + '／' + SOURCES.gdpFy + '／' + SOURCES.whitePaper)}
    <p>個人消費は名目GDPの5割強を占めます。2024年は企業の設備投資が過去最高を更新し、経済をけん引しました。</p>
  </section>`;
}

// ---------- 労働 ----------
export function viewLabor() {
  const chart = lineChart({
    data: UNEMPLOYMENT, x: 'year', y: 'rate', color: '#2f6fb2',
    yLabel: '完全失業率（%）', yFmt: (v) => v.toFixed(1) + '%',
  });
  return `
  ${h2('労働', '2024年平均の完全失業率は2.5%と、前年から0.1ポイント低下しました。就業者数は6,781万人と4年連続で増加しています。')}
  <div class="kpi-row">
    ${kpi('完全失業率', '2.5%', '2024年平均・前年比−0.1ポイント')}
    ${kpi('完全失業者数', '176万人', '2024年平均・前年比−2万人')}
    ${kpi('就業者数', '6,781万人', '2024年平均・前年比＋34万人')}
    ${kpi('就業率', '61.8%', '2024年度平均・前年度比＋0.4ポイント')}
  </div>
  <section>
    <h3>完全失業率の推移（年平均）</h3>
    <div class="chart-box">${chart}</div>
    ${src(SOURCES.labor)}
    <p>完全失業率はコロナ禍の2020〜2021年に2.8%まで上昇しましたが、その後は低下傾向にあります。2002年の5.4%と比べると、半分以下の水準です。</p>
  </section>
  <section>
    <h3>2024年の働く人</h3>
    <table class="data-table">
      <thead><tr><th>項目</th><th>数値</th><th>出典</th></tr></thead>
      <tbody>
        <tr><td>就業者数</td><td>6,781万人（前年比＋34万人）</td><td>総務省「労働力調査」2024年平均</td></tr>
        <tr><td>完全失業者数</td><td>176万人（前年比−2万人）</td><td>総務省「労働力調査」2024年平均</td></tr>
        <tr><td>正規の職員・従業員数</td><td>3,662万人（前年度比＋40万人）</td><td>総務省「労働力調査」2024年度平均</td></tr>
        <tr><td>非労働力人口</td><td>4,016万人（前年度比−55万人）</td><td>総務省「労働力調査」2024年度平均</td></tr>
      </tbody>
    </table>
    ${src(SOURCES.labor)}
    <p>就業者の増加は女性が中心で、2024年度は女性が33万人増、男性が4万人増でした。産業別では「医療・福祉」が13万人増と最も大きく伸びています。</p>
  </section>`;
}

// ---------- 物価 ----------
export function viewPrices() {
  const chart = lineChart({
    data: CPI, x: 'year', y: 'index', color: '#c8442c',
    yLabel: '消費者物価指数（2020年＝100）', yFmt: (v) => v.toFixed(1),
  });
  const rows = CPI.map((d) => `<tr><td>${d.year}年</td><td>${d.index.toFixed(1)}</td><td>${d.yoy === null ? '—（基準年）' : (d.yoy > 0 ? '＋' : '') + d.yoy.toFixed(1) + '%'}</td></tr>`).join('');
  return `
  ${h2('物価', '2024年平均の消費者物価指数（総合）は108.5と、前年比＋2.7%の上昇。2%を超える上昇は3年連続です。')}
  <div class="kpi-row">
    ${kpi('総合指数', '108.5', '2024年平均（2020年＝100）・前年比＋2.7%')}
    ${kpi('生鮮食品を除く総合', '107.9', '2024年平均・前年比＋2.5%')}
    ${kpi('生鮮食品及びエネルギーを除く総合', '107.0', '2024年平均・前年比＋2.4%')}
  </div>
  <section>
    <h3>消費者物価指数の推移（総合・年平均）</h3>
    <div class="chart-box">${chart}</div>
    ${src(SOURCES.cpi)}
    <p>2021年は前年比−0.2%と下落しましたが、2022年以降は＋2.5%、＋3.3%、＋2.7%と3年連続で2%を超える上昇が続いています。</p>
  </section>
  <section>
    <h3>年平均の指数と前年比</h3>
    <table class="data-table">
      <thead><tr><th>年</th><th>総合指数（2020年＝100）</th><th>前年比</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    ${src(SOURCES.cpi)}
    <p>2024年は食料や教養娯楽などが上昇しました。財は8年連続、サービスは2年連続の上昇です。</p>
  </section>`;
}

// ---------- 47都道府県 ----------
export function viewPrefectures() {
  const sorted = [...PREFECTURES].sort((a, b) => b.pop - a.pop);
  const top10 = sorted.slice(0, 10);
  const chart = hbarChart({
    data: top10, label: 'name', value: 'pop', color: '#2f4a7a',
    valueFmt: (v) => man(v),
  });
  const options = PREFECTURES.map((p) => `<option value="${p.name}">${p.name}</option>`).join('');
  const rows = sorted.map((p, i) => `<tr><td>${i + 1}</td><td>${p.name}</td><td>${fmt(p.pop)}</td><td>${((p.pop / 120295592) * 100).toFixed(2)}%</td></tr>`).join('');
  return `
  ${h2('47都道府県', '都道府県別の日本人人口（2024年10月1日現在）です。東京都が1,346万3千人で最多、鳥取県が52万5千人で最少。都道府県を選ぶと詳細が表示されます。')}
  <section>
    <h3>人口上位10都道府県</h3>
    <div class="chart-box">${chart}</div>
    ${src(SOURCES.popDetail)}
    <p>上位5都府県（東京・神奈川・大阪・愛知・埼玉）で、日本人人口の約37%を占めます。総人口で見ると、東京都は1,417万8千人と全国の11.5%を占めています。</p>
  </section>
  <section>
    <h3>都道府県ピッカー</h3>
    <div class="picker">
      <label for="pref-select">都道府県を選ぶ</label>
      <select id="pref-select">${options}</select>
    </div>
    <div id="pref-detail" class="pref-detail"></div>
  </section>
  <section>
    <h3>47都道府県 人口ランキング</h3>
    <div class="table-scroll"><table class="data-table">
      <thead><tr><th>順位</th><th>都道府県</th><th>日本人人口（人）</th><th>全国に占める割合</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    ${src(SOURCES.popDetail)}
    <p>人口は45都道府県で減少しました。減少率が最も大きいのは秋田県です。</p>
  </section>`;
}

export function mountPrefectures() {
  const sel = document.getElementById('pref-select');
  const box = document.getElementById('pref-detail');
  if (!sel || !box) return;
  const sorted = [...PREFECTURES].sort((a, b) => b.pop - a.pop);
  function render() {
    const p = PREFECTURES.find((x) => x.name === sel.value);
    if (!p) return;
    const rank = sorted.findIndex((x) => x.name === p.name) + 1;
    const share = ((p.pop / 120295592) * 100).toFixed(2);
    const femaleShare = ((p.f / p.pop) * 100).toFixed(1);
    box.innerHTML = `<div class="kpi-row">
      ${kpi(p.name + 'の日本人人口', man(p.pop), '全国第' + rank + '位・全国の' + share + '%')}
      ${kpi('男性', man(p.m), '人口の' + ((p.m / p.pop) * 100).toFixed(1) + '%')}
      ${kpi('女性', man(p.f), '人口の' + femaleShare + '%')}
    </div>
    <p class="source">出典：${SOURCES.popDetail}</p>`;
  }
  sel.value = '東京都';
  sel.addEventListener('change', render);
  render();
}

// ---------- 指標エクスプローラ ----------
export function viewExplorer() {
  const cats = [...new Set(INDICATORS.map((i) => i.cat))];
  const opts = cats.map((c) => `<option value="${c}">${c}</option>`).join('');
  return `
  ${h2('指標エクスプローラ', '収録している29の主要指標を、キーワード検索と分野の絞り込みで探せます。すべての指標に出典と年がついています。')}
  <div class="explorer-controls">
    <input id="ex-q" type="search" placeholder="キーワードで探す（例：GDP、失業率、人口）" aria-label="キーワード検索">
    <select id="ex-cat" aria-label="分野で絞り込む"><option value="">すべての分野</option>${opts}</select>
  </div>
  <p id="ex-count" class="muted"></p>
  <div class="table-scroll"><table class="data-table" id="ex-table">
    <thead><tr><th>分野</th><th>指標</th><th>数値</th><th>時点</th><th>出典</th></tr></thead>
    <tbody id="ex-body"></tbody>
  </table></div>
  <p class="source">出典：各指標の出典欄を参照。数値は公表値のとおり。人口の都道府県値は日本人人口。</p>`;
}

export function mountExplorer() {
  const q = document.getElementById('ex-q');
  const cat = document.getElementById('ex-cat');
  const body = document.getElementById('ex-body');
  const count = document.getElementById('ex-count');
  if (!q || !body) return;
  function render() {
    const query = q.value.trim();
    const c = cat.value;
    const list = INDICATORS.filter((i) => (!c || i.cat === c) && (!query || (i.name + i.value + i.src).includes(query)));
    body.innerHTML = list.map((i) => `<tr><td>${i.cat}</td><td>${i.name}</td><td><strong>${i.value}</strong></td><td>${i.year}</td><td>${i.src}</td></tr>`).join('')
      || '<tr><td colspan="5">該当する指標がありません。キーワードや分野を変えてお試しください。</td></tr>';
    count.textContent = list.length + '件の指標を表示中（全' + INDICATORS.length + '件）';
  }
  q.addEventListener('input', render);
  cat.addEventListener('change', render);
  render();
}
