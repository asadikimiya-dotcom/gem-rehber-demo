/* Made-up data for the public demo. Every company, phone number, price and figure is generated here. */
(function () {
  let s = 20261;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const int = (a, b) => Math.round(a + rnd() * (b - a)), pick = a => a[Math.floor(rnd() * a.length)], round = (n, k) => Math.round(n / k) * k;
  const COL = ['Mavi', 'Yeşil', 'Turuncu', 'Beyaz', 'Mor', 'Sarı', 'Kırmızı', 'Lacivert', 'Gümüş', 'Turkuaz', 'Bordo', 'Pembe'];
  const KIND = ['Reklam', 'Tabela', 'Aydınlatma', 'Elektrik'];
  const CITY = [34, 6, 35, 16, 7, 1, 42, 27, 61, 55, 21, 33, 34, 34, 6, 35, 26, 38];
  const phone = i => '0500 000 00 ' + String(i % 100).padStart(2, '0');

  const GROUPS = [['LED Modül', 'led', 8], ['Şerit LED', 'led', 4], ['Neon LED', 'led', 3], ['Dış Mekan Adaptör', 'out', 5], ['Yağmur Korumalı Adaptör', 'out', 6], ['Slim Trafo', 'in', 5], ['5 V Adaptör', 'v5', 3]];
  const PRODUCTS = GROUPS.flatMap(([g, cat, n]) => Array.from({ length: n }, (_, i) => {
    const led = cat === 'led', m = int(1, 24) * (led ? 1000 : 50);
    const w = (led ? ['1', '1,5', '2', '3'][i % 4] : [60, 100, 150, 200, 300, 400][i % 6]) + ' W';
    return {
      n: `Demo ${g} ${w} ${'ABCDEFGH'[i]}`, g, cat, m, brand: pick(['Demo A', 'Demo B', 'Demo C']),
      tic: rnd() < .15 ? 0 : round(m * rnd() * 7, 10), ant: rnd() < .45 ? round(m * rnd() * 8, 10) : 0, yol: rnd() < .25 ? round(m * 2, 100) : 0,
      usd: led ? +(0.1 + rnd() * .4).toFixed(2) : +(4 + rnd() * 14).toFixed(2),
    };
  }));

  const CUSTOMERS = Array.from({ length: 36 }, (_, i) => {
    const size = int(60, 2400) * 1000;
    const months = Array.from({ length: 12 }, () => rnd() < .25 ? 0 : round(size / 9 * (.4 + rnd()), 100));
    return {
      id: i, n: `Örnek ${COL[i % 12]} ${KIND[(i + Math.floor(i / 12)) % 4]}`, p: CITY[i % CITY.length], months, y: months.reduce((a, b) => a + b, 0),
      bal: rnd() < .2 ? 0 : round(size * rnd() * .6, 100), late: rnd() < .35 ? int(5, 120) : 0, st: pick(['ok', 'ok', 'ok', 'slow', 'cash']),
      last: int(2, 110), tel: phone(i + 1), top: [pick(PRODUCTS).n, pick(PRODUCTS).n], target: round(size / 10, 500),
    };
  });

  const PROSPECTS = Array.from({ length: 48 }, (_, i) => ({ id: i, n: `Aday ${COL[(i * 5) % 12]} ${KIND[i % 4]} ${i + 1}`, p: CITY[(i * 7) % CITY.length], g: 'ABCC'[i % 4], tel: phone(i + 40) }));
  window.DEMO = { PRODUCTS, CUSTOMERS, PROSPECTS, FX: 50 };
})();
