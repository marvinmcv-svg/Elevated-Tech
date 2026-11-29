// Station scenes for service.html. Each widget(body, data, tint) builds its DOM once and
// returns update(u, D): u = seconds since the orb arrived (negative = not yet), D = dwell length.
// Pure functions of (u, D): no state carried between frames.
const W = {};
const h = (html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; };
const at = (u, D, k) => u - D * k;            // local time relative to a fraction of the dwell
const pop = (el, x, w = 18, z = 0.62) => { const s = spring(x, w, z); el.style.opacity = x > 0 ? 1 : 0; el.style.transform = `scale(${0.6 + 0.4 * s})`; };
const rise = (el, x, dist = 24) => { const s = spring(x, 16, 0.75); el.style.opacity = clamp(x / 0.12); el.style.transform = `translateY(${(1 - s) * dist}px)`; };
const CHECK = '<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M6 12.5l4 4L18 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CROSS = '<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M7 7l10 10M17 7 7 17" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
const phone = (inner, x = 310, w = 300, hgt = 470) => `<div class="phone" style="left:${x}px;top:16px;width:${w}px;height:${hgt}px"><div class="notch"></div>${inner}</div>`;

// ── pain: a page that never loads
W.loading = (b, d) => {
  b.appendChild(h(`<div>${phone(`<div class="ab sk" style="left:24px;right:24px;top:70px;height:22px"></div>
    <div class="spin ab" style="left:110px;top:160px;width:80px;height:80px"></div>
    <div class="timer ab mono" style="left:0;right:0;top:270px;text-align:center;font-size:34px;color:#fbbf24"></div>
    <div class="ab sk" style="left:24px;right:24px;top:340px;height:16px"></div><div class="ab sk" style="left:24px;right:90px;top:370px;height:16px"></div>`)}
    <div class="gone pill bad" style="left:250px;top:420px">${CROSS.replace('width="100%" height="100%"', 'width="26" height="26"')}<span>${L(d.gone)}</span></div>
    <div class="who ab" style="left:680px;top:200px;width:90px;height:140px"><div style="width:60px;height:60px;border-radius:99px;background:#5b6660;margin:0 auto"></div><div style="width:90px;height:60px;border-radius:45px 45px 10px 10px;background:#5b6660;margin-top:8px"></div></div></div>`));
  const spin = b.querySelector('.spin'), timer = b.querySelector('.timer'), gone = b.querySelector('.gone'), who = b.querySelector('.who');
  return (u, D) => {
    spin.style.transform = `rotate(${Math.max(0, u) * 400}deg)`;
    timer.textContent = `${(clamp(u / (D * 0.65)) * 6).toFixed(1)} s`;
    pop(gone, at(u, D, 0.62));
    const leave = easeIn(seg(u, D * 0.6, D * 0.85));
    who.style.transform = `translateX(${leave * 260}px)`; who.style.opacity = 1 - leave;
  };
};

// ── pain: unanswered messages piling up at night
W.unread = (b, d) => {
  b.appendChild(h(`<div>${phone(`<div class="mono ab" style="left:0;right:0;top:44px;text-align:center;font-size:15px;color:#8e9a93">${L(d.head)}</div>
    ${L2(d.items).map((m, i) => `<div class="row ab" style="left:18px;right:18px;top:${84 + i * 88}px;height:76px;border-radius:18px;background:#1b2620;display:flex;gap:12px;align-items:center;padding:0 14px">
      <div style="width:44px;height:44px;border-radius:99px;background:#2c3a32;flex:none"></div><div style="font-size:19px;line-height:1.2;color:#dfe6e1;white-space:normal">${m}</div></div>`).join('')}`)}
    <div class="badge ab" style="left:575px;top:0;width:76px;height:76px;border-radius:99px;background:#f43f5e;display:grid;place-items:center;font-size:38px;font-weight:800">0</div></div>`));
  const rows = [...b.querySelectorAll('.row')], badge = b.querySelector('.badge');
  return (u, D) => {
    let n = 0;
    rows.forEach((r, i) => { const x = at(u, D, 0.1 + i * 0.15); rise(r, x); if (x > 0) n++; r.style.boxShadow = u > D * 0.75 ? 'inset 0 0 0 2px rgb(251 191 36/.6)' : 'none'; });
    badge.textContent = n; pop(badge, at(u, D, 0.1) + 0.2);
  };
};

