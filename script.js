'use strict';

const KEY = 'prompt-library-v1';

let library;

try {


    const stored = JSON.parse(localStorage.getItem(KEY));

    library = Array.isArray(stored) && stored.every(p => p && typeof p.title === 'string' && typeof p.body === 'string') ? stored : structuredClone(SEED);

}
catch {


    library = structuredClone(SEED);

}

let selected = library[0]?.id || null, search = '', favoritesOnly = false, collapsed = new Set(
    library.map(p => p.category || 'Uncategorized')
), values = {}, direct = false, directText = '', status = '';

const $ = id => document.getElementById(id);

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const placeholders = s => [...new Set([...s.matchAll(/\[([^\]\n]+)\]/g)].map(x => x[1]))];

function save() {

    try {


        localStorage.setItem(KEY, JSON.stringify(library));

    }
    catch {


        alert('Browser storage is unavailable or full. Export a backup to protect your prompts.');

    }
}

function active() {

    return library.find(p => p.id === selected);
}

function build() {

    const p = active();
    if (!p)
        return '';
    return p.body.replace(/\[([^\]\n]+)\]/g, (match, k) => values[k]?.trim() ? values[k] : match);
}

function refreshNav() {

    const q = search.trim().toLowerCase();
    const items = library.filter(p => (!favoritesOnly || p.favorite) && [p.title, p.body, p.category, p.collection].join(' ').toLowerCase().includes(q));
    const cats = [...new Set(items.map(p => p.category || 'Uncategorized'))].sort();
    $('nav').innerHTML = cats.map(c => {

        const ps = items.filter(p => (p.category || 'Uncategorized') === c);
        return `<div class="nav-group">\
<button class="nav-title" data-cat="${esc(c)}">${collapsed.has(c) ? '▸' : '▾'} ${esc(c)} <span>${ps.length}</span>\
</button>${collapsed.has(c) ? '' : ps.map(p => `<button class="nav-item ${p.id === selected ? 'active' : ''}" data-id="${esc(p.id)}">${p.favorite ? '★ ' : ''}${esc(p.title)}</button>`).join('')}</div>`;
    }).join('') || '<p class="muted">No matching prompts.</p>';
    $('totalHeader').textContent = library.length + ' prompts';
    $('allBtn').classList.toggle('primary', !favoritesOnly);
    $('favBtn').classList.toggle('primary', favoritesOnly);
}

function select(id) {

    selected = id;
    values = {};
    direct = false;
    directText = '';
    status = '';
    refreshNav();
    render();
}

function render() {

    const p = active();
    if (!p) {


        $('detail').innerHTML = '<div class="empty">No prompts yet. Select Add New Prompt to begin.</div>';

        return;

    }
    const fields = placeholders(p.body);
    $('detail').innerHTML = `<div class="row space">\
<span class="pill">${esc(p.category || 'Uncategorized')}</span>\
<div class="top-actions">\
<button class="btn" id="starBtn">${p.favorite ? '★ Favorited' : '☆ Favorite'}</button>\
<button class="btn" id="editBtn">Edit prompt</button>\
</div>\
</div>\
<h2 style="margin-top:15px">${esc(p.title)}</h2>${p.collection ? `<p class="muted">Original collection: ${esc(p.collection)}</p>` : ''}${p.title === 'Meeting Notes to Action Items' ? '<div class="hint">This original prompt appears to end mid-sentence (“action it”). You can correct it using Edit prompt.</div>' : ''}<div class="tabs">\
<button class="btn ${!direct ? 'primary' : ''}" id="fieldsTab" aria-pressed="${!direct}">Fill in fields</button>\
<button class="btn ${direct ? 'primary' : ''}" id="directTab" aria-pressed="${direct}">Edit directly</button>\
</div>\
<div id="fieldArea" class="${direct ? 'hidden' : ''}">${fields.length ? `<p class="muted">Fill in the blanks below. Unfilled placeholders remain visible in the preview.</p>\
<div class="field-grid">${fields.map((f, i) => `<div>\
<label for="field${i}">${esc(f)}</label>${/text|data|problem|situation|transcript/i.test(f) ? `<textarea class="input" rows="4" id="field${i}" data-field="${esc(f)}" placeholder="Enter ${esc(f)}...">\
</textarea>` : `<input class="input" id="field${i}" data-field="${esc(f)}" placeholder="Enter ${esc(f)}...">`}</div>`).join('')}</div>` : '<p class="muted">This prompt is ready to copy. You can also edit it directly.</p>'}</div>\
<div id="directArea" class="${direct ? '' : 'hidden'}">\
<label for="directInput">Editable completed prompt</label>\
<textarea class="input" id="directInput" rows="10">\
</textarea>\
</div>\
<h3>Live prompt preview</h3>\
<div class="preview" id="preview">\
</div>\
<div class="row" style="margin-top:16px">\
<button class="btn primary" id="copyBtn">⧉ Copy Complete Prompt</button>\
<button class="btn" id="resetBtn">↺ Reset</button>\
</div>\
<p id="status" class="status" aria-live="polite">\
</p>`;
    document.querySelectorAll('[data-field]').forEach(el => {

        el.value = values[el.dataset.field] || '';
        el.addEventListener('input', () => {

            values[el.dataset.field] = el.value;
            updatePreview();
        });
    });
    $('directInput').value = directText;
    $('directInput').addEventListener('input', e => {

        directText = e.target.value;
        updatePreview();
    });
    $('fieldsTab').onclick = () => {

        direct = false;
        render();
    };
    $('directTab').onclick = () => {

        if (!direct)
            directText = build();
        direct = true;
        render();
    };
    $('starBtn').onclick = () => {

        p.favorite = !p.favorite;
        save();
        refreshNav();
        render();
    };
    $('editBtn').onclick = () => openEditor(p);
    $('copyBtn').onclick = async () => {

        const text = direct ? directText : build();
        try {


            await navigator.clipboard.writeText(text);

            status = 'Copied to clipboard.';

        }
        catch {


            const t = document.createElement('textarea');

            t.value = text;

            document.body.appendChild(t);

            t.select();

            try {


                status = document.execCommand('copy') ? 'Copied to clipboard.' : 'Copy was blocked. Select the preview text and copy manually.';

            }
            catch {


                status = 'Copy was blocked. Select the preview text and copy manually.';

            }

            t.remove();

        }
        $('status').textContent = status;
    };
    $('resetBtn').onclick = () => {

        values = {};
        direct = false;
        directText = '';
        render();
    };
    updatePreview();
}

