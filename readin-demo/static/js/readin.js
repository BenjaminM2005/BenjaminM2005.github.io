// Interactive parts of ReadIn, in plain JavaScript.
// Each part first checks that its element is on the page, so one file works everywhere.
// Nothing here decides who can see what. Flask does that before the page is sent.

const LEVELS = ['None', 'Confidential', 'Secret', 'Top Secret'];
const DAY = 24 * 60 * 60 * 1000;

// Today's date comes from the server (see <body data-today="...">)
const today = new Date(document.body.dataset.today + 'T00:00:00');

function niceDate(date) {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// Same date, a number of years later
function addYears(date, years) {
    const copy = new Date(date);
    copy.setFullYear(copy.getFullYear() + Number(years));
    return copy;
}

function plural(number, word) {
    return number + ' ' + word + (number === 1 ? '' : 's');
}


// ---------- 1. Page marking: show the highest label on the page ----------
const marking = document.getElementById('page-marking');

function updateMarking() {
    if (!marking) { return; }
    // Legal Hold hides the original label, so it counts as CUI to be safe
    const rank = { Unclassified: 0, CUI: 1, LegalHold: 1, ITAR: 2 };
    const names = ['Unclassified', 'CUI', 'ITAR'];
    let highest = 0;
    document.querySelectorAll('main .lbl[data-label]:not(.policy .lbl)').forEach(function (label) {
        const isShowing = label.offsetParent !== null;
        if (isShowing) { highest = Math.max(highest, rank[label.dataset.label]); }
    });
    marking.dataset.label = names[highest];
    marking.querySelector('strong').textContent = names[highest];
}
updateMarking();


// ---------- 2. ID badge: click to flip ----------
const idCard = document.getElementById('id-card');
if (idCard) {
    idCard.addEventListener('click', function () { idCard.classList.toggle('flipped'); });
}


// ---------- 3. Days left on each message ----------
document.querySelectorAll('.keep[data-keep]').forEach(function (keep) {
    const sent = new Date(keep.dataset.sent.slice(0, 10) + 'T00:00:00');
    const until = new Date(keep.dataset.keep + 'T00:00:00');
    const daysLeft = Math.round((until - today) / DAY);
    const share = Math.max(0, Math.min(100, (until - today) / (until - sent) * 100));
    keep.querySelector('.keep-bar i').style.width = share + '%';
    if (daysLeft < 0) {
        keep.classList.add('late');
        keep.querySelector('.keep-text').textContent = 'Expired ' + niceDate(until);
    } else {
        if (daysLeft < 60) { keep.classList.add('soon'); }
        keep.querySelector('.keep-text').textContent = plural(daysLeft, 'day') + ' left';
        keep.title = 'Kept until ' + niceDate(until);
    }
});


// ---------- 4. Tables: click a heading to sort ----------
document.querySelectorAll('th[data-sort]').forEach(function (heading) {
    heading.tabIndex = 0;

    function sortTable() {
        const column = heading.cellIndex;
        const body = heading.closest('table').tBodies[0];
        const down = heading.getAttribute('aria-sort') === 'ascending';
        const value = function (row) {
            const cell = row.cells[column];
            return cell.dataset.value || cell.textContent.trim();
        };
        const rows = Array.from(body.rows);
        rows.sort(function (a, b) { return value(a).localeCompare(value(b), 'en', { numeric: true }); });
        if (down) { rows.reverse(); }
        rows.forEach(function (row) { body.appendChild(row); });

        heading.parentElement.querySelectorAll('th').forEach(function (th) { th.removeAttribute('aria-sort'); });
        heading.setAttribute('aria-sort', down ? 'descending' : 'ascending');
    }

    heading.addEventListener('click', sortTable);
    heading.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { sortTable(); }
    });
});


// ---------- 5. Filter a list while typing ----------
document.querySelectorAll('[data-live]').forEach(function (box) {
    box.addEventListener('input', function () {
        const words = box.value.trim().toLowerCase();
        let showing = 0;
        document.querySelectorAll(box.dataset.live + ' [data-row]').forEach(function (row) {
            // data-find marks the part to search, so this matches what Search looks at
            const text = (row.querySelector('[data-find]') || row).textContent.toLowerCase();
            row.hidden = !text.includes(words);
            if (!row.hidden) { showing++; }
        });
        const count = document.getElementById('result-count');
        if (count) { count.textContent = showing; }
        const none = document.getElementById('no-rows');
        if (none) { none.hidden = showing > 0; }
    });
});