// ── pain: a messy spreadsheet with errors and a clock that keeps running
W.paper = (b, d) => {
  const cells = []; let g = '';
  for (let r = 0; r < 6; r++) for (let c = 0; c < 5; c++) { const err = (r * 5 + c) % 7 === 3; g += `<div class="cell${err ? ' err' : ''}" style="left:${40 + c * 128}px;top:${74 + r * 58}px"></div>`; }
  b.appendChild(h(`<div><div class="mono ab" style="left:40px;top:24px;font-size:18px;color:#8e9a93">${L(d.head)}</div>${g}
    <div class="clock ab" style="left:720px;top:110px;width:150px;height:150px;border-radius:99px;border:6px solid #fbbf24"><div class="hand ab" style="left:69px;top:18px;width:6px;height:58px;background:#fbbf24;border-radius:3px;transform-origin:3px 57px"></div><div class="hand2 ab" style="left:69px;top:36px;width:6px;height:40px;background:#fff;border-radius:3px;transform-origin:3px 39px"></div></div></div>`));
  b.querySelectorAll('.cell').forEach(c => cells.push(c));
  const hand = b.querySelector('.hand'), hand2 = b.querySelector('.hand2');
  return (u, D) => {
    cells.forEach((c, i) => { const x = at(u, D, 0.05 + i * 0.022); c.style.opacity = x > 0 ? 1 : 0.15; c.style.background = c.classList.contains('err') && x > 0 ? (Math.floor(u * 3) % 2 ? '#f43f5e' : '#7f1d2d') : x > 0 ? '#34423a' : '#1b2620'; });
    hand.style.transform = `rotate(${Math.max(0, u) * 300}deg)`; hand2.style.transform = `rotate(${Math.max(0, u) * 25}deg)`;
  };
};

// ── pain: a lost user wandering around a form
W.lost = (b, d) => {
  b.appendChild(h(`<div><div class="ab" style="left:60px;top:40px;width:470px;height:420px;border-radius:24px;background:#16201b;padding:30px">
      <div style="font-size:28px;font-weight:700">${L(d.head)}</div>
      ${[0, 1, 2, 3].map(i => `<div style="margin-top:22px;height:48px;border-radius:12px;background:#222e27;border:1px solid #33433a"></div>`).join('')}</div>
    <div class="q ab" style="left:600px;top:80px;font-size:120px;font-weight:800;color:#fbbf24">?</div>
    <div class="gone pill bad" style="left:590px;top:330px">${CROSS.replace('width="100%" height="100%"', 'width="26" height="26"')}<span>${L(d.gone)}</span></div>
    <div class="cur ab" style="left:0;top:0"><svg width="40" height="40" viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z" fill="#fff" stroke="#07100b" stroke-width="1.2"/></svg></div></div>`));
  const cur = b.querySelector('.cur'), q = b.querySelector('.q'), gone = b.querySelector('.gone');
  return (u, D) => {
    const x = Math.max(0, u);
    const leave = easeIn(seg(u, D * 0.7, D * 0.95));
    cur.style.transform = `translate(${260 + Math.sin(x * 2.3) * 160 + Math.sin(x * 5.1) * 40 + leave * 600}px, ${230 + Math.cos(x * 1.7) * 120 + Math.sin(x * 4.3) * 30}px)`;
    cur.style.opacity = 1 - leave;
    q.style.opacity = u > D * 0.2 ? 0.5 + 0.5 * Math.sin(u * 6) : 0;
    pop(gone, at(u, D, 0.68));
  };
};

// ── pain: a stale feed
W.feed = (b, d) => {
  b.appendChild(h(`<div>${[0, 1, 2, 3, 4, 5].map(i => `<div class="post ab" style="left:${60 + (i % 3) * 200}px;top:${30 + Math.floor(i / 3) * 200}px;width:184px;height:184px;border-radius:18px;background:linear-gradient(150deg,hsl(${150 + i * 25} 55% 45%),hsl(${190 + i * 30} 60% 30%))"></div>`).join('')}
    <div class="stale pill warn" style="left:60px;top:440px"><span class="mono" style="font-size:20px">${L(d.stale)}</span></div>
    <div class="heart ab mono" style="left:700px;top:140px;font-size:80px;color:#fbbf24">0</div></div>`));
  const posts = [...b.querySelectorAll('.post')], stale = b.querySelector('.stale'), heart = b.querySelector('.heart');
  heart.innerHTML = '<svg width="120" height="120" viewBox="0 0 24 24"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6C19 16.5 12 21 12 21z" fill="none" stroke="#fbbf24" stroke-width="1.6"/></svg>';
  return (u, D) => {
    posts.forEach((p, i) => { const fade = seg(u, D * (0.15 + i * 0.08), D * (0.35 + i * 0.08)); p.style.filter = `grayscale(${fade}) brightness(${1 - fade * 0.55})`; });
    pop(stale, at(u, D, 0.55));
    heart.style.transform = `scale(${1 - 0.5 * seg(u, D * 0.3, D * 0.9)})`; heart.style.opacity = 1 - 0.7 * seg(u, D * 0.3, D * 0.9);
  };
};

