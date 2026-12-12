// src/shared/inventory.ts
var KINDS = [
  ["weapon", "\u041E\u0440\u0443\u0436\u0438\u0435"],
  ["armor", "\u0414\u043E\u0441\u043F\u0435\u0445\u0438"],
  ["clothing", "\u041E\u0434\u0435\u0436\u0434\u0430"],
  ["magic", "\u041C\u0430\u0433\u0438\u0447\u0435\u0441\u043A\u0438\u0435"],
  ["consumable", "\u0420\u0430\u0441\u0445\u043E\u0434\u043D\u0438\u043A\u0438"],
  ["tool", "\u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B"],
  ["gear", "\u0421\u043D\u0430\u0440\u044F\u0436\u0435\u043D\u0438\u0435"]
];
var COINS = [["gp", "\u0437\u043C"], ["sp", "\u0441\u043C"], ["cp", "\u043C\u043C"]];
var itemId = (name) => name.toLowerCase().replace(/ё/g, "\u0435").replace(/[^a-zа-я0-9]+/g, "-").replace(/^-|-$/g, "");
var norm = (s) => s.toLowerCase().replace(/ё/g, "\u0435").replace(/\s+/g, " ").trim();
function knownItem(name, rules) {
  return knownEntry(name, rules)?.[1];
}
function knownEntry(name, rules) {
  const n = norm(name);
  return Object.entries(rules.items).find(([, i]) => norm(i.name) === n);
}
function push(list, it) {
  const id = itemId(it.pack ? `${it.pack}-${it.name}` : it.name);
  const same = list.find((x) => x.id === id);
  if (same) same.qty += it.qty;
  else list.push({ id, ...it });
}
function buildInventory(src, money, rules) {
  const items = [];
  for (const s of src) {
    if (s.pack) {
      const p = rules.packs[s.pack];
      if (!p) throw new Error(`\u043D\u0435\u0442 \u043D\u0430\u0431\u043E\u0440\u0430 \xAB${s.pack}\xBB \u0432 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0435`);
      for (const c of p.contents) {
        const known2 = knownItem(c.name, rules);
        push(items, { name: c.name, kind: c.kind ?? known2?.kind ?? "gear", qty: c.qty ?? 1, pack: p.name, text: known2?.text, roll: known2?.roll });
      }
      continue;
    }
    if (!s.name) throw new Error("\u0443 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u0430 \u043D\u0435\u0442 \u0438\u043C\u0435\u043D\u0438");
    const known = knownItem(s.name, rules);
    push(items, {
      name: s.name,
      kind: s.kind ?? known?.kind ?? "gear",
      qty: s.qty ?? 1,
      equipped: s.equipped,
      text: s.text ?? known?.text,
      roll: s.roll ?? known?.roll
    });
  }
  return { items, money: { gp: 0, sp: 0, cp: 0, ...money } };
}

