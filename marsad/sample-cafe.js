// Sample dataset: a year of order lines for "Qahwa & Co.", a fictional UAE café chain.
// Generated, not real. Patterns are planted on purpose so the insight engine has something to find:
// Ramadan dip, summer move to cold drinks, a branch that opens in March, busier weekends, a few missing values.
(function (global) {
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function build() {
  const r = rng(2026);
  const pickW = pairs => { let x = r() * pairs.reduce((s, p) => s + p[1], 0); for (const [v, w] of pairs) if ((x -= w) <= 0) return v; return pairs[0][0]; };
  const MENU = {
    Coffee: [['Espresso', 12], ['Cappuccino', 17], ['Flat white', 18], ['Spanish latte', 22]],
    Tea: [['Karak chai', 6], ['Saffron tea', 9], ['Mint tea', 8]],
    'Cold drinks': [['Iced latte', 21], ['Iced Spanish latte', 24], ['Cold brew', 19], ['Lemon mint', 16]],
    Pastry: [['Croissant', 11], ['Date cake', 14], ['Cookie', 8]],
    Sandwich: [['Halloumi wrap', 24], ['Chicken club', 29], ["Za'atar manakish", 13]]
  };
  const BRANCH = [['Al Ain Mall', 13, 'Al Ain'], ['Corniche', 16, 'Abu Dhabi'], ['Khalifa City', 11, 'Abu Dhabi'], ['Dubai Marina', 18, 'Dubai'], ['Yas Mall', 15, 'Abu Dhabi']];
  const HEAT = [.15, .2, .3, .45, .7, .95, 1, 1, .85, .6, .35, .2];        // how much cold drinks sell, by month
  const DOW = [1.15, .9, .92, .95, 1.05, 1.12, 1.3];                     // Sunday..Saturday
  const rows = []; let id = 100000;
  const start = Date.UTC(2026, 0, 1), end = Date.UTC(2026, 10, 30);
  for (let t = start; t <= end; t += 864e5) {
    const d = new Date(t), iso = d.toISOString().slice(0, 10), m = d.getUTCMonth(), dow = d.getUTCDay();
    const ramadan = iso >= '2026-02-18' && iso <= '2026-03-19';
    for (const [branch, base, city] of BRANCH) {
      let n = base * DOW[dow] * (ramadan ? .68 : 1);
      if (branch === 'Yas Mall') { if (iso < '2026-03-15') continue; n *= Math.min(1, .35 + (t - Date.UTC(2026, 2, 15)) / 864e5 / 60); }
      if (branch === 'Corniche' && m >= 5 && m <= 7) n *= .8;            // outdoor seating is empty in summer
      if (branch === 'Dubai Marina') n *= 1 + m * .012;                   // slowly growing
      const orders = Math.round(n * (.85 + r() * .3));
      for (let o = 0; o < orders; o++) {
        id++;
        const delivery = (ramadan ? .34 : .14) + (m >= 5 && m <= 7 ? .1 : 0);
        const channel = pickW([['Dine-in', branch === 'Corniche' ? .5 : .42], ['Takeaway', .44], ['Delivery', delivery]]);
        const member = r() < .36;
        let payment = pickW([['Card', 62], ['App', 24 + (member ? 20 : 0)], ['Cash', 14]]);
        if (r() < .016) payment = null;                                   // data quality issue to find
        const lines = 1 + (r() < .38 ? 1 : 0) + (r() < .12 ? 1 : 0) + (member && r() < .2 ? 1 : 0) + (channel === 'Delivery' && r() < .45 ? 1 : 0);
        for (let l = 0; l < lines; l++) {
          const cat = pickW([['Coffee', 34 * (1.15 - HEAT[m] * .5)], ['Tea', 14 * (1.1 - HEAT[m] * .4)], ['Cold drinks', 4 + 36 * HEAT[m]], ['Pastry', 18], ['Sandwich', 11 * (ramadan ? .5 : 1)]]);
          const [item, price] = MENU[cat][Math.floor(r() * MENU[cat].length)];
          const qty = r() < .82 ? 1 : r() < .8 ? 2 : 3;
          rows.push({ order_id: 'Q' + id, order_date: iso, branch, city, channel, category: cat, item, qty, unit_price: price, revenue: qty * price, payment, customer: member ? 'Member' : 'Guest' });
        }
      }
    }
  }
  return rows;
}
global.MarsadSamples = global.MarsadSamples || {};
global.MarsadSamples.cafe = { title: 'Café chain sales, 2026', note: 'Generated order lines for a fictional café chain with five UAE branches.', build,
  columns: [['order_id', 'TEXT'], ['order_date', 'DATE'], ['branch', 'TEXT'], ['city', 'TEXT'], ['channel', 'TEXT'], ['category', 'TEXT'], ['item', 'TEXT'], ['qty', 'INTEGER'], ['unit_price', 'REAL'], ['revenue', 'REAL'], ['payment', 'TEXT'], ['customer', 'TEXT']] };
})(window);