// ── design canvas: wireframe → designed page, then approved
W.canvas = (b, d, tint) => {
  b.appendChild(h(`<div><div class="ab" style="left:60px;top:24px;width:560px;height:440px;border-radius:20px;background:#f4f6f5;overflow:hidden">
      <div class="blk ab" style="left:24px;top:24px;width:200px;height:22px"></div>
      <div class="blk hero ab" style="left:24px;top:70px;width:300px;height:120px"></div>
      <div class="blk img ab" style="left:348px;top:70px;width:188px;height:240px"></div>
      <div class="blk ab" style="left:24px;top:210px;width:280px;height:18px"></div><div class="blk ab" style="left:24px;top:240px;width:220px;height:18px"></div>
      <div class="blk btn ab" style="left:24px;top:282px;width:160px;height:54px"></div>
      <div class="blk ab" style="left:24px;top:360px;width:160px;height:60px"></div><div class="blk ab" style="left:200px;top:360px;width:160px;height:60px"></div><div class="blk ab" style="left:376px;top:360px;width:160px;height:60px"></div></div>
    <div class="ab" style="left:660px;top:40px;display:flex;flex-direction:column;gap:14px">${[tint, '7 16 11', '255 255 255', '45 212 191'].map(c => `<div class="sw" style="width:70px;height:70px;border-radius:18px;background:rgb(${c});box-shadow:0 0 0 2px rgb(255 255 255/.15)"></div>`).join('')}</div>
    <div class="ok pill good" style="left:400px;top:400px">${CHECK.replace('width="100%" height="100%"', 'width="26" height="26"')}<span>${L(d.ok)}</span></div>
    <div class="cur ab" style="left:0;top:0"><svg width="40" height="40" viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z" fill="#fff" stroke="#07100b" stroke-width="1.2"/></svg></div></div>`));
  const blks = [...b.querySelectorAll('.blk')], sws = [...b.querySelectorAll('.sw')], ok = b.querySelector('.ok'), cur = b.querySelector('.cur');
  return (u, D) => {
    blks.forEach((el, i) => {
      const x = seg(u, D * (0.08 + i * 0.05), D * (0.2 + i * 0.05));
      const base = el.classList.contains('hero') ? `rgb(${tint})` : el.classList.contains('img') ? `linear-gradient(160deg, rgb(${tint}), #07100b)` : el.classList.contains('btn') ? '#07100b' : '#c9d2cd';
      el.style.background = x > 0.5 ? base : '#dfe5e1'; el.style.borderRadius = el.classList.contains('btn') ? '99px' : '10px';
      el.style.outline = x > 0 && x < 1 ? `3px solid rgb(${tint})` : 'none';
      el.style.transform = `scale(${0.96 + 0.04 * easeOut(x)})`;
    });
    sws.forEach((s, i) => pop(s, at(u, D, 0.05 + i * 0.06)));
    const k = clamp(u / (D * 0.7));
    cur.style.transform = `translate(${lerp(700, 200, ease(k)) + Math.sin(k * 9) * 60}px, ${lerp(80, 320, ease(k))}px)`;
    cur.style.opacity = u > 0 && u < D * 0.8 ? 1 : 0;
    pop(ok, at(u, D, 0.72));
  };
};

// ── fast site: browser builds itself, checks tick in
W.browser = (b, d, tint) => {
  b.appendChild(h(`<div><div class="ab" style="left:40px;top:20px;width:540px;height:450px;border-radius:20px;background:#fff;overflow:hidden;color:#07100b">
      <div style="height:44px;background:#eef2ef;display:flex;align-items:center;gap:8px;padding:0 16px"><i class="dotr"></i><i class="doty"></i><i class="dotg"></i><span class="url mono" style="margin-left:12px;font-size:15px;color:#3d4742"></span></div>
      <div class="head" style="padding:28px 28px 0;font-size:32px;font-weight:800;letter-spacing:-.02em;white-space:normal;line-height:1.1;min-height:76px"></div>
      <div class="img ab" style="left:28px;top:170px;width:484px;height:170px;border-radius:16px;background:linear-gradient(130deg, rgb(${tint}), #04562a)"></div>
      <div class="btn ab" style="left:28px;top:364px;padding:16px 26px;border-radius:99px;background:#07100b;color:#fff;font-size:20px;font-weight:700">→</div></div>
    <div class="ab" style="left:620px;top:60px;display:flex;flex-direction:column;gap:22px">${L2(d.checks).map(c => `<div class="chk pill good" style="position:relative">${CHECK.replace('width="100%" height="100%"', 'width="24" height="24"')}<span>${c}</span></div>`).join('')}</div></div>`));
  const url = b.querySelector('.url'), head = b.querySelector('.head'), img = b.querySelector('.img'), btn = b.querySelector('.btn'), chks = [...b.querySelectorAll('.chk')];
  const U = d.url, H = L(d.head);
  return (u, D) => {
    url.textContent = U.slice(0, Math.round(seg(u, 0, D * 0.15) * U.length));
    head.textContent = H.slice(0, Math.round(seg(u, D * 0.12, D * 0.4) * H.length));
    pop(img, at(u, D, 0.35)); pop(btn, at(u, D, 0.45));
    chks.forEach((c, i) => pop(c, at(u, D, 0.5 + i * 0.12)));
  };
};
const L2 = arr => arr.map(L);