// src/shared/gear.ts
var signed = (n) => n >= 0 ? `+${n}` : `${n}`;
var withMod = (dice, m) => m === 0 ? dice : `${dice}${signed(m)}`;
var modOf = (h, a) => h.abilities.find((x) => x.id === a).mod;
var equippedOf = (inv, rules) => inv.items.filter((i) => i.equipped && i.qty > 0).map((i) => ({ i, k: knownEntry(i.name, rules)?.[1] }));
function proficient(h, w) {
  if (h.weaponProf.includes(w.cat)) return true;
  return w.cat === "martial" && h.weaponProf.includes("martial-light") && !!w.props?.some((p) => p === "\u0444\u0435\u0445\u0442\u043E\u0432\u0430\u043B\u044C\u043D\u043E\u0435" || p === "\u043B\u0451\u0433\u043A\u043E\u0435");
}
function armorClass(h, inv, rules) {
  const dex = modOf(h, "dex");
  const str = h.abilities.find((x) => x.id === "str").score;
  const worn = equippedOf(inv, rules).filter((x) => x.k?.armor);
  const body = worn.find((x) => x.k.armor.type !== "shield");
  const shield = worn.find((x) => x.k.armor.type === "shield");
  const warn = [];
  let ac, note;
  if (body) {
    const a = body.k.armor;
    const d = a.type === "light" ? dex : a.type === "medium" ? Math.min(dex, 2) : 0;
    ac = a.ac + d;
    note = `${body.i.name.toLowerCase()} ${a.ac}${a.type !== "heavy" && d ? ` + \u041B\u043E\u0432 ${d}` : ""}`;
    if (a.str && str < a.str) warn.push(`${body.i.name}: \u043D\u0443\u0436\u043D\u0430 \u0421\u0438\u043B\u0430 ${a.str} \u2014 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u221210 \u0444\u0442`);
    if (a.stealth) warn.push(`${body.i.name}: \u043F\u043E\u043C\u0435\u0445\u0430 \u043D\u0430 \u0421\u043A\u0440\u044B\u0442\u043D\u043E\u0441\u0442\u044C`);
  } else {
    ac = 10 + dex;
    note = `\u0431\u0435\u0437 \u0434\u043E\u0441\u043F\u0435\u0445\u0430 10${dex ? ` + \u041B\u043E\u0432 ${dex}` : ""}`;
  }
  if (shield) {
    ac += shield.k.armor.ac;
    note += ` + \u0449\u0438\u0442 ${shield.k.armor.ac}`;
  }
  if (h.acBonus) {
    ac += h.acBonus.n;
    note += ` + ${h.acBonus.note} ${h.acBonus.n}`;
  }
  if (h.acNoteExtra) note += `; ${h.acNoteExtra}`;
  return { ac, note, warn };
}
function weaponAttacks(h, inv, rules) {
  const shield = equippedOf(inv, rules).some((x) => x.k?.armor?.type === "shield");
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  const list = [...inv.items].filter((i) => i.qty > 0).sort((a, b) => Number(!!b.equipped) - Number(!!a.equipped));
  for (const i of list) {
    const e = knownEntry(i.name, rules);
    const w = e?.[1].weapon;
    if (!e || !w || seen.has(e[0])) continue;
    seen.add(e[0]);
    const str = modOf(h, "str"), dex = modOf(h, "dex");
    const m = w.ranged ? dex : w.finesse ? Math.max(str, dex) : str;
    const bonus = m + (proficient(h, w) ? h.prof : 0);
    const two = !!w.vers && !shield;
    const mastery = w.mastery && h.masteryIds.includes(e[0]) ? rules.masteries?.[w.mastery] : void 0;
    const notes = [];
    if (two) notes.push("\u0434\u0432\u0443\u043C\u044F \u0440\u0443\u043A\u0430\u043C\u0438");
    const duelable = !!h.duel && !w.ranged && !two && !w.props?.includes("\u0434\u0432\u0443\u0440\u0443\u0447\u043D\u043E\u0435");
    const duel = duelable && !w.thrown;
    if (duel) notes.push("\u0414\u0443\u044D\u043B\u044F\u043D\u0442 +2");
    else if (duelable) notes.push("\u0414\u0443\u044D\u043B\u044F\u043D\u0442: +2 \u0432 \u0431\u043B\u0438\u0436\u043D\u0435\u043C \u0431\u043E\u044E");
    if (!proficient(h, w)) notes.push("\u0431\u0435\u0437 \u0432\u043B\u0430\u0434\u0435\u043D\u0438\u044F");
    out.push({
      name: e[1].name,
      bonus,
      damage: withMod(two ? w.vers : w.dmg, m + (duel ? 2 : 0)),
      type: w.type,
      range: w.range ? `${w.range} \u0444\u0442` : w.thrown ? `\u043C\u0435\u0442\u043D\u0443\u0442\u044C ${w.thrown} \u0444\u0442` : void 0,
      mastery,
      note: notes.join(", ") || void 0,
      inHand: !!i.equipped
    });
  }
  return out;
}

