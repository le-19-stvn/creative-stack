#!/usr/bin/env node
// WCAG 2.x contrast ratio for text/background colour pairs. No dependencies.
// Usage:  node contrast.mjs "#1d1b18/#f4efe6" "#c2562f/#f4efe6" ...
//         node contrast.mjs --self-test

function hexToRgb(hex) {
  let h = String(hex).trim().replace(/^#/, '');
  if (h.length === 3) h = [...h].map((c) => c + c).join('');
  if (!/^[0-9a-fA-F]{6}$/.test(h)) throw new Error(`Invalid colour "${hex}": use #rgb or #rrggbb`);
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}

function luminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

function verdict(r) {
  if (r >= 7) return 'AAA: any text';
  if (r >= 4.5) return 'AA: body text';
  if (r >= 3) return 'large text (24px+, or 19px+ bold) and UI shapes only';
  return 'FAIL: decoration only, never text';
}

function selfTest() {
  const near = (x, y) => Math.abs(x - y) < 0.01;
  const checks = [
    ['black on white is 21', near(ratio('#000', '#fff'), 21)],
    ['order does not matter', near(ratio('#fff', '#000'), 21)],
    ['same colour is 1', near(ratio('#c2562f', '#c2562f'), 1)],
    ['#767676 on white passes AA (4.54)', near(ratio('#767676', '#ffffff'), 4.54)],
    ['#777777 on white fails AA', ratio('#777777', '#ffffff') < 4.5],
  ];
  let thrown = false;
  try { hexToRgb('#12345g'); } catch { thrown = true; }
  checks.push(['rejects an invalid colour', thrown]);
  const failed = checks.filter(([, ok]) => !ok);
  checks.forEach(([name, ok]) => console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}`));
  process.exit(failed.length ? 1 : 0);
}

const args = process.argv.slice(2);
if (args[0] === '--self-test') selfTest();
if (!args.length) {
  console.error('Usage: node contrast.mjs "#text/#background" ["#text/#background" ...]');
  process.exit(2);
}
let failures = 0;
for (const pair of args) {
  const [fg, bg] = pair.split('/');
  try {
    const r = ratio(fg, bg);
    if (r < 4.5) failures += 1;
    console.log(`${fg} on ${bg}: ${r.toFixed(2)}:1 — ${verdict(r)}`);
  } catch (err) {
    console.error(`${pair}: ${err.message}`);
    process.exit(2);
  }
}
if (failures) console.log(`${failures} pair(s) below 4.5:1 — not for body text.`);