// ── chat: messages appear in order, typing dots before replies
W.chat = (b, d, tint) => {
  const msgs = d.msgs.map(([who, txt]) => [who, L(txt)]);
  b.appendChild(h(`<div><div class="ab" style="left:120px;top:10px;width:680px;height:480px;border-radius:26px;background:#0f1a14;border:1px solid rgb(255 255 255/.08);overflow:hidden">
      <div style="display:flex;align-items:center;gap:14px;padding:18px 24px;border-bottom:1px solid rgb(255 255 255/.08)"><div style="width:46px;height:46px;border-radius:99px;background:rgb(${tint});display:grid;place-items:center;color:#07100b;font-weight:800">${(L(d.name) || '').replace('El-','').slice(0, 2)}</div><div style="font-size:24px;font-weight:700">${L(d.name)}</div></div>
      ${msgs.map(([who, txt], i) => `<div class="msg ab ${who}" style="${who === 'us' ? 'left:24px' : 'right:24px'};top:${92 + i * 92}px;max-width:480px;padding:14px 20px;font-size:21px;line-height:1.3;white-space:normal;border-radius:${who === 'us' ? '20px 20px 20px 6px' : '20px 20px 6px 20px'};background:${who === 'us' ? 'rgb(255 255 255/.1)' : `rgb(${tint})`};color:${who === 'us' ? '#fff' : '#07100b'};font-weight:${who === 'us' ? 400 : 600}">${txt}</div>`).join('')}
      <div class="typing ab" style="left:24px;padding:16px 20px;border-radius:20px;background:rgb(255 255 255/.1);display:flex;gap:7px"><i class="dt"></i><i class="dt"></i><i class="dt"></i></div></div></div>`));
  const els = [...b.querySelectorAll('.msg')], typing = b.querySelector('.typing'), dots = [...b.querySelectorAll('.dt')];
  const n = msgs.length;
  return (u, D) => {
    let typingOn = false;
    els.forEach((el, i) => {
      const start = D * (0.06 + i * (0.8 / n));
      if (msgs[i][0] === 'us' && u > start - D * 0.12 && u < start) { typingOn = true; typing.style.top = el.style.top; }
      rise(el, u - start, 18);
    });
    typing.style.opacity = typingOn ? 1 : 0;
    dots.forEach((dt, k) => dt.style.transform = `translateY(${Math.sin(u * 16 - k) * 4}px)`);
  };
};

// ── checklist: items tick in one by one
W.checklist = (b, d, tint) => {
  b.appendChild(h(`<div>${L2(d.items).map((it, i) => `<div class="it ab" style="left:120px;top:${30 + i * 106}px;width:680px;height:88px;border-radius:20px;background:#16201b;border:1px solid rgb(255 255 255/.07);display:flex;align-items:center;gap:20px;padding:0 26px">
      <div class="box" style="width:44px;height:44px;border-radius:14px;border:3px solid #3a4a41;color:#07100b;flex:none"></div><div style="font-size:28px;font-weight:600">${it}</div></div>`).join('')}</div>`));
  const its = [...b.querySelectorAll('.it')];
  return (u, D) => {
    its.forEach((it, i) => {
      const x = at(u, D, 0.08 + i * 0.17), box = it.querySelector('.box');
      rise(it, x + 0.25, 20);
      const on = x > 0.15;
      box.innerHTML = on ? CHECK : '';
      box.style.background = on ? `rgb(${tint})` : 'transparent'; box.style.borderColor = on ? `rgb(${tint})` : '#3a4a41';
      box.style.transform = `scale(${on ? 0.8 + 0.2 * spring(x - 0.15, 22, 0.5) : 1})`;
      it.style.borderColor = on ? `rgb(${tint} / .5)` : 'rgb(255 255 255/.07)';
    });
  };
};

// ── flow: tools connected by lines, a data packet travels; with `merge`, all feed one system
W.flow = (b, d, tint) => {
  const nodes = d.nodes.map(L), merge = d.merge ? L(d.merge) : null;
  const pos = merge ? nodes.map((_, i) => [150, 50 + i * 110]) : nodes.map((_, i) => [80 + i * (760 / Math.max(1, nodes.length - 1)) - (nodes.length > 3 ? 0 : 0), 210]);
  if (!merge && nodes.length === 3) pos.forEach((p, i) => { p[0] = 120 + i * 340; });
  if (!merge && nodes.length === 4) pos.forEach((p, i) => { p[0] = 90 + i * 250; });
  const hub = [680, 210];
  let svg = `<svg class="ab" style="left:0;top:0" width="920" height="500">`;
  const lines = [];
  if (merge) pos.forEach((p, i) => { lines.push([p, hub]); });
  else for (let i = 0; i < pos.length - 1; i++) lines.push([pos[i], pos[i + 1]]);
  lines.forEach(([a, c], i) => { svg += `<path class="ln" d="M${a[0]} ${a[1] + 40} C ${(a[0] + c[0]) / 2} ${a[1] + 40}, ${(a[0] + c[0]) / 2} ${c[1] + 40}, ${c[0]} ${c[1] + 40}" fill="none" stroke="rgb(${tint})" stroke-width="5" stroke-linecap="round"/>`; });
  svg += '</svg>';
  b.appendChild(h(`<div>${svg}${nodes.map((n, i) => `<div class="nd ab" style="left:${pos[i][0] - 90}px;top:${pos[i][1]}px;width:180px;height:80px;border-radius:20px;background:#16201b;border:2px solid #33433a;display:grid;place-items:center;font-size:24px;font-weight:700">${n}</div>`).join('')}
    ${merge ? `<div class="hub ab" style="left:${hub[0] - 20}px;top:${hub[1] - 20}px;width:200px;height:120px;border-radius:26px;background:rgb(${tint});color:#07100b;display:grid;place-items:center;font-size:26px;font-weight:800">${merge}</div>` : ''}
    <div class="pk ab" style="left:0;top:0;width:22px;height:22px;border-radius:99px;background:#fff;box-shadow:0 0 18px 6px rgb(${tint}/.7)"></div></div>`));
  const lns = [...b.querySelectorAll('.ln')], nds = [...b.querySelectorAll('.nd')], pk = b.querySelector('.pk'), hubEl = b.querySelector('.hub');
  lns.forEach(l => { const len = l.getTotalLength(); l.style.strokeDasharray = len; l.dataset.len = len; });
  return (u, D) => {
    nds.forEach((n, i) => { pop(n, at(u, D, merge ? 0.05 + i * 0.06 : 0.05 + i * 0.18) + 0.1); });
    let pkShown = false;
    lns.forEach((l, i) => {
      const a = merge ? 0.3 : 0.12 + i * 0.18, x = seg(u, D * a, D * (a + (merge ? 0.25 : 0.16)));
      l.style.strokeDashoffset = l.dataset.len * (1 - easeOut(x));
      if (x > 0 && x < 1 && (!merge || i === 0)) { const p = l.getPointAtLength(l.dataset.len * easeOut(x)); pk.style.transform = `translate(${p.x - 11}px, ${p.y - 11}px)`; pkShown = true; }
      if (x >= 1 && nds[i + 1] && !merge) nds[i + 1].style.borderColor = `rgb(${tint})`;
    });
    if (merge) { nds.forEach(n => n.style.borderColor = u > D * 0.55 ? `rgb(${tint})` : '#33433a'); if (hubEl) pop(hubEl, at(u, D, 0.5)); }
    else if (nds[0]) nds[0].style.borderColor = u > D * 0.1 ? `rgb(${tint})` : '#33433a';
    pk.style.opacity = pkShown ? 1 : 0;
  };
};