// src/shared/sheet.ts
var ABILITIES = ["str", "dex", "con", "int", "wis", "cha"];
var mod = (score) => Math.floor((score - 10) / 2);
var profBonus = (level) => 2 + Math.floor((level - 1) / 4);
var signed2 = (n) => n >= 0 ? `+${n}` : `${n}`;
var withMod2 = (dice, m) => m === 0 ? dice : `${dice}${signed2(m)}`;
function scaleCantrip(dice, level) {
  const mult = level >= 17 ? 4 : level >= 11 ? 3 : level >= 5 ? 2 : 1;
  return dice.replace(/^(\d*)d(\d+)/, (_m, n, s) => `${parseInt(n || "1") * mult}d${s}`);
}
var slugify = (s) => s.toLowerCase().replace(/\s+/g, "-");
function computeSheet(src, rules) {
  const prof = profBonus(src.level);
  const m = Object.fromEntries(ABILITIES.map((a) => [a, mod(src.abilities[a])]));
  const short = (a) => rules.abilities[a].short;
  for (const s of [...src.skills, ...src.expertise ?? []]) {
    if (!rules.skills[s]) throw new Error(`${src.slug}: \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u043D\u0430\u0432\u044B\u043A \xAB${s}\xBB`);
  }
  const skills = Object.entries(rules.skills).map(([id, sk]) => {
    const exp = src.expertise?.includes(id);
    const has = src.skills.includes(id);
    let bonus = m[sk.ability] + (exp ? 2 * prof : has ? prof : 0);
    const extra = src.skill_bonus?.[id];
    if (extra) bonus += Math.max(1, m[extra]);
    return { id, name: sk.name, ability: short(sk.ability), bonus, prof: exp ? "exp" : has ? "prof" : "" };
  });
  const perception = skills.find((s) => s.id === "perception").bonus;
  const abilities = ABILITIES.map((a) => ({
    id: a,
    name: rules.abilities[a].name,
    short: short(a),
    score: src.abilities[a],
    mod: m[a],
    save: m[a] + (src.saves.includes(a) ? prof : 0),
    saveProf: src.saves.includes(a)
  }));
  const extraAttacks = (src.attacks ?? []).map((w) => {
    const bonus = m[w.ability] + prof;
    const damage = withMod2(w.damage, m[w.ability]);
    const mastery = w.mastery ? rules.masteries[w.mastery] : void 0;
    if (w.mastery && !mastery) throw new Error(`${src.slug}: \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u043F\u0440\u0438\u0451\u043C \xAB${w.mastery}\xBB`);
    return {
      name: w.name,
      bonus,
      damage,
      type: w.type,
      range: w.range,
      mastery,
      rolls: [
        { label: `${w.name}: \u0430\u0442\u0430\u043A\u0430`, expr: `1d20${signed2(bonus)}`, kind: "attack" },
        { label: `${w.name}: \u0443\u0440\u043E\u043D`, expr: damage, kind: "damage" }
      ]
    };
  });
  let casting;
  const spells = [];
  if (src.spellcasting) {
    const cm = m[src.spellcasting.ability];
    casting = { ability: short(src.spellcasting.ability), dc: 8 + prof + cm, attack: prof + cm, slots: src.spellcasting.slots };
    const add = (id, free) => {
      const sp = rules.spells[id];
      if (!sp) throw new Error(`${src.slug}: \u043D\u0435\u0442 \u0437\u0430\u043A\u043B\u0438\u043D\u0430\u043D\u0438\u044F \xAB${id}\xBB \u0432 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0435`);
      const rolls = [];
      const info = [sp.level ? `${sp.level} \u043A\u0440\u0443\u0433` : "\u0437\u0430\u0433\u043E\u0432\u043E\u0440", sp.time, sp.range, sp.duration].filter(Boolean);
      if (sp.attack) {
        rolls.push({ label: `${sp.name}: \u0430\u0442\u0430\u043A\u0430`, expr: `1d20${signed2(casting.attack)}`, kind: "attack" });
        info.push(`\u0430\u0442\u0430\u043A\u0430 ${signed2(casting.attack)}`);
      }
      if (sp.save) info.push(`\u0441\u043F\u0430\u0441\u0431\u0440\u043E\u0441\u043E\u043A ${short(sp.save)} \u0421\u041B ${casting.dc}`);
      if (sp.damage) {
        const d = sp.scale ? scaleCantrip(sp.damage, src.level) : sp.damage;
        const n = sp.count ?? 1;
        for (let i = 1; i <= n; i++) rolls.push({ label: `${sp.name}: \u0443\u0440\u043E\u043D${n > 1 ? ` ${i}` : ""}`, expr: d, kind: "damage" });
        info.push(`${n > 1 ? `${n}\xD7` : ""}${d} ${sp.type ?? ""}`.trim());
      }
      if (sp.heal) {
        const h = sp.heal.replace("+mod", signed2(cm));
        rolls.push({ label: `${sp.name}: \u043B\u0435\u0447\u0435\u043D\u0438\u0435`, expr: h, kind: "heal" });
        info.push(`\u043B\u0435\u0447\u0438\u0442 ${h}`);
      }
      if (sp.ritual) info.push("\u0440\u0438\u0442\u0443\u0430\u043B");
      spells.push({ id, name: sp.name, level: sp.level, text: sp.text, info: info.join(" \xB7 "), prepared: true, free, rolls });
    };
    for (const id of src.spells ?? []) add(id);
    for (const f of src.free_spells ?? []) add(f.spell, { uses: f.uses ?? 1, reset: f.reset ?? "long", note: f.note });
    spells.sort((a, b) => a.level - b.level);
  }
  const features = (src.features ?? []).map((f) => {
    const rolls = [];
    if (f.damage) rolls.push({ label: `${f.name}: \u0443\u0440\u043E\u043D`, expr: f.damage, kind: "damage" });
    if (f.heal) rolls.push({ label: `${f.name}: \u043B\u0435\u0447\u0435\u043D\u0438\u0435`, expr: f.heal, kind: "heal" });
    if (f.roll) rolls.push({ label: f.name, expr: f.roll, kind: "other" });
    if (f.die) rolls.push({ label: f.name, expr: f.die, kind: "other" });
    let text = f.text;
    if (f.save) text += ` (\u0441\u043F\u0430\u0441\u0431\u0440\u043E\u0441\u043E\u043A ${short(f.save)} \u0421\u041B ${f.dc})`;
    return { id: slugify(f.name), name: f.name, text, uses: f.uses, pool: f.pool, reset: f.reset, rolls };
  });
  const base2 = {
    slug: src.slug,
    name: src.name,
    title: src.title,
    level: src.level,
    prof,
    hp: src.hp,
    ac: 10,
    acNote: src.ac_note,
    speed: src.speed,
    init: m.dex + (src.alert ? prof : 0),
    passive: 10 + perception,
    senses: src.senses,
    resist: src.resist,
    abilities,
    skills,
    attacks: extraAttacks,
    extraAttacks,
    casting,
    spells,
    features,
    gear: {
      weaponProf: src.weapons ?? ["simple"],
      masteryIds: src.mastery ?? [],
      acBonus: src.ac_bonus ?? (src.fighting_style === "defense" ? { n: 1, note: "\u041E\u0431\u043E\u0440\u043E\u043D\u0430" } : void 0),
      duel: src.fighting_style === "dueling" || void 0,
      acNoteExtra: src.ac_note
    },
    gearWarn: [],
    inventory: buildInventory(src.inventory ?? [], src.money, rules),
    about: src.about,
    tips: src.tips ?? [],
    story: src.story ?? []
  };
  for (const id of src.mastery ?? []) if (!rules.items[id]?.weapon) throw new Error(`${src.slug}: \u043F\u0440\u0438\u0451\u043C \u0434\u043B\u044F \xAB${id}\xBB \u2014 \u043D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043E\u0440\u0443\u0436\u0438\u044F \u0432 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0435`);
  return withGear(base2, base2.inventory, rules);
}
function withGear(s, inv, rules) {
  const owner = { slug: s.slug, prof: s.prof, abilities: s.abilities, ...s.gear };
  const ac = armorClass(owner, inv, rules);
  const weapons = weaponAttacks(owner, inv, rules).map((a) => ({
    ...a,
    rolls: [
      { label: `${a.name}: \u0430\u0442\u0430\u043A\u0430`, expr: `1d20${signed2(a.bonus)}`, kind: "attack" },
      { label: `${a.name}: \u0443\u0440\u043E\u043D`, expr: a.damage, kind: "damage" }
    ]
  }));
  return { ...s, ac: ac.ac, acNote: ac.note, gearWarn: ac.warn, attacks: [...weapons, ...s.extraAttacks] };
}

