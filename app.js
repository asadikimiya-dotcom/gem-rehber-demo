/* GEM Rehber demo: the panel's look and menu over made-up data (data.js). No server, no sign-in, nothing leaves the browser. */
(function () {
  'use strict';
  const { PRODUCTS, CUSTOMERS, PROSPECTS, FX } = window.DEMO, MAP = window.TR_MAP, html = document.documentElement;
  const $ = s => document.querySelector(s);
  const LS = {
    get(k, d) { try { return JSON.parse(localStorage.getItem('gemdemo_' + k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('gemdemo_' + k, JSON.stringify(v)); } catch { /* private mode */ } },
  };
  const L4 = ['tr', 'en', 'fa', 'ar'];
  let lang = LS.get('lang', 'tr');
  if (!L4.includes(lang)) lang = 'tr';
  const t = (...a) => a[L4.indexOf(lang)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = (n, d = 0) => new Intl.NumberFormat('tr-TR', { maximumFractionDigits: d, minimumFractionDigits: d }).format(n);
  const tl = n => `<bdi dir="ltr">${num(n)} ₺</bdi>`, usd = n => `<bdi dir="ltr">${num(n, 2)} $</bdi>`;
  const LOC = { tr: 'tr-TR', en: 'en-GB', fa: 'fa-IR-u-ca-gregory', ar: 'ar-EG-u-ca-gregory' };
  const date = (d, o) => new Intl.DateTimeFormat(LOC[lang], o).format(d);
  const plus = n => { const d = new Date(); d.setDate(d.getDate() + n); return d; };
  const dm = d => date(d, { day: 'numeric', month: 'long' }), fold = s => s.toLocaleLowerCase('tr');
  const prov = Object.fromEntries(MAP.map(x => [x.p, x.n])), sum = (a, f) => a.reduce((x, y) => x + f(y), 0);
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const IC = {
    flag: '<path d="M5 21V4h11l-1.5 4L16 12H5"/>',
    trade: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18"/>',
    chev: '<path d="M6 9l6 6 6-6"/>', menu: '<path d="M4 6h16M4 12h16M4 18h16"/>', mini: '<path d="M4 5h16v14H4zM9 5v14"/>',
    ozim: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>',
    bugun: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    musteri: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M17 14c2.5 0 4.5 2 4.5 4.5"/>',
    teklif: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
    urun: '<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
    satis: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', hunter: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>',
    hafta: '<path d="M12 3l7 8-7 10-7-10z"/><path d="M5 11h14"/>',
    siparis: '<path d="M3 4h2.5l2.6 10.5h9.6L20 7H7"/><circle cx="9.5" cy="18.5" r="1.4"/><circle cx="16.5" cy="18.5" r="1.4"/>',
  };
  const W = {   // words used in more than one place
    customers: () => t('Müşteriler', 'Customers', 'مشتریان', 'العملاء'), stock: () => t('Stok', 'Stock', 'موجودی', 'المخزون'),
    trade: () => t('Ticaret', 'Trade', 'بازرگانی', 'التجارة'), all: () => t('Tümü', 'All', 'همه', 'الكل'),
    bal: () => t('Bakiye', 'Balance', 'مانده', 'الرصيد'), pcs: () => t('adet', 'pcs', 'عدد', 'قطعة'),
    map: () => t('Türkiye haritası', 'Map of Turkey', 'نقشهٔ ترکیه', 'خريطة تركيا'), product: () => t('Ürün', 'Product', 'کالا', 'المنتج'),
  };
  const TABS = () => [
    ['ozim', 'Ozim'], ['bugun', t('Anasayfa', 'Home', 'صفحه اصلی', 'الرئيسية')], ['musteri', W.customers()],
    ['teklif', t('Fiyat listesi', 'Price list', 'لیست قیمت', 'قائمة الأسعار')], ['urun', W.stock()],
    ['satis', t('Satış analizi', 'Sales analysis', 'تحلیل فروش', 'تحليل المبيعات')], ['hunter', t('Potansiyel müşteriler', 'Prospects', 'مشتریان بالقوه', 'العملاء المحتملون')],
    ['hafta', t('Satış koçu', 'Sales coach', 'مربی فروش', 'مدرب المبيعات')], ['siparis', t('Sipariş', 'Ordering', 'سفارش‌گذاری', 'الطلبات')],
  ];
  const S = { tab: 'bugun', q: '', region: 0, prov: 0, tier: 1, pay: 'cash', grp: 'all', sel: new Set(), brand: '', dep: '', asc: false, tgt: 'all', hq: '', hcity: '', coach: 'week', folded: LS.get('fold', {}) };
  let done = LS.get('done', []), own = LS.get('own', []), called = LS.get('called', []), status = LS.get('status', {}), approved = LS.get('approved', []);

  /* ---------- pieces ---------- */
  const chip = (act, v, label, on) => `<button type="button" class="d-chip" data-act="${act}" data-v="${esc(v)}" aria-pressed="${!!on}">${label}</button>`;
  const row = (label, inner) => `<div class="d-row"><small>${label}</small><div>${inner}</div></div>`;
  const card = (title, body, side = '') => `<section class="d-card"><div class="d-h"><h2>${title}</h2>${side ? `<span>${side}</span>` : ''}</div>${body}</section>`;
  const more = (title, sub, body) => `<details class="d-card"><summary><div class="d-h"><h2>${title}</h2></div><p>${sub}</p></summary>${body}</details>`;
  const kpi = a => `<div class="d-kpis">${a.map(([v, l]) => `<div><b>${v}</b><small>${l}</small></div>`).join('')}</div>`;
  const table = (heads, rows) => `<div class="d-scroll"><table><thead><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const badge = ([l, c]) => `<em class="d-badge ${c}">${l}</em>`;
  const ST = { ok: () => [t('Aktif', 'Active', 'فعال', 'نشط'), 'ok'], slow: () => [t('Yavaşlayan', 'Slowing', 'کند شده', 'متباطئ'), 'warn'], cash: () => [t('Peşin', 'Cash only', 'فقط نقدی', 'نقدًا فقط'), 'bad'] };
  const late = c => c.late && c.bal;
  const cust = c => `<button type="button" class="d-item" data-act="cust" data-v="${c.id}"><span><b>${c.n}</b> <small>${prov[c.p]}</small><br>${badge(ST[c.st]())} <small>${t(`son alım ${c.last} gün önce`, `last order ${c.last} days ago`, `آخرین خرید ${c.last} روز پیش`, `آخر شراء قبل ${c.last} يومًا`)}</small></span><span class="d-end"><small>${W.bal()}</small><b>${tl(c.bal)}</b></span></button>`;
  const none = () => `<p class="d-note">${t('Sonuç yok.', 'No results.', 'نتیجه‌ای نیست.', 'لا توجد نتائج.')}</p>`;

  const REG = { 1: [10, 11, 16, 17, 22, 34, 39, 41, 54, 59, 77], 2: [3, 9, 20, 35, 43, 45, 48, 64], 3: [1, 7, 15, 31, 32, 33, 46, 80], 4: [6, 18, 26, 38, 40, 42, 50, 51, 58, 66, 68, 70, 71], 5: [5, 8, 14, 19, 28, 29, 37, 52, 53, 55, 57, 60, 61, 67, 69, 74, 78, 81], 6: [4, 12, 13, 23, 24, 25, 30, 36, 44, 49, 62, 65, 75, 76], 7: [2, 21, 27, 47, 56, 63, 72, 73, 79] };
  const regOf = p => +(Object.keys(REG).find(r => REG[r].includes(p)) || 0);
  const REGN = () => ['', t('Marmara', 'Marmara', 'مرمره', 'مرمرة'), t('Ege', 'Aegean', 'اژه', 'إيجة'), t('Akdeniz', 'Mediterranean', 'مدیترانه', 'المتوسط'), t('İç Anadolu', 'Central Anatolia', 'آناتولی مرکزی', 'وسط الأناضول'),
    t('Karadeniz', 'Black Sea', 'دریای سیاه', 'البحر الأسود'), t('Doğu Anadolu', 'Eastern Anatolia', 'آناتولی شرقی', 'شرق الأناضول'), t('Güneydoğu Anadolu', 'Southeastern Anatolia', 'آناتولی جنوب‌شرقی', 'جنوب شرق الأناضول')];

  const tasks = () => [
    ...own.map(x => ({ id: 'o' + x.id, n: esc(x.n), s: t('Kendi eklediğin iş', 'Added by you', 'کار اضافه‌شدهٔ شما', 'مهمة أضفتها أنت') })),
    ...CUSTOMERS.slice(3, 9).map(c => ({ id: 'c' + c.id, n: c.n, s: t(`Ara: son alım ${c.last} gün önce`, `Call: last order ${c.last} days ago`, `تماس: آخرین خرید ${c.last} روز پیش`, `اتصل: آخر شراء قبل ${c.last} يومًا`) })),
  ];

  /* ---------- views ---------- */
  const V = {
    ozim() {
      const L = CUSTOMERS.slice(0, 12).sort((a, b) => b.bal - a.bal);
      return card(t('Bana devredilen müşteriler', 'Customers handed to me', 'مشتریان واگذارشده به من', 'العملاء المسندون إليّ'), `<p class="d-note">${L.length} · ${W.bal()} ${tl(sum(L, c => c.bal))}</p>${L.map(cust).join('')}`);
    },

    bugun() {
      const T = tasks(), open = T.filter(x => !done.includes(x.id)), cur = open[0], d = T.length - open.length;
      const od = CUSTOMERS.filter(late), idle = CUSTOMERS.filter(c => c.last > 60).sort((a, b) => b.y - a.y);
      const chq = [2, 4, 6].map((n, i) => [CUSTOMERS[i + 10], plus(n), 45000 * (i + 2)]), what = t('Ne yapılacak', 'What to do', 'چه کاری', 'ما المطلوب');
      return `<div class="d-top"><div><h1>${date(new Date(), { day: 'numeric', month: 'long', year: 'numeric' })}</h1><p>${date(new Date(), { weekday: 'long' })}</p></div><div class="d-ring" style="--v:${d / T.length * 100}%"><b dir="ltr">${d}/${T.length}</b></div></div>
      <section class="d-card d-task"><em class="d-badge on">${t('GÖREVLER', 'TASKS', 'وظایف', 'المهام')}</em>${cur
        ? `<h2>${cur.n}</h2><p>${cur.s}</p><button type="button" class="d-btn" data-act="done" data-v="${cur.id}">${t('Tamam', 'Done', 'انجام شد', 'تم')} ✓</button>`
        : `<h2>${t('Bugünün işleri bitti', 'Today’s tasks are done', 'کارهای امروز تمام شد', 'انتهت مهام اليوم')}</h2><button type="button" class="d-btn ghost" data-act="reset">${t('Baştan başlat', 'Start again', 'از اول', 'ابدأ من جديد')}</button>`}</section>
      <details class="d-card"><summary><div class="d-h"><h2 class="d-link">+ ${t('Yeni iş ekle', 'Add a task', 'افزودن کار', 'إضافة مهمة')}</h2></div></summary><form id="addtask" class="d-form"><input name="n" required maxlength="120" aria-label="${what}" placeholder="${what}"><button class="d-btn">${t('Ekle', 'Add', 'افزودن', 'إضافة')}</button></form></details>
      ${more(t('Bu hafta tahsilat', 'Collections this week', 'وصولی این هفته', 'تحصيلات هذا الأسبوع'), `${t('Çek', 'Cheques', 'چک', 'شيكات')}: 3 · ${tl(sum(chq, x => x[2]))} · ${t('vadesi geçmiş', 'overdue', 'سررسید گذشته', 'متأخرة')}: ${od.length}`, chq.map(([c, w, a]) => `<div class="d-line"><span>${c.n}</span><small>${dm(w)}</small><b>${tl(a)}</b></div>`).join(''))}
      ${more(t('Arama zamanı', 'Time to call', 'وقت تماس', 'وقت الاتصال'), `${idle.length} ${t('müşteri bir süredir almıyor', 'customers have not ordered for a while', 'مشتری مدتی است خرید نکرده‌اند', 'عملاء لم يشتروا منذ مدة')}`, idle.map(cust).join(''))}
      <div class="d-alert">${od.slice(0, 4).map(c => `<span><b>${c.n}</b> ${t(`${c.late} gün gecikme`, `${c.late} days late`, `${c.late} روز تأخیر`, `تأخير ${c.late} يومًا`)}</span>`).join('')}</div>`;
    },

    musteri() {
      const N = REGN(), list = CUSTOMERS.filter(c => (!S.region || regOf(c.p) === S.region) && (!S.prov || c.p === S.prov)).sort((a, b) => b.y - a.y);
      const paths = MAP.map(m => `<path d="${esc(m.d)}" class="r${regOf(m.p)}${S.prov === m.p ? ' on' : ''}${S.region && regOf(m.p) !== S.region ? ' off' : ''}" data-act="prov" data-v="${m.p}"><title>${esc(m.n)}: ${CUSTOMERS.filter(c => c.p === m.p).length}</title></path>`).join('');
      return card(W.map(), `<p class="d-note">${t('İle dokun: o ilin müşterileri', 'Pick a province to see its customers', 'روی استان بزنید تا مشتریانش را ببینید', 'اختر ولاية لعرض عملائها')}</p><div class="d-chips">${chip('region', 0, W.all(), !S.region && !S.prov)}${[1, 2, 3, 4, 5, 6, 7].map(r => chip('region', r, `<i class="d-dot r${r}"></i>${N[r]}`, S.region === r)).join('')}</div><svg class="d-map" viewBox="15 140 1020 520" role="img" aria-label="${W.map()}">${paths}</svg>`)
        + card(S.prov ? prov[S.prov] : S.region ? N[S.region] : W.customers(), list.map(cust).join('') || none(), `${list.length} · ${tl(sum(list, c => c.y))}`);
    },

    teklif() {
      const G = [...new Set(PRODUCTS.map(p => p.g))].map(g => ({ g, n: PRODUCTS.filter(p => p.g === g).length, cat: PRODUCTS.find(p => p.g === g).cat })).filter(x => S.grp === 'all' || x.cat === S.grp);
      const K = t('bin', 'K', 'هزار', 'ألف'), cats = [['all', W.all()], ['led', 'LED'], ['out', t('Dış mekan', 'Outdoor', 'فضای باز', 'خارجي')], ['in', t('İç mekan', 'Indoor', 'فضای داخلی', 'داخلي')], ['v5', '5V']];
      return card(t('Fiyat listesi (PDF)', 'Price list (PDF)', 'لیست قیمت (PDF)', 'قائمة الأسعار (PDF)'),
        row(t('KADEME', 'TIER', 'پله', 'الشريحة'), ['10–20', '20–50', '50–100'].map((r, i) => chip('tier', i, `${t('Liste', 'List', 'لیست', 'قائمة')} ${i + 1} · <bdi dir="ltr">${r}</bdi> ${K}`, S.tier === i)).join(''))
        + row(t('ÖDEME', 'PAYMENT', 'پرداخت', 'الدفع'), chip('pay', 'cash', t('Nakit / Kredi Kartı', 'Cash / Card', 'نقدی / کارت', 'نقد / بطاقة'), S.pay === 'cash') + chip('pay', 'term', t('Vade (4 ay çek)', 'Term (4-month cheque)', 'مدت‌دار (چک ۴ ماهه)', 'آجل (شيك 4 أشهر)'), S.pay === 'term'))
        + row(t('GRUP', 'GROUP', 'گروه', 'المجموعة'), cats.map(([k, l]) => chip('grp', k, l, S.grp === k)).join(''))
        + `<div class="d-grid">${G.map(x => `<label class="d-pick"><span class="d-ph">${svg(x.cat === 'led' ? IC.hafta : IC.urun)}</span><span><b>Demo ${x.g}</b><small>${x.n} ${t('model', 'models', 'مدل', 'طراز')}</small></span><input type="checkbox" data-pick="${x.g}" ${S.sel.has(x.g) ? 'checked' : ''}></label>`).join('')}</div>
        <div class="d-bar"><span><small>${t('SEÇİLEN', 'SELECTED', 'انتخاب‌شده', 'المحدد')}</small><b>${S.sel.size}</b></span><button type="button" class="d-btn" data-act="pdf" ${S.sel.size ? '' : 'disabled'}>${t('Listeyi aç / yazdır', 'Open / print the list', 'باز کردن / چاپ لیست', 'فتح / طباعة القائمة')}</button></div>`);
    },

    urun() {
      const tot = p => p.tic + p.ant, list = PRODUCTS.filter(p => (!S.brand || p.brand === S.brand) && (!S.dep || p[S.dep] > 0)).sort((a, b) => (tot(b) - tot(a)) * (S.asc ? -1 : 1));
      const deps = [['tic', t('Ticari depo', 'Main warehouse', 'انبار تجاری', 'المستودع التجاري')], ['ant', t('Antrepo', 'Bonded', 'انبار گمرکی', 'مستودع جمركي')], ['yol', t('Yolda', 'In transit', 'در راه', 'في الطريق')]];
      const state = p => {
        const mo = tot(p) / p.m;
        return !p.tic && p.ant ? [t('ANTREPO', 'BONDED', 'گمرک', 'جمركي'), 'warn'] : mo < 1.5 ? [t('AZALDI', 'LOW', 'رو به اتمام', 'منخفض'), 'bad'] : mo > 8 ? [t('YAVAŞ', 'SLOW', 'کندفروش', 'بطيء'), 'warn'] : [t('Normal', 'Normal', 'عادی', 'عادي'), 'ok'];
      };
      return `<h1 class="d-title">${W.stock()}</h1>`
        + row(t('MARKA', 'BRAND', 'برند', 'العلامة'), chip('brand', '', W.all(), !S.brand) + ['Demo A', 'Demo B', 'Demo C'].map(b => chip('brand', b, b, S.brand === b)).join(''))
        + row(t('DEPO', 'WAREHOUSE', 'انبار', 'المستودع'), chip('dep', '', W.all(), !S.dep) + deps.map(([k, l]) => chip('dep', k, l, S.dep === k)).join(''))
        + row(t('SIRALA', 'SORT', 'ترتیب', 'الترتيب'), chip('sort', 0, `${W.stock()} ↓`, !S.asc) + chip('sort', 1, `${W.stock()} ↑`, S.asc))
        + `<p class="d-note">${list.length} ${t('ürün', 'products', 'کالا', 'منتجًا')}</p>`
        + (list.map(p => `<div class="d-item"><span><b>${p.n}</b><br>${badge(state(p))} <small>${deps.map(([k, l]) => `${l} ${num(p[k])}`).join(' · ')} · ${t('ayda', 'per month', 'ماهانه', 'شهريًا')} ~${num(p.m)}</small></span><span class="d-end"><b>${num(tot(p))} ${W.pcs()}</b></span></div>`).join('') || none());
    },

    satis() {
      const mon = Array.from({ length: 12 }, (_, i) => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - 11 + i); return [date(d, { month: 'short' }), sum(CUSTOMERS, c => c.months[i])]; }), mx = Math.max(...mon.map(x => x[1]));
      const st = c => c.months[11] === 0 ? 'no' : c.months[11] < c.target ? 'low' : 'hit';
      const N = { no: [t('almadı', 'no order', 'خرید نکرده', 'لم يشترِ'), 'bad'], low: [t('hedef altı', 'below target', 'زیر هدف', 'دون الهدف'), 'warn'], hit: [t('hedefte', 'on target', 'به هدف رسیده', 'حقق الهدف'), 'ok'] };
      const list = CUSTOMERS.filter(c => S.tgt === 'all' || st(c) === S.tgt).sort((a, b) => b.target - a.target), sale = Math.round(mon[11][1] / 4);
      return card(t('Haftalık rapor', 'Weekly report', 'گزارش هفتگی', 'التقرير الأسبوعي'), kpi([[tl(sale), t('satış', 'sales', 'فروش', 'المبيعات')], [tl(Math.round(sale * .8)), t('tahsilat', 'collections', 'وصولی', 'التحصيل')], [14, t('yeni teklif', 'new quotes', 'پیش‌فاکتور جدید', 'عروض جديدة')], ['<bdi dir="ltr">6 / 3</bdi>', t('sipariş / kayıp', 'won / lost', 'سفارش / ازدست‌رفته', 'مكسوب / مفقود')]]), `${dm(plus(-6))} – ${dm(new Date())}`)
        + card(t('Son 12 ay satış', 'Sales, last 12 months', 'فروش ۱۲ ماه اخیر', 'مبيعات آخر 12 شهرًا'), `<div class="d-bars">${mon.map(([m, v]) => `<div title="${esc(m)}: ${num(v)} ₺"><small>${num(v / 1e6, 1)}</small><i style="height:${v / mx * 130}px"></i><small>${m}</small></div>`).join('')}</div>`, t('milyon ₺', 'million ₺', 'میلیون ₺', 'مليون ₺'))
        + card(t('Müşteri hedefleri', 'Customer targets', 'اهداف مشتریان', 'أهداف العملاء'), `<div class="d-chips">${[['all', W.all()], ['no', N.no[0]], ['low', N.low[0]], ['hit', N.hit[0]]].map(([k, l]) => chip('tgt', k, `${l} (${CUSTOMERS.filter(c => k === 'all' || st(c) === k).length})`, S.tgt === k)).join('')}</div>`
          + table([t('Müşteri', 'Customer', 'مشتری', 'العميل'), t('Geçen ay', 'Last month', 'ماه قبل', 'الشهر الماضي'), t('Bu ay', 'This month', 'این ماه', 'هذا الشهر'), t('Hedef', 'Target', 'هدف', 'الهدف'), ''], list.map(c => [`<b>${c.n}</b>`, tl(c.months[10]), tl(c.months[11]), tl(c.target), badge(N[st(c)])])));
    },

    hunter() {
      const list = PROSPECTS.filter(p => (!S.hq || fold(p.n).includes(fold(S.hq))) && (!S.hcity || p.p === +S.hcity)), find = t('Firma ara', 'Search companies', 'جستجوی شرکت', 'ابحث عن شركة');
      const opts = [t('Aday', 'Prospect', 'نامزد', 'مرشح'), t('Arandı', 'Called', 'تماس گرفته شد', 'تم الاتصال'), t('Teklif verildi', 'Quoted', 'پیشنهاد داده شد', 'قُدّم عرض'), t('Müşteri oldu', 'Won', 'مشتری شد', 'أصبح عميلًا')];
      return `<div class="d-form"><input id="hq" type="search" value="${esc(S.hq)}" placeholder="${find}" aria-label="${find}"><select id="hcity" aria-label="${t('İl', 'Province', 'استان', 'الولاية')}"><option value="">${t('Tüm iller', 'All provinces', 'همهٔ استان‌ها', 'كل الولايات')}</option>${[...new Set(PROSPECTS.map(p => p.p))].map(p => `<option value="${p}" ${+S.hcity === p ? 'selected' : ''}>${prov[p]}</option>`).join('')}</select></div><p class="d-note">${list.length} ${t('firma', 'companies', 'شرکت', 'شركة')}</p>`
        + (list.map(p => `<div class="d-item"><span><i class="d-grade">${p.g}</i> <b>${p.n}</b> <small>${prov[p.p]}</small><br><small><bdi dir="ltr">${p.tel}</bdi></small></span><select data-st="${p.id}" aria-label="${t('Durum', 'Status', 'وضعیت', 'الحالة')}: ${p.n}">${opts.map((o, i) => `<option value="${i}" ${(status[p.id] || 0) === i ? 'selected' : ''}>${o}</option>`).join('')}</select></div>`).join('') || none());
    },

    hafta() {
      const C = PROSPECTS.slice(0, 5), n = C.filter(p => called.includes(p.id)).length;
      const LE = [
        [t('Önce dinle', 'Listen first', 'اول گوش بده', 'استمع أولًا'), t('Fiyat vermeden önce ihtiyacı ve miktarı sor.', 'Ask about the need and the quantity before giving a price.', 'قبل از قیمت دادن، نیاز و تعداد را بپرس.', 'اسأل عن الحاجة والكمية قبل إعطاء السعر.')],
        [t('Tekliften sonra ara', 'Call after a quote', 'بعد از پیشنهاد تماس بگیر', 'اتصل بعد العرض'), t('Teklifi iki gün içinde telefonla takip et.', 'Follow up a quote by phone within two days.', 'پیشنهاد را ظرف دو روز تلفنی پیگیری کن.', 'تابع العرض هاتفيًا خلال يومين.')],
        [t('Söz verdiğini yaz', 'Write down promises', 'قول‌ها را بنویس', 'دوّن وعودك'), t('Her görüşmeden sonra bir sonraki adımı not et.', 'Note the next step after every call.', 'بعد از هر گفتگو قدم بعدی را یادداشت کن.', 'دوّن الخطوة التالية بعد كل مكالمة.')],
      ];
      const week = () => `<section class="d-card d-prog"><div class="d-ring" style="--v:${n * 20}%"><b dir="ltr">${n}/5</b></div><h2>${t('Önce süreç, sonra satış.', 'Process first, sales follow.', 'اول فرایند، بعد فروش.', 'العملية أولًا ثم البيع.')}</h2></section>`
        + card(t('Bugün aranacak potansiyeller', 'Prospects to call today', 'مشتریان بالقوه برای تماس امروز', 'عملاء محتملون للاتصال اليوم'), C.map(p => { const on = called.includes(p.id); return `<div class="d-line"><span><b>${p.n}</b><br><small>${prov[p.p]} · <bdi dir="ltr">${p.tel}</bdi></small></span><button type="button" class="d-btn${on ? ' ghost' : ''}" data-act="call" data-v="${p.id}">${on ? '✓ ' : ''}${t('Aradım', 'Called', 'تماس گرفتم', 'اتصلت')}</button></div>`; }).join(''));
      return `<div class="d-narrow"><div class="d-top"><div><h1>${t('GEM Satış Koçu', 'GEM Sales Coach', 'مربی فروش GEM', 'مدرب مبيعات GEM')}</h1><p>${t('Her gün biraz daha iyi', 'A little better every day', 'هر روز کمی بهتر', 'أفضل قليلًا كل يوم')}</p></div></div><div class="d-chips">${chip('coach', 'week', t('Bu hafta', 'This week', 'این هفته', 'هذا الأسبوع'), S.coach === 'week')}${chip('coach', 'les', `${t('Dersler', 'Lessons', 'درس‌ها', 'الدروس')} (${LE.length})`, S.coach === 'les')}</div>${S.coach === 'les' ? LE.map(([h, b]) => card(h, `<p class="d-note">${b}</p>`)).join('') : week()}</div>`;
    },

    siparis() {
      const L = PRODUCTS.map(p => ({ ...p, need: Math.max(0, p.m * 5 - p.tic - p.ant - p.yol) })).filter(p => p.need > 0).sort((a, b) => b.need * b.usd - a.need * a.usd).slice(0, 14);
      const btn = p => { const ok = approved.includes(p.n); return `<button type="button" class="d-btn${ok ? ' ghost' : ''}" data-act="appr" data-v="${esc(p.n)}">${ok ? '✓ ' + t('Onaylandı', 'Approved', 'تأیید شد', 'معتمد') : t('Onayla', 'Approve', 'تأیید', 'اعتماد')}</button>`; };
      return card(t('Sipariş masası', 'Ordering desk', 'میز سفارش', 'مكتب الطلبات'), kpi([[L.length, t('önerilen ürün', 'suggested products', 'کالای پیشنهادی', 'منتجات مقترحة')], [usd(sum(L, p => p.need * p.usd)), t('toplam tutar', 'total value', 'مبلغ کل', 'القيمة الإجمالية')], [L.filter(p => approved.includes(p.n)).length, t('onaylanan', 'approved', 'تأییدشده', 'معتمد')]])
        + `<p class="d-note">${t('Öneri: 5 aylık satış − eldeki ve yoldaki stok', 'Suggestion: 5 months of sales − stock on hand and in transit', 'پیشنهاد: ۵ ماه فروش منهای موجودی و کالای در راه', 'الاقتراح: مبيعات 5 أشهر − المخزون الحالي وفي الطريق')}</p>`
        + table([W.product(), W.stock(), t('Yolda', 'In transit', 'در راه', 'في الطريق'), t('Aylık satış', 'Monthly sales', 'فروش ماهانه', 'المبيعات الشهرية'), t('Öneri', 'Suggested', 'پیشنهاد', 'المقترح'), ''], L.map(p => [`<b>${p.n}</b>`, num(p.tic + p.ant), num(p.yol), num(p.m), `<b>${num(p.need)}</b>`, btn(p)])));
    },

    ticaret: () => card(W.trade(), `<p class="d-note">${t('Ticaret bölümü yeni açıldı; içerikleri burada adım adım eklenecek.', 'The trade section has just opened; its parts will be added here step by step.', 'بخش بازرگانی تازه باز شده است؛ محتوای آن قدم‌به‌قدم اینجا اضافه می‌شود.', 'تم افتتاح قسم التجارة للتو؛ ستُضاف محتوياته هنا خطوة بخطوة.')}</p>`),
  };

  function search(q) {
    const f = fold(q), c = CUSTOMERS.filter(x => fold(x.n + ' ' + prov[x.p]).includes(f)), p = PRODUCTS.filter(x => fold(x.n).includes(f));
    return (c.length ? card(W.customers(), c.map(cust).join(''), c.length) : '')
      + (p.length ? card(t('Ürünler', 'Products', 'کالاها', 'المنتجات'), p.map(x => `<div class="d-line"><span>${x.n}</span><b>${num(x.tic + x.ant)} ${W.pcs()}</b></div>`).join(''), p.length) : '') || none();
  }

  /* ---------- frame: side menu and top bar (same markup as the panel's shell.js, for shell.css) ---------- */
  const tabBtn = ([k, l]) => `<button type="button" data-tab="${k}" ${k === 'ozim' ? 'data-ozim' : ''} title="${l}" aria-selected="${!S.q && S.tab === k}">${svg(IC[k] || IC.trade)}<span>${l}</span></button>`;
  function group(id, name, icon, navId, tabs) {
    const here = tabs.some(x => x[0] === S.tab), open = here || !S.folded[id];
    return `<div class="hp-navgroup${here ? ' hp-here' : ''}"><button type="button" class="hp-ghead" data-fold="${id}" aria-expanded="${open}">${svg(icon)}<span class="hp-gname">${name}</span><span class="hp-chev">${svg(IC.chev)}</span></button><div class="hp-glist" ${open ? '' : 'hidden'}><nav id="${navId}" aria-label="${name}">${tabs.map(tabBtn).join('')}</nav></div></div>`;
  }
  const mark = '<span class="hp-mark"><img src="assets/gem-logo.png" alt=""></span>';
  function nav() {
    const y = $('.hp-scroll')?.scrollTop || 0;
    $('#hpnav').innerHTML = `<div class="hp-head"><a class="hp-brand" href="./">${mark}<span class="hp-name"><b>GEM Rehber</b><small>GEM PAYA</small></span></a><button type="button" class="hp-iconbtn hp-collapse" data-act="mini" aria-label="${t('Menüyü daralt', 'Collapse menu', 'جمع کردن منو', 'طي القائمة')}">${svg(IC.mini)}</button></div>`
      + `<div class="hp-scroll">${group('tr', 'Gem_Turkey', IC.flag, 'side', TABS())}${group('bz', W.trade(), IC.trade, 'side2', [['ticaret', t('Ticaret paneli', 'Trade panel', 'پنل بازرگانی', 'لوحة التجارة')]])}</div>`
      + `<div class="hp-user"><div class="hp-who"><span class="hp-avatar">D</span><span class="hp-whotext"><b>Demo</b><small>${t('Örnek kullanıcı', 'Sample user', 'کاربر نمونه', 'مستخدم تجريبي')}</small></span></div></div>`;
    $('.hp-scroll').scrollTop = y;
  }
  function bar() {
    html.lang = lang;
    html.dir = lang === 'fa' || lang === 'ar' ? 'rtl' : 'ltr';
    const ph = t('Müşteri veya ürün ara…', 'Search customers or products…', 'جستجوی مشتری یا کالا…', 'ابحث عن عميل أو منتج…');
    const th = html.dataset.theme === 'dark' ? ['☾', t('Koyu', 'Dark', 'تیره', 'داكن')] : ['☀', t('Açık', 'Light', 'روشن', 'فاتح')];
    $('header').innerHTML = `<div class="hp-bar"><button type="button" class="hp-iconbtn hp-menu" data-act="open" aria-label="${t('Menü', 'Menu', 'منو', 'القائمة')}">${svg(IC.menu)}</button><a class="hp-mobile-brand" href="./">${mark}<b>GEM Rehber</b></a><span class="hp-today">${date(new Date(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>`
      + `<div class="hp-search"><input id="q" type="search" value="${esc(S.q)}" placeholder="${ph}" aria-label="${ph}"></div><div class="hp-tools"><div id="lang" role="group" aria-label="Dil / Language">${L4.map(l => `<button type="button" data-lang="${l}" aria-pressed="${l === lang}">${l.toUpperCase()}</button>`).join('')}</div><button type="button" id="thbtn" data-act="theme" aria-label="${th[1]}">${th[0]} <span class="thl">${th[1]}</span></button></div></div>`
      + `<div class="hp-sub d-demo"><b>DEMO</b> ${t('Bütün firmalar ve rakamlar uydurmadır.', 'All companies and figures are made up.', 'همهٔ شرکت‌ها و عددها ساختگی است.', 'جميع الشركات والأرقام وهمية.')}</div>`;
  }
  const view = () => { $('#view').innerHTML = S.q ? search(S.q) : V[S.tab](); };
  const render = () => { nav(); view(); };
  let tm;
  const toast = m => { const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(tm); tm = setTimeout(() => e.classList.remove('on'), 2600); };
  const dialog = (title, body, foot = '') => { const d = $('#dlg'); d.innerHTML = `<div class="d-h"><h2>${title}</h2><button type="button" class="hp-iconbtn" data-act="close" aria-label="${t('Kapat', 'Close', 'بستن', 'إغلاق')}">✕</button></div>${body}${foot}`; if (!d.open) d.showModal(); };
  const toggle = (a, v) => a.includes(v) ? a.filter(x => x !== v) : [...a, v];

  /* ---------- actions ---------- */
  const set = (k, f = x => x) => v => { S[k] = f(v); view(); };
  const ACT = {
    tier: set('tier', Number), pay: set('pay'), grp: set('grp'), brand: set('brand'), dep: set('dep'), sort: set('asc', v => v === '1'), tgt: set('tgt'), coach: set('coach'),
    region(v) { S.region = +v; S.prov = 0; view(); },
    prov(v) { S.prov = S.prov === +v ? 0 : +v; S.region = 0; view(); },
    cust(v) {
      const c = CUSTOMERS[+v];
      dialog(c.n, `<p class="d-note">${prov[c.p]} · <bdi dir="ltr">${c.tel}</bdi> ${badge(ST[c.st]())}</p>${kpi([[tl(c.bal), W.bal()], [tl(c.y), t('son 12 ay', 'last 12 months', '۱۲ ماه اخیر', 'آخر 12 شهرًا')], [late(c) ? c.late : 0, t('gecikme (gün)', 'days late', 'روز تأخیر', 'أيام التأخير')]])}<h3>${t('En çok aldığı ürünler', 'Most bought products', 'پرخریدترین کالاها', 'أكثر المنتجات شراءً')}</h3>${[...new Set(c.top)].map(x => `<div class="d-line"><span>${x}</span></div>`).join('')}`);
    },
    pdf() {
      const k = [1.2, 1.08, 1][S.tier] * (S.pay === 'term' ? 1.15 : 1), L = PRODUCTS.filter(p => S.sel.has(p.g));
      dialog(t('Demo fiyat listesi', 'Demo price list', 'لیست قیمت نمایشی', 'قائمة أسعار تجريبية'), table([W.product(), 'USD', '₺'], L.map(p => [p.n, usd(p.usd * k), `<bdi dir="ltr">${num(p.usd * k * FX, 2)} ₺</bdi>`])), `<button type="button" class="d-btn" data-act="print">${t('Yazdır / PDF', 'Print / PDF', 'چاپ / PDF', 'طباعة / PDF')}</button>`);
    },
    print() { window.print(); },
    close() { $('#dlg').close(); },
    ai() { toast(t('Asistan demoda kapalı.', 'The assistant is off in the demo.', 'دستیار در نسخهٔ نمایشی خاموش است.', 'المساعد متوقف في النسخة التجريبية.')); },
    open() { html.classList.toggle('hp-open'); },
    mini() { if (matchMedia('(max-width: 899.98px)').matches) html.classList.remove('hp-open'); else LS.set('mini', html.classList.toggle('hp-mini')); },
    theme() { html.dataset.theme = html.dataset.theme === 'dark' ? 'light' : 'dark'; LS.set('theme', html.dataset.theme); bar(); },
    done(v) { done = [...done, v]; LS.set('done', done); view(); },
    reset() { done = []; own = []; LS.set('done', done); LS.set('own', own); view(); },
    call(v) { called = toggle(called, +v); LS.set('called', called); view(); },
    appr(v) { approved = toggle(approved, v); LS.set('approved', approved); view(); },
  };
  function go(k) { S.tab = k; S.q = ''; $('#q').value = ''; html.classList.remove('hp-open'); history.replaceState(null, '', '#' + k); render(); scrollTo(0, 0); }

  document.addEventListener('click', e => {
    if (e.target.closest('.hp-backdrop')) return html.classList.remove('hp-open');
    const b = e.target.closest('[data-tab],[data-fold],[data-lang],[data-act]');
    if (!b) return;
    const d = b.dataset;
    if (d.tab) go(d.tab);
    else if (d.fold) { S.folded[d.fold] = !S.folded[d.fold]; LS.set('fold', S.folded); nav(); }
    else if (d.lang) { lang = d.lang; LS.set('lang', lang); bar(); render(); }
    else ACT[d.act](d.v);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') html.classList.remove('hp-open'); });
  document.addEventListener('input', e => {
    if (e.target.id === 'q') { S.q = e.target.value.trim(); render(); }
    if (e.target.id === 'hq') { const at = e.target.selectionStart; S.hq = e.target.value; view(); const i = $('#hq'); i.focus(); i.setSelectionRange(at, at); }
  });
  document.addEventListener('change', e => {
    const x = e.target;
    if (x.dataset.pick) { if (!S.sel.delete(x.dataset.pick)) S.sel.add(x.dataset.pick); view(); }
    if (x.id === 'hcity') { S.hcity = x.value; view(); }
    if (x.dataset.st) { status[x.dataset.st] = +x.value; LS.set('status', status); }
  });
  document.addEventListener('submit', e => {
    e.preventDefault();
    const n = e.target.id === 'addtask' && e.target.n.value.trim();
    if (n) { own = [{ id: Date.now(), n }, ...own]; LS.set('own', own); view(); }
  });

  html.dataset.theme = LS.get('theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  if (LS.get('mini', false)) html.classList.add('hp-mini');
  if (Object.hasOwn(V, location.hash.slice(1))) S.tab = location.hash.slice(1);
  bar();
  render();
})();