// ── toasts: notifications drop onto a lock screen
W.toasts = (b, d, tint) => {
  b.appendChild(h(`<div>${phone(`<div class="mono ab" style="left:0;right:0;top:60px;text-align:center;font-size:64px;font-weight:500;letter-spacing:0">10:24</div>
    ${d.items.map(([t, s], i) => `<div class="ts ab" style="left:14px;right:14px;top:${170 + i * 118}px;padding:16px;border-radius:20px;background:rgb(255 255 255/.92);color:#07100b;display:flex;gap:12px;align-items:center">
      <div style="width:44px;height:44px;border-radius:12px;background:rgb(${tint});flex:none;color:#07100b;padding:8px">${CHECK}</div><div style="white-space:normal"><div style="font-size:18px;font-weight:800">${L(t)}</div><div style="font-size:15px;color:#3d4742">${L(s)}</div></div></div>`).join('')}`, 300, 330, 470)}</div>`));
  const ts = [...b.querySelectorAll('.ts')];
  return (u, D) => ts.forEach((t, i) => { const x = at(u, D, 0.12 + i * 0.3); const s = spring(x, 16, 0.7); t.style.opacity = x > 0 ? 1 : 0; t.style.transform = `translateY(${(1 - s) * -60}px) scale(${0.9 + 0.1 * s})`; });
};

// ── dashboard: bars rise, a line draws, ownership pill
W.dashboard = (b, d, tint) => {
  const H = [0.32, 0.4, 0.37, 0.52, 0.6, 0.74, 0.92];
  b.appendChild(h(`<div><div class="mono ab" style="left:60px;top:20px;font-size:20px;color:#8e9a93">${L(d.head)}</div>
    <div class="ab" style="left:60px;top:70px;width:620px;height:330px;display:flex;align-items:flex-end;gap:18px">${H.map((v, i) => `<div class="bar" style="flex:1;height:${v * 100}%;border-radius:14px 14px 4px 4px;background:${i === H.length - 1 ? `rgb(${tint})` : '#2c3a32'};transform-origin:50% 100%"></div>`).join('')}</div>
    <svg class="ab" style="left:60px;top:70px" width="620" height="330"><path class="ln" d="M 40 230 L 128 200 L 216 210 L 304 160 L 392 130 L 480 80 L 570 20" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <div class="up ab" style="left:720px;top:80px;width:130px;height:130px;border-radius:30px;background:rgb(${tint});display:grid;place-items:center"><svg width="70" height="70" viewBox="0 0 24 24"><path d="M6 15l6-6 6 6" fill="none" stroke="#07100b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
    <div class="own pill good" style="left:60px;top:425px">${CHECK.replace('width="100%" height="100%"', 'width="24" height="24"')}<span>${L(d.own)}</span></div></div>`));
  const bars = [...b.querySelectorAll('.bar')], ln = b.querySelector('.ln'), up = b.querySelector('.up'), own = b.querySelector('.own');
  const len = ln.getTotalLength(); ln.style.strokeDasharray = len;
  return (u, D) => {
    bars.forEach((el, i) => el.style.transform = `scaleY(${spring(at(u, D, 0.05 + i * 0.05), 14, 0.7)})`);
    ln.style.strokeDashoffset = len * (1 - easeOut(seg(u, D * 0.25, D * 0.6)));
    pop(up, at(u, D, 0.45)); pop(own, at(u, D, 0.62));
  };
};