// src/shared/levelup.ts
function applyPicks(src, choices, picks2) {
  const out = structuredClone(src);
  for (const c of choices) {
    for (const id of (picks2[c.id] ?? []).slice(0, c.pick)) {
      const o = c.options.find((x) => x.id === id);
      if (!o) continue;
      for (const [k, v] of Object.entries(o.patch)) {
        if (k.endsWith("+")) {
          const key = k.slice(0, -1);
          const prev = out[key] ?? [];
          const add = v.filter((x) => typeof x !== "string" || !prev.includes(x));
          out[key] = [...prev, ...add];
        } else out[k] = v;
      }
    }
  }
  return out;
}
function togglePick(picks2, c, id) {
  const cur = picks2[c.id] ?? [];
  let next;
  if (cur.includes(id)) next = cur.filter((x) => x !== id);
  else if (c.pick === 1) next = [id];
  else next = [...cur, id].slice(-c.pick);
  return { ...picks2, [c.id]: next };
}
function picksText(name, choices, picks2) {
  const parts = choices.map((c) => {
    const names = (picks2[c.id] ?? []).map((id) => c.options.find((o) => o.id === id)?.name).filter(Boolean);
    return `${c.title.split(" \u2014 ")[0]} \u2014 ${names.length ? names.join(", ") : "\u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D\u043E"}`;
  });
  return `${name}: ${parts.join("; ")}`;
}
var complete = (choices, picks2) => choices.every((c) => (picks2[c.id] ?? []).length === c.pick);