function updatePreview() {

    $('preview').textContent = direct ? directText : build();
    $('status').textContent = status;
}

function openEditor(p) {

    const creating = !p;
    const x = p || { title: '', category: '', body: '', collection: '' };
    $('modalHost').innerHTML = `<div class="modal-backdrop">\
<div class="modal" role="dialog" aria-modal="true" aria-label="${creating ? 'Add' : 'Edit'} prompt">\
<h2>${creating ? 'Add New Prompt' : 'Edit Prompt'}</h2>\
<form id="editForm">\
<label for="ptitle">Prompt title</label>\
<input class="input" id="ptitle" required value="${esc(x.title)}">\
<label for="pcat">Category</label>\
<input class="input" id="pcat" list="categories" required value="${esc(x.category)}">\
<datalist id="categories">${[...new Set(library.map(p => p.category))].map(c => `<option value="${esc(c)}">`).join('')}</datalist>\
<label for="pcollection">Original collection (optional)</label>\
<input class="input" id="pcollection" value="${esc(x.collection)}">\
<label for="pbody">Prompt text — use [brackets] for input fields</label>\
<textarea class="input" id="pbody" rows="9" required>\
</textarea>\
<div class="row" style="margin-top:15px">\
<button class="btn primary" type="submit">Save Prompt</button>\
<button class="btn" type="button" id="cancelEdit">Cancel</button>\
</div>\
</form>\
</div>\
</div>`;
    $('pbody').value = x.body;
    $('cancelEdit').onclick = () => {

        $('modalHost').innerHTML = '';
    };
    $('editForm').onsubmit = e => {

        e.preventDefault();
        const obj = { title: $('ptitle').value.trim(), category: $('pcat').value.trim(), collection: $('pcollection').value.trim(), body: $('pbody').value };
        if (!obj.title || !obj.category || !obj.body.trim())
            return;
        if (creating) {


            obj.id = 'p' + Date.now() + '-' + Math.random().toString(36).slice(2, 7);

            obj.favorite = false;

            library.push(obj);

        }
        else
            Object.assign(p, obj);
        save();
        $('modalHost').innerHTML = '';
        select(creating ? obj.id : p.id);
    };
}

$('search').oninput = e => {

    search = e.target.value;
    refreshNav();
};

$('nav').onclick = e => {

    const id = e.target.closest('[data-id]');
    const cat = e.target.closest('[data-cat]');
    if (id)
        select(id.dataset.id);
    else if (cat) {


        const c = cat.dataset.cat;

        collapsed.has(c) ? collapsed.delete(c) : collapsed.add(c);

        refreshNav();

    }
};

$('allBtn').onclick = () => {

    favoritesOnly = false;
    refreshNav();
};

$('favBtn').onclick = () => {

    favoritesOnly = true;
    refreshNav();
};

$('addBtn').onclick = () => openEditor(null);

$('exportBtn').onclick = () => {

    const blob = new Blob([JSON.stringify(library, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'my-prompt-library-backup.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
};

$('importBtn').onclick = () => $('fileImport').click();

$('fileImport').onchange = async (e) => {

    const file = e.target.files[0];
    if (!file)
        return;
    try {


        const data = JSON.parse(await file.text());

        if (!Array.isArray(data) || !data.every(p => p && typeof p.title === 'string' && typeof p.body === 'string' && typeof p.category === 'string'))
            throw Error('Invalid prompt backup');

        if (!confirm('Replace your current library with ' + data.length + ' imported prompts? Export a backup first if needed.'))
            return;

        library = data.map((p, i) => ({ id: 'import' + i + '-' + Date.now(), title: p.title, body: p.body, category: p.category, collection: typeof p.collection === 'string' ? p.collection : '', favorite: !!p.favorite }));

        save();

        select(library[0]?.id || null);

    }
    catch (err) {


        alert('Unable to import: ' + err.message);

    }
    finally {


        e.target.value = '';

    }
};

refreshNav();

render();