// ── booking app: pick a slot, press book, confirmation
W.booking = (b, d, tint) => {
  b.appendChild(h(`<div>${phone(`<div style="padding:66px 22px 0;font-size:28px;font-weight:800">${L(d.head)}</div>
    <div class="ab" style="left:22px;right:22px;top:120px;display:grid;grid-template-columns:1fr 1fr;gap:12px">${d.slots.map(s => `<div class="sl" style="height:64px;border-radius:16px;background:#1b2620;display:grid;place-items:center;font-size:22px;font-weight:700">${s}</div>`).join('')}</div>
    <div class="bk ab" style="left:22px;right:22px;top:300px;height:64px;border-radius:99px;background:#fff;color:#07100b;display:grid;place-items:center;font-size:22px;font-weight:800">${L(d.head)}</div>
    <div class="cf ab" style="left:22px;right:22px;top:384px;padding:14px;border-radius:18px;background:rgb(${tint});color:#07100b;display:flex;gap:10px;align-items:center;font-size:18px;font-weight:800"><span style="width:26px;height:26px">${CHECK}</span>${L(d.ok)}</div>`, 300, 330, 480)}
    <div class="cur ab" style="left:0;top:0"><svg width="44" height="44" viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z" fill="#fff" stroke="#07100b" stroke-width="1.2"/></svg></div></div>`));
  const sl = [...b.querySelectorAll('.sl')], bk = b.querySelector('.bk'), cf = b.querySelector('.cf'), cur = b.querySelector('.cur');
  return (u, D) => {
    const tap1 = D * 0.3, tap2 = D * 0.55;
    const cx = kf([[0, 760], [tap1, 560], [tap2, 470]])(u), cy = kf([[0, 420], [tap1, 230], [tap2, 345]])(u);
    const pressed = (u > tap1 && u < tap1 + 0.12) || (u > tap2 && u < tap2 + 0.12);
    cur.style.transform = `translate(${cx}px, ${cy}px) scale(${pressed ? 0.82 : 1})`; cur.style.opacity = u > 0 && u < D * 0.8 ? 1 : 0;
    sl.forEach((s, i) => { const on = i === 1 && u > tap1; s.style.background = on ? `rgb(${tint})` : '#1b2620'; s.style.color = on ? '#07100b' : '#fff'; });
    bk.style.transform = `scale(${u > tap2 && u < tap2 + 0.12 ? 0.94 : 1})`; bk.style.background = u > tap2 ? '#07100b' : '#fff'; bk.style.color = u > tap2 ? '#fff' : '#07100b'; bk.style.boxShadow = u > tap2 ? '0 0 0 2px #fff inset' : 'none';
    pop(cf, u - tap2 - 0.15);
  };
};

// ── store tiles + admin mini panel
W.stores = (b, d, tint) => {
  const tile = (name, icon) => `<div class="st" style="width:300px;height:200px;border-radius:28px;background:#16201b;border:2px solid #33433a;padding:26px;position:relative">
    <div style="width:60px;height:60px;border-radius:16px;background:#fff;color:#07100b;display:grid;place-items:center">${icon}</div><div style="margin-top:18px;font-size:30px;font-weight:800">${name}</div>
    <div class="bd pill good" style="position:absolute;right:20px;top:24px;padding:8px 14px;font-size:18px">${CHECK.replace('width="100%" height="100%"', 'width="20" height="20"')}<span>${L(d.ok)}</span></div></div>`;
  b.appendChild(h(`<div><div class="ab" style="left:110px;top:20px;display:flex;gap:40px">${tile('iOS', '<svg width="34" height="34" viewBox="0 0 24 24"><rect x="7" y="2.5" width="10" height="19" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>')}${tile('Android', '<svg width="34" height="34" viewBox="0 0 24 24"><rect x="6" y="4" width="12" height="17" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 2l1.5 2M15 2l-1.5 2" stroke="currentColor" stroke-width="2"/></svg>')}</div>
    <div class="adm ab" style="left:110px;top:270px;width:640px;height:200px;border-radius:24px;background:#fff;color:#07100b;padding:22px 26px">
      <div style="font-size:22px;font-weight:800">${L(d.admin)}</div>
      <div style="display:flex;gap:14px;align-items:flex-end;height:110px;margin-top:16px">${[0.4, 0.55, 0.5, 0.7, 0.85, 0.65, 1].map((v, i) => `<div class="ab2" style="flex:1;height:${v * 100}%;border-radius:10px;background:${i === 6 ? `rgb(${tint})` : '#dfe5e1'};transform-origin:50% 100%"></div>`).join('')}</div></div></div>`));
  const st = [...b.querySelectorAll('.st')], bd = [...b.querySelectorAll('.bd')], adm = b.querySelector('.adm'), ab2 = [...b.querySelectorAll('.ab2')];
  return (u, D) => {
    st.forEach((s, i) => { rise(s, at(u, D, 0.05 + i * 0.12) + 0.2, 30); s.style.borderColor = u > D * (0.3 + i * 0.12) ? `rgb(${tint})` : '#33433a'; });
    bd.forEach((x, i) => pop(x, at(u, D, 0.3 + i * 0.12)));
    rise(adm, at(u, D, 0.5) + 0.2, 30);
    ab2.forEach((x, i) => x.style.transform = `scaleY(${spring(at(u, D, 0.58 + i * 0.03), 14, 0.7)})`);
  };
};