// src/levelup/page.ts
var D = window.LEVELUP;
var KEY = `levelup:${D.src.slug}:${D.level}`;
var esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
var picks = {};
try {
  picks = JSON.parse(localStorage.getItem(KEY) ?? "{}");
} catch {
}
var base = computeSheet(D.src, D.rules);
var app = document.getElementById("app");
var boxes = (n) => `<span class="boxes">${"<i></i>".repeat(n)}</span>`;
var rest = (r) => r === "short" ? "\u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u043E\u0442\u0434\u044B\u0445" : "\u0434\u043E\u043B\u0433\u0438\u0439 \u043E\u0442\u0434\u044B\u0445";
var nw = (changed, html) => changed ? `<span class="new">${html}</span>` : html;
function choicesHtml() {
  return D.choices.map((c) => {
    const cur = picks[c.id] ?? [];
    const opts = c.options.map((o) => {
      const exp = o.patch["expertise+"]?.[0];
      const sk = exp ? base.skills.find((k) => k.id === exp) : void 0;
      const gain = sk ? ` \xB7 \u0441\u0435\u0439\u0447\u0430\u0441 ${signed2(sk.bonus)} \u2192 \u0441\u0442\u0430\u043D\u0435\u0442 ${signed2(sk.bonus + base.prof)}` : "";
      return `
      <button class="opt ${cur.includes(o.id) ? "on" : ""}" data-c="${esc(c.id)}" data-o="${esc(o.id)}">
        <span class="mark">${c.pick === 1 ? cur.includes(o.id) ? "\u25C9" : "\u25CB" : cur.includes(o.id) ? "\u2611" : "\u2610"}</span>
        <span><b>${esc(o.name)}</b>${o.advice ? ' <span class="adv">\u0441\u043E\u0432\u0435\u0442</span>' : ""}<br><small>${esc(o.text)}${gain}${o.note ? ` \u2014 ${esc(o.note)}` : ""}</small></span>
      </button>`;
    }).join("");
    return `<section class="choice">
      <h3>${esc(c.title)} <small>${cur.length}/${c.pick}</small></h3>
      ${c.hint ? `<p class="hint">${esc(c.hint)}</p>` : ""}
      ${opts}
    </section>`;
  }).join("");
}
function sheetHtml(s) {
  const skill = (id) => base.skills.find((x) => x.id === id);
  const prevSpells = new Set(base.spells.map((x) => x.id));
  const prevFeat = new Set(base.features.map((x) => x.id));
  const prevAtk = new Map(base.attacks.map((a) => [a.name, a.damage]));
  const casting = s.casting;
  const slots = casting ? Object.entries(casting.slots).map(([lv, n]) => `${lv} \u043A\u0440\u0443\u0433 ${boxes(n)}`).join(" ") : "";
  const byKind = KINDS.map(([k, label]) => {
    const items = s.inventory.items.filter((i) => i.kind === k);
    return items.length ? `<p><b>${label}:</b> ${items.map((i) => `${esc(i.name)}${i.qty > 1 ? ` \xD7${i.qty}` : ""}${i.equipped ? " \u2713" : ""}`).join(", ")}</p>` : "";
  }).join("");
  const money = COINS.filter(([c]) => s.inventory.money[c]).map(([c, n]) => `${s.inventory.money[c]} ${n}`).join(" ") || "\u2014";
  return `
  <header class="hdr">
    <div><h1>${esc(s.name)}</h1><div class="sub">${esc(s.title)}</div></div>
    <div class="stats">
      <div><small>HP</small><b>${s.hp}</b></div>
      <div><small>\u041A\u0414</small><b>${nw(s.ac !== base.ac, String(s.ac))}</b></div>
      <div><small>\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C</small><b>${s.speed}</b></div>
      <div><small>\u0418\u043D\u0438\u0446\u0438\u0430\u0442\u0438\u0432\u0430</small><b>${signed2(s.init)}</b></div>
      <div><small>\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u0442\u0432\u043E</small><b>${signed2(s.prof)}</b></div>
      <div><small>\u041F\u0430\u0441\u0441. \u0432\u043D\u0438\u043C.</small><b>${nw(s.passive !== base.passive, String(s.passive))}</b></div>
    </div>
  </header>
  <p class="note">\u041A\u0414: ${esc(s.acNote)}${s.senses ? ` \xB7 ${esc(s.senses)}` : ""}${s.resist?.length ? ` \xB7 \u0441\u043E\u043F\u0440\u043E\u0442\u0438\u0432\u043B\u0435\u043D\u0438\u0435: ${esc(s.resist.join(", "))}` : ""}</p>
  <div class="cols">
    <section>
      <h2>\u0425\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0438</h2>
      <table class="ab"><tr><th></th><th>\u0437\u043D\u0430\u0447.</th><th>\u043C\u043E\u0434.</th><th>\u0441\u043F\u0430\u0441.</th></tr>
      ${s.abilities.map((a) => `<tr><td>${esc(a.name)}</td><td>${a.score}</td><td><b>${signed2(a.mod)}</b></td><td>${a.saveProf ? "\u25CF " : ""}${signed2(a.save)}</td></tr>`).join("")}
      </table>
      <h2>\u041D\u0430\u0432\u044B\u043A\u0438</h2>
      <table class="sk">${s.skills.map((k) => `<tr class="${k.prof ? "" : "dim"}"><td>${k.prof === "exp" ? "\u25C6" : k.prof ? "\u25CF" : ""}</td><td>${esc(k.name)} <small>${esc(k.ability)}</small></td><td>${nw(k.bonus !== skill(k.id).bonus, signed2(k.bonus))}</td></tr>`).join("")}</table>
      <p class="legend">\u25CF \u0432\u043B\u0430\u0434\u0435\u043D\u0438\u0435 \xB7 \u25C6 \u043A\u043E\u043C\u043F\u0435\u0442\u0435\u043D\u0442\u043D\u043E\u0441\u0442\u044C (\xD72)</p>
    </section>
    <section>
      <h2>\u0410\u0442\u0430\u043A\u0438</h2>
      ${s.attacks.map((a) => `<p><b>${esc(a.name)}</b> ${signed2(a.bonus)} \xB7 ${nw(prevAtk.get(a.name) !== a.damage, esc(a.damage))} ${esc(a.type)}${a.range ? ` \xB7 ${esc(a.range)}` : ""}${a.note ? ` <small>(${esc(a.note)})</small>` : ""}${a.mastery ? `<br><small>\u043F\u0440\u0438\u0451\u043C \xAB${esc(a.mastery.name)}\xBB: ${esc(a.mastery.text)}</small>` : ""}</p>`).join("")}
      ${casting ? `<h2>\u041C\u0430\u0433\u0438\u044F</h2><p class="note">\u0425\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0430 ${esc(casting.ability)} \xB7 \u0421\u041B \u0441\u043F\u0430\u0441\u0431\u0440\u043E\u0441\u043A\u0430 ${casting.dc} \xB7 \u0430\u0442\u0430\u043A\u0430 ${signed2(casting.attack)} \xB7 \u044F\u0447\u0435\u0439\u043A\u0438:</p><p class="slots">${slots}</p>
      ${s.spells.map((sp) => `<p class="${prevSpells.has(sp.id) ? "" : "newblock"}"><b>${esc(sp.name)}</b>${prevSpells.has(sp.id) ? "" : ' <span class="adv">\u043D\u043E\u0432\u043E\u0435</span>'}${sp.free ? ` ${boxes(sp.free.uses)} <small>\u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E, ${rest(sp.free.reset)}${sp.free.note ? ` \xB7 ${esc(sp.free.note)}` : ""}</small>` : ""}<br><small>${esc(sp.info)}</small><br>${esc(sp.text)}</p>`).join("")}` : ""}
      <h2>\u0423\u043C\u0435\u043D\u0438\u044F</h2>
      ${s.features.map((f) => `<p class="${prevFeat.has(f.id) ? "" : "newblock"}"><b>${esc(f.name)}</b>${f.uses ? ` ${boxes(f.uses)} <small>${rest(f.reset)}</small>` : ""}${f.pool ? ` ${boxes(f.pool)} <small>\u0437\u0430\u043F\u0430\u0441 ${f.pool} HP, ${rest(f.reset)}</small>` : ""}<br>${esc(f.text)}</p>`).join("")}
      <h2>\u0421\u043D\u0430\u0440\u044F\u0436\u0435\u043D\u0438\u0435</h2>
      ${byKind}<p><b>\u0414\u0435\u043D\u044C\u0433\u0438:</b> ${money}</p>
    </section>
  </div>
  ${s.about ? `<h2>\u041E \u0433\u0435\u0440\u043E\u0435</h2><p>${esc(s.about)}</p>` : ""}
  ${s.tips.length ? `<h2>\u041F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0438</h2><ul>${s.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}`;
}
function render() {
  const sheet = computeSheet(applyPicks(D.src, D.choices, picks), D.rules);
  const done = complete(D.choices, picks);
  const summary = picksText(D.src.name, D.choices, picks);
  app.innerHTML = `
  <aside class="pick">
    <h2>\u0412\u044B\u0431\u043E\u0440 \u043D\u0430 ${D.level}-\u043C \u0443\u0440\u043E\u0432\u043D\u0435</h2>
    <p class="hint">\u041D\u0430\u0436\u0438\u043C\u0430\u0439 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u044B \u2014 \u043B\u0438\u0441\u0442 \u0441\u043F\u0440\u0430\u0432\u0430 \u043F\u0435\u0440\u0435\u0441\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441\u0440\u0430\u0437\u0443. \u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u043F\u043E\u0434\u0441\u0432\u0435\u0447\u0435\u043D\u044B.</p>
    ${choicesHtml()}
    <div class="done ${done ? "ok" : ""}">${done ? "\u2705 \u0412\u0441\u0451 \u0432\u044B\u0431\u0440\u0430\u043D\u043E" : "\u0412\u044B\u0431\u0435\u0440\u0438 \u0432\u0441\u0435 \u043F\u0443\u043D\u043A\u0442\u044B"}</div>
    <p class="summary">${esc(summary)}</p>
    <div class="row">
      <button id="copy" ${done ? "" : "disabled"}>\u{1F4CB} \u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0432\u044B\u0431\u043E\u0440</button>
      <button id="print">\u{1F5A8} \u041F\u0435\u0447\u0430\u0442\u044C</button>
      <button id="reset" class="link">\u0441\u0431\u0440\u043E\u0441\u0438\u0442\u044C</button>
    </div>
    <p class="hint">\u0421\u043A\u043E\u043F\u0438\u0440\u0443\u0439 \u0438 \u043F\u0440\u0438\u0448\u043B\u0438 \u043C\u0430\u0441\u0442\u0435\u0440\u0443 \u2014 \u043E\u043D \u0432\u043D\u0435\u0441\u0451\u0442 \u0432\u044B\u0431\u043E\u0440 \u0432 \u043B\u0438\u0441\u0442 \u043D\u0430 \u0441\u0442\u043E\u043B\u0435.</p>
  </aside>
  <main class="sheet">
    <p class="print-only">${esc(summary)}</p>
    ${sheetHtml(sheet)}
    <p class="foot">\u041F\u0440\u0430\u0432\u0438\u043B\u0430 \u2014 SRD 5.2 \xA9 Wizards of the Coast, CC BY 4.0. \u0422\u0435\u043A\u0441\u0442\u044B \u2014 \u043F\u0435\u0440\u0435\u0441\u043A\u0430\u0437.</p>
  </main>`;
}
app.addEventListener("click", async (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.c) {
    const c = D.choices.find((x) => x.id === b.dataset.c);
    picks = togglePick(picks, c, b.dataset.o);
    localStorage.setItem(KEY, JSON.stringify(picks));
    render();
  } else if (b.id === "copy") {
    const text = picksText(D.src.name, D.choices, picks);
    try {
      await navigator.clipboard.writeText(text);
      b.textContent = "\u2705 \u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E";
    } catch {
      prompt("\u0421\u043A\u043E\u043F\u0438\u0440\u0443\u0439 \u0441\u0442\u0440\u043E\u043A\u0443:", text);
    }
  } else if (b.id === "print") window.print();
  else if (b.id === "reset") {
    picks = {};
    localStorage.removeItem(KEY);
    render();
  }
});
render();