// ---------- 6. Highlight the search keyword in the results ----------
function highlight(word) {
    document.querySelectorAll('[data-highlight]').forEach(function (cell) {
        const text = cell.textContent;
        const at = word ? text.toLowerCase().indexOf(word.toLowerCase()) : -1;
        cell.textContent = text;            // clears any old highlight
        if (at === -1) { return; }
        const mark = document.createElement('mark');
        mark.textContent = text.slice(at, at + word.length);
        cell.replaceChildren(text.slice(0, at), mark, text.slice(at + word.length));
    });
}
const keyword = document.getElementById('keyword');
if (keyword) { highlight(keyword.value.trim()); }


// ---------- 7. Group chat ----------
const chatArea = document.getElementById('chat-area');
if (chatArea) {
    chatArea.scrollTop = chatArea.scrollHeight;      // start at the newest message

    // Buttons that show one handling label at a time
    const filter = document.getElementById('label-filter');
    filter.addEventListener('click', function (event) {
        const button = event.target.closest('button');
        if (!button) { return; }
        filter.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b === button); });
        chatArea.querySelectorAll('.msg').forEach(function (msg) {
            msg.hidden = button.dataset.show !== 'all' && msg.dataset.msgLabel !== button.dataset.show;
        });
        updateMarking();
    });
}

// Show or hide the edit form under your own message
function toggleEdit(messageid) {
    const form = document.getElementById('edit-' + messageid);
    form.reset();
    form.classList.toggle('d-none');
}

// Composer: the picked label sets the color and says how long the message is kept
const composer = document.getElementById('composer');
if (composer) {
    const body = document.getElementById('messagebody');

    function updateComposer() {
        const label = composer.querySelector('input[name=handlinglabel]:checked');
        composer.dataset.labelEdge = label.value;
        document.getElementById('composer-note').textContent =
            'Kept until ' + niceDate(addYears(today, label.dataset.years));
        document.getElementById('composer-count').textContent = body.value.length + ' / 2000';
    }
    composer.addEventListener('input', updateComposer);
    updateComposer();
}


// ---------- 8. Group settings: who would be locked out? ----------
const lockout = document.querySelector('[data-lockout]');
if (lockout) {
    lockout.addEventListener('change', function () {
        const needed = Number(lockout.value);
        const names = [];
        document.querySelectorAll(lockout.dataset.lockout + ' li').forEach(function (person) {
            const blocked = Number(person.dataset.level) < needed;
            person.classList.toggle('blocked', blocked);
            person.querySelector('.locked-word').hidden = !blocked;
            if (blocked && person.dataset.active === 'Active') { names.push(person.dataset.name); }
        });
        document.getElementById('lockout-note').textContent = names.length
            ? 'At ' + LEVELS[needed] + ', this locks out ' + names.join(', ') + '.'
            : 'Every active member could still open the group.';
    });
}


// ---------- 9. Add / Edit employee: the badge follows the form ----------
const badge = document.querySelector('[data-badge-for]');
if (badge) {
    const form = document.getElementById(badge.dataset.badgeFor);
    const part = function (name) { return badge.querySelector('[data-id=' + name + ']'); };
    const picked = function (field, empty) {
        return field.value ? field.options[field.selectedIndex].text : empty;
    };

    function updateBadge() {
        const first = form.firstname.value.trim();
        const last = form.lastname.value.trim();
        const level = Number(form.clearancelevel.value || 0);
        part('name').textContent = (first + ' ' + last).trim() || 'New employee';
        part('initials').textContent = (first.slice(0, 1) + last.slice(0, 1)).toUpperCase() || '?';
        part('title').textContent = form.jobtitle.value.trim() || 'Job title';
        part('dept').textContent = picked(form.departmentid, 'Not set');
        part('role').textContent = picked(form.approle, 'Not set');
        part('stripe').textContent = level ? LEVELS[level] : 'No clearance';
        badge.dataset.level = level;

        // On the Edit page, warn when the clearance goes down
        const warning = document.getElementById('lower-warning');
        if (warning) {
            warning.hidden = !(form.clearancelevel.value !== '' && level < Number(form.dataset.oldLevel));
            document.getElementById('lower-level').textContent = level ? LEVELS[level] : 'no clearance';
        }
    }
    form.addEventListener('input', updateBadge);
    updateBadge();
}