// ── POS receipt: rows print, total counts, balanced stamp
W.receipt = (b, d, tint) => {
  const rows = d.rows.map(([k, v]) => [L(k), v]);
  b.appendChild(h(`<div><div class="rc ab" style="left:200px;top:10px;width:420px;height:480px;border-radius:16px 16px 0 0;background:#fbfaf6;color:#07100b;padding:30px 34px;overflow:hidden">
      <div style="font-size:26px;font-weight:800">${L(d.head)}</div><div class="mono" style="font-size:14px;color:#5c6862;margin-top:6px">RestoBar OS · 23:58</div>
      ${rows.map(([k, v]) => `<div class="rw mono" style="display:flex;justify-content:space-between;font-size:22px;margin-top:22px"><span>${k}</span><span>${v}</span></div>`).join('')}
      <div style="border-top:2px dashed #c9d2cd;margin-top:26px"></div>
      <div class="tt mono" style="display:flex;justify-content:space-between;font-size:28px;font-weight:700;margin-top:20px"><span>Total</span><span>${d.total}</span></div></div>
    <div class="stamp ab" style="left:520px;top:330px;padding:16px 24px;border-radius:16px;border:5px solid rgb(${tint});color:rgb(${tint});font-size:26px;font-weight:900;text-transform:uppercase;letter-spacing:.02em;transform:rotate(-8deg)">${L(d.ok)}</div></div>`));
  const rws = [...b.querySelectorAll('.rw')], tt = b.querySelector('.tt'), stamp = b.querySelector('.stamp'), rc = b.querySelector('.rc');
  return (u, D) => {
    rc.style.clipPath = `inset(0 0 ${(1 - easeOut(seg(u, 0, D * 0.4))) * 100}% 0)`;
    rws.forEach((r, i) => r.style.opacity = seg(u, D * (0.1 + i * 0.08), D * (0.14 + i * 0.08)));
    tt.style.opacity = seg(u, D * 0.4, D * 0.45);
    const s = spring(at(u, D, 0.55), 18, 0.55); stamp.style.opacity = u > D * 0.55 ? 1 : 0; stamp.style.transform = `rotate(-8deg) scale(${2 - s})`;
  };
};

// ── design system: swatches + components
W.swatches = (b, d, tint) => {
  b.appendChild(h(`<div><div class="ab" style="left:60px;top:30px;display:flex;gap:18px">${[tint, '7 16 11', '245 248 246', '45 212 191', '124 156 255'].map(c => `<div class="sw" style="width:120px;height:120px;border-radius:26px;background:rgb(${c});box-shadow:0 0 0 2px rgb(255 255 255/.12)"></div>`).join('')}</div>
    <div class="cp ab" style="left:60px;top:200px;padding:20px 34px;border-radius:99px;background:rgb(${tint});color:#07100b;font-size:24px;font-weight:800">Button</div>
    <div class="cp ab" style="left:300px;top:204px;width:100px;height:56px;border-radius:99px;background:rgb(${tint})"><div class="knob ab" style="left:50px;top:6px;width:44px;height:44px;border-radius:99px;background:#fff"></div></div>
    <div class="cp ab" style="left:440px;top:200px;width:360px;height:64px;border-radius:16px;background:#16201b;border:2px solid #33433a"></div>
    <div class="cp ab" style="left:60px;top:300px;width:740px;height:170px;border-radius:24px;background:#fff;color:#07100b;padding:24px 28px"><div style="font-size:30px;font-weight:800">Aa · Geist</div><div style="margin-top:14px;height:14px;width:70%;border-radius:8px;background:#dfe5e1"></div><div style="margin-top:10px;height:14px;width:50%;border-radius:8px;background:#dfe5e1"></div></div></div>`));
  const sws = [...b.querySelectorAll('.sw')], cps = [...b.querySelectorAll('.cp')];
  return (u, D) => { sws.forEach((s, i) => pop(s, at(u, D, 0.05 + i * 0.07))); cps.forEach((c, i) => rise(c, at(u, D, 0.42 + i * 0.1) + 0.2, 30)); };
};

