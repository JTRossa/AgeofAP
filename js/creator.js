// Character creator (map) and period wardrobe (cities). Both render live portraits of the traveller.
import { makeFigure, portraitOf, SKINS, HAIR_STYLES, HAIR_COLORS, COATS, TRAVELLER, normalizeLook, dress } from './characters.js';
import { sfx } from './audio.js';
import * as THREE from 'three';

const $ = id => document.getElementById(id);
const hex = c => '#' + c.toString(16).padStart(6, '0');

// Creates or edits the traveller. Resolves { name, look } (or null if cancelled when editing).
export function openCreator({ openModal, closeModal, name = '', look = null, editing = false, cls = '', askClass = false }) {
  return new Promise(resolve => {
    const L = look ? { ...normalizeLook(look) } : { v: 2, body: 'girl', skin: SKINS[0], hair: 'long', hairColor: HAIR_COLORS[0], coat: COATS[0], lower: 'trousers', hat: 'traveller' };
    let nm = name;
    openModal(`<h2>${editing ? 'Edit your time traveller' : 'Create your time traveller'}</h2>
      <div class="creator"><div><img id="cPrev" alt="Your traveller"><div class="c-turn"><button class="opt" id="cRot">↻ Turn</button></div></div><div class="c-opts">
        <label for="cName">Name</label><input type="text" id="cName" maxlength="16" placeholder="${askClass ? 'Your first name' : 'Your traveller\'s name'}" value="${nm.replace(/"/g, '&quot;')}">
        <div class="c-row"><div><label>I am a</label><div class="swatches" id="cBody"></div></div><div><label>Skin</label><div class="swatches" id="cSkin"></div></div></div>
        <label>Hair</label><div class="swatches" id="cHair"></div>
        <div class="swatches" id="cHairC" style="margin-top:6px"></div>
        <label>Traveller's coat</label><div class="swatches" id="cCoat"></div>
        <div class="c-row"><div><label>Wearing</label><div class="swatches" id="cLower"></div></div><div><label>Hat</label><div class="swatches" id="cHat"></div></div></div>
        ${askClass ? `<label for="cCls">Class code <span style="font-weight:400">(from your teacher, optional)</span></label><input type="text" id="cCls" maxlength="24" placeholder="e.g. AP1-2026" value="${cls.replace(/"/g, '&quot;')}" style="text-transform:uppercase">
        <p class="c-note">With a class code, your teacher can see your first name, how far you get and your answers. Nothing else is shared.</p>` : ''}
        <p class="c-note">In each city Astro will give you local clothes, so you blend in.</p>
        <p id="cErr" style="color:var(--bad);font-size:14px;margin:8px 0 0" class="hidden">Give your traveller a name first.</p></div></div>
      <div class="modal-actions">${editing ? '<button class="big secondary" id="cCancel">Cancel</button>' : ''}<button class="big" id="cGo">${editing ? 'Save' : 'Start the adventure'}</button></div>`);
    $('modal-card').classList.add('wide');
    let rot = 0.25;
    const render = () => { const f = makeFigure(dress(L)); f.rotation.y = rot - 0.25; const g = new THREE.Group(); g.add(f); $('cPrev').src = portraitOf(g, '#cfe3f2', true); };
    const group = (id, items, key, label, swatch) => {
      $(id).innerHTML = '';
      items.forEach(v => {
        const b = document.createElement(swatch ? 'div' : 'button');
        b.className = (swatch ? 'sw' : 'opt') + (L[key] === (Array.isArray(v) ? v[0] : v) ? ' sel' : '');
        if (swatch) b.style.background = hex(v); else b.textContent = label(v);
        b.onclick = () => { L[key] = Array.isArray(v) ? v[0] : v; [...$(id).children].forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sfx.click(); render(); };
        $(id).appendChild(b);
      });
    };
    group('cBody', [['girl', 'Girl'], ['boy', 'Boy']], 'body', v => v[1]);
    group('cSkin', SKINS, 'skin', null, true);
    group('cHair', HAIR_STYLES, 'hair', v => v[1]);
    group('cHairC', HAIR_COLORS, 'hairColor', null, true);
    group('cCoat', COATS, 'coat', null, true);
    group('cLower', [['trousers', 'Trousers'], ['skirt', 'Long coat']], 'lower', v => v[1]);
    group('cHat', [['traveller', 'Explorer hat'], ['hood', 'Hood'], ['none', 'No hat']], 'hat', v => v[1]);
    $('cRot').onclick = () => { rot += Math.PI / 2; sfx.click(); render(); };
    $('cName').oninput = e => { nm = e.target.value.trim(); $('cErr').classList.add('hidden'); };
    $('cGo').onclick = () => { nm = $('cName').value.trim(); if (!nm) { $('cErr').classList.remove('hidden'); $('cName').focus(); return; } const c = $('cCls') ? $('cCls').value.trim().toUpperCase() : cls; closeModal(); resolve({ name: nm, look: L, cls: c }); };
    if (editing) $('cCancel').onclick = () => { closeModal(); resolve(null); };
    render();
  });
}

// Pick a period outfit for this city. Resolves the outfit id (or null if cancelled).
export function openWardrobe({ openModal, closeModal, look, wardrobe = [], current = 'traveller', city = '', intro = false }) {
  return new Promise(resolve => {
    const all = [...wardrobe, TRAVELLER];
    let sel = current || (wardrobe[0] && wardrobe[0].id) || 'traveller';
    openModal(`<h2>${intro ? 'Astro\'s wardrobe' : 'Wardrobe'}</h2>
      <p>${intro ? `Astro has packed some local clothes so you blend in. Pick one. You can change any time from the Menu.` : `Clothes worn in ${city}. Pick one to change.`}</p>
      <div class="wardrobe" id="wdGrid"></div>
      <div class="modal-actions">${intro ? '' : '<button class="big secondary" id="wdCancel">Cancel</button>'}<button class="big" id="wdGo">Wear this ▸</button></div>`);
    $('modal-card').classList.add('wide');
    $('wdGrid').innerHTML = all.map(o => `<button class="wd-card${o.id === sel ? ' sel' : ''}" data-id="${o.id}"><img src="${portraitOf(makeFigure(dress(look, o)), o.id === 'traveller' ? '#cfe3f2' : '#efe0bd', true)}" alt=""><b>${o.name}</b><span>${o.note || ''}</span></button>`).join('');
    document.querySelectorAll('.wd-card').forEach(b => b.onclick = () => { sel = b.dataset.id; document.querySelectorAll('.wd-card').forEach(x => x.classList.toggle('sel', x === b)); sfx.click(); });
    $('wdGo').onclick = () => { sfx.click(); closeModal(); resolve(sel); };
    if (!intro) $('wdCancel').onclick = () => { closeModal(); resolve(null); };
  });
}