// ---------- 10. Workforce dashboard: clearance check slider ----------
const check = document.getElementById('clearance-check');
if (check) {
    const slider = document.getElementById('check-level');
    const people = check.querySelectorAll('.check-person');

    function updateCheck() {
        const needed = Number(slider.value);
        let allowed = 0;
        people.forEach(function (person) {
            const ok = Number(person.dataset.level) >= needed;
            person.classList.toggle('shut', !ok);
            if (ok) { allowed++; }
        });
        slider.dataset.level = needed;
        slider.setAttribute('aria-valuetext', LEVELS[needed]);
        document.getElementById('check-result').textContent =
            allowed + ' of ' + people.length + ' active employees could join ' +
            (needed ? 'a ' + LEVELS[needed] + ' group.' : 'a group with no minimum.');
    }
    slider.addEventListener('input', updateCheck);
    updateCheck();
}


// ---------- 11. Retention review ----------
const labelForm = document.getElementById('label-form');
if (labelForm) {
    const sent = new Date(labelForm.dataset.sent.slice(0, 10) + 'T00:00:00');

    function updateLabelNote() {
        const label = labelForm.querySelector('input[name=handlinglabel]:checked');
        const note = document.getElementById('label-note');
        note.className = '';
        if (!label.dataset.years) {
            note.textContent = 'It will be kept until someone lifts the hold.';
            return;
        }
        const until = addYears(sent, label.dataset.years);
        const late = until < today;
        note.textContent = 'It will be kept until ' + niceDate(until) + (late ? '. That date has already passed, so it can be deleted right away.' : '.');
        if (late) { note.className = 'warn'; }
    }
    labelForm.addEventListener('input', updateLabelNote);
    updateLabelNote();
}

const expiredForm = document.getElementById('expired-form');
if (expiredForm) {
    const boxes = expiredForm.querySelectorAll('input[name=messageids]');
    const all = document.getElementById('pick-all');
    const button = document.getElementById('delete-expired');
    expiredForm.addEventListener('change', function (event) {
        if (event.target === all) { boxes.forEach(function (box) { box.checked = all.checked; }); }
        const count = expiredForm.querySelectorAll('input[name=messageids]:checked').length;
        all.checked = count === boxes.length;
        button.disabled = count === 0;
        button.textContent = count ? 'Delete ' + count + ' selected' : 'Delete selected';
    });
}


// ---------- 12. Quick jump (Ctrl+K) ----------
const jump = document.getElementById('jump-box');
if (jump) {
    const input = document.getElementById('jump-input');
    const list = document.getElementById('jump-list');

    // Only lists what is already in your sidebar, so it can't show a page you can't open
    document.querySelectorAll('.ri-sidebar .nav-link').forEach(function (link) {
        const copy = document.createElement('a');
        copy.href = link.href;
        copy.innerHTML = link.innerHTML;
        list.appendChild(copy);
    });
    const links = Array.from(list.children);

    function choose(link) {
        links.forEach(function (l) { l.classList.toggle('on', l === link); });
        if (link) { link.scrollIntoView({ block: 'nearest' }); }
    }
    function showing() { return links.filter(function (l) { return !l.hidden; }); }
    function openJump() {
        input.value = '';
        links.forEach(function (l) { l.hidden = false; });
        choose(links[0]);
        jump.showModal();
    }

    document.getElementById('jump-open').addEventListener('click', openJump);
    document.addEventListener('keydown', function (event) {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
            event.preventDefault();
            if (!jump.open) { openJump(); }
        }
    });
    input.addEventListener('input', function () {
        links.forEach(function (l) { l.hidden = !l.textContent.toLowerCase().includes(input.value.trim().toLowerCase()); });
        choose(showing()[0]);
    });
    input.addEventListener('keydown', function (event) {
        const now = showing();
        const at = now.findIndex(function (l) { return l.classList.contains('on'); });
        if (event.key === 'ArrowDown' && now.length) { event.preventDefault(); choose(now[(at + 1) % now.length]); }
        if (event.key === 'ArrowUp' && now.length) { event.preventDefault(); choose(now[(at - 1 + now.length) % now.length]); }
        if (event.key === 'Enter' && now[at]) { event.preventDefault(); now[at].click(); }
    });
    // Clicking outside the box closes it
    jump.addEventListener('click', function (event) { if (event.target === jump) { jump.close(); } });
}