// ── AI prompt → generated tiles
W.prompt = (b, d, tint) => {
  const P = L(d.prompt);
  b.appendChild(h(`<div><div class="ab" style="left:60px;top:24px;width:800px;min-height:90px;border-radius:22px;background:#16201b;border:2px solid #33433a;padding:22px 150px 22px 26px;font-size:24px;line-height:1.35;white-space:normal"><span class="pt"></span><span class="caret" style="display:inline-block;width:3px;height:28px;background:rgb(${tint});vertical-align:middle;margin-left:3px"></span></div>
    <div class="gen ab" style="left:720px;top:46px;width:120px;height:54px;border-radius:99px;background:rgb(${tint});display:grid;place-items:center;color:#07100b"><svg width="28" height="28" viewBox="0 0 24 24"><path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="currentColor"/></svg></div>
    ${[0, 1, 2, 3].map(i => `<div class="tl ab" style="left:${60 + i * 202}px;top:180px;width:186px;height:290px;border-radius:20px;overflow:hidden;background:linear-gradient(${160 + i * 40}deg, hsl(${30 + i * 18} 85% 60%), hsl(${150 + i * 30} 55% 28%))">
      <div style="position:absolute;left:30px;top:90px;width:126px;height:126px;border-radius:99px;background:rgb(255 255 255/.25)"></div>${i === 0 ? `<div style="position:absolute;left:68px;top:120px;width:50px;height:50px;border-radius:99px;background:#fff;display:grid;place-items:center"><svg width="22" height="22" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#07100b"/></svg></div>` : ''}</div>`).join('')}</div>`));
  const pt = b.querySelector('.pt'), caret = b.querySelector('.caret'), gen = b.querySelector('.gen'), tls = [...b.querySelectorAll('.tl')];
  return (u, D) => {
    pt.textContent = P.slice(0, Math.round(seg(u, 0, D * 0.35) * P.length));
    caret.style.opacity = u < D * 0.4 && Math.floor(u * 3) % 2 === 0 ? 1 : 0;
    gen.style.transform = `scale(${u > D * 0.38 && u < D * 0.38 + 0.12 ? 0.9 : 1})`;
    tls.forEach((t, i) => { const x = at(u, D, 0.42 + i * 0.08); const k = clamp(x / 0.5); t.style.opacity = x > 0 ? 1 : 0; t.style.filter = k < 1 ? `blur(${(1 - k) * 14}px) saturate(${k})` : 'none'; t.style.transform = `scale(${0.9 + 0.1 * easeOut(k)})`; });
  };
};

// ── ad variants: meters race, a winner is picked
W.variants = (b, d, tint) => {
  const V = [0.48, 0.66, 0.92, 0.55];
  b.appendChild(h(`<div>${V.map((v, i) => `<div class="vc ab" style="left:${60 + i * 205}px;top:20px;width:185px;height:450px;border-radius:22px;background:#16201b;border:2px solid #33433a;overflow:hidden">
      <div style="height:200px;background:linear-gradient(${140 + i * 50}deg, hsl(${20 + i * 40} 80% 58%), hsl(${170 + i * 25} 50% 30%))"></div>
      <div class="mono" style="padding:18px 18px 0;font-size:22px">${String.fromCharCode(65 + i)}</div>
      <div style="position:absolute;left:18px;right:18px;bottom:22px;height:150px;border-radius:12px;background:#0f1a14;display:flex;align-items:flex-end;overflow:hidden"><div class="mt" style="width:100%;height:${v * 100}%;background:${i === 2 ? `rgb(${tint})` : '#3a4a41'};transform-origin:50% 100%"></div></div></div>`).join('')}
    <div class="win pill good" style="left:452px;top:440px">${CHECK.replace('width="100%" height="100%"', 'width="24" height="24"')}<span>${L(d.win)}</span></div></div>`));
  const vcs = [...b.querySelectorAll('.vc')], mts = [...b.querySelectorAll('.mt')], win = b.querySelector('.win');
  return (u, D) => {
    vcs.forEach((c, i) => { rise(c, at(u, D, 0.04 + i * 0.06) + 0.2, 30); c.style.borderColor = i === 2 && u > D * 0.7 ? `rgb(${tint})` : '#33433a'; c.style.opacity = u > D * 0.72 && i !== 2 ? 0.5 : c.style.opacity; });
    mts.forEach((m, i) => m.style.transform = `scaleY(${easeOut(seg(u, D * 0.3, D * 0.68))})`);
    pop(win, at(u, D, 0.74));
  };
};

// ── content calendar: posts drop into the week
W.calendar = (b, d, tint) => {
  const days = L(d.days);
  const chips = [[0, 0], [1, 1], [2, 0], [3, 1], [4, 0], [5, 1], [6, 0], [0, 1], [2, 1], [4, 1]];
  b.appendChild(h(`<div>${days.map((dd, i) => `<div class="mono ab" style="left:${50 + i * 118}px;top:20px;width:106px;text-align:center;font-size:18px;color:#8e9a93">${dd}</div><div class="ab" style="left:${50 + i * 118}px;top:56px;width:106px;height:400px;border-radius:16px;background:#16201b"></div>`).join('')}
    ${chips.map(([c, r], i) => `<div class="ch ab" style="left:${58 + c * 118}px;top:${70 + r * 190}px;width:90px;height:170px;border-radius:12px;background:${i % 3 === 0 ? `rgb(${tint})` : i % 3 === 1 ? '#2dd4bf' : '#7c9cff'}"><div style="margin:12px;height:70px;border-radius:8px;background:rgb(255 255 255/.35)"></div><div style="margin:0 12px;height:10px;border-radius:6px;background:rgb(7 16 11/.35)"></div><div style="margin:8px 12px;height:10px;width:40px;border-radius:6px;background:rgb(7 16 11/.25)"></div></div>`).join('')}</div>`));
  const chs = [...b.querySelectorAll('.ch')];
  return (u, D) => chs.forEach((c, i) => { const x = at(u, D, 0.06 + i * 0.065); const s = spring(x, 16, 0.6); c.style.opacity = x > 0 ? 1 : 0; c.style.transform = `translateY(${(1 - s) * -80}px)`; });
};
