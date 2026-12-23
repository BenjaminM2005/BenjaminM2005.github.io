// Portfolio demo of ReadIn. There is no server here, so this file stands in for it:
// changes show up on your screen, and a refresh puts everything back.
(function () {
    const toast = document.createElement('div');
    toast.className = 'demo-toast';
    toast.setAttribute('role', 'status');
    document.body.appendChild(toast);
    let timer;
    function say(text) {
        toast.textContent = text;
        toast.classList.add('show');
        clearTimeout(timer);
        timer = setTimeout(function () { toast.classList.remove('show'); }, 4500);
    }

    const clean = function (text) { return text.replace(/\s+/g, ' ').trim(); };

    // ---------- Search forms: work from the web address, like the real app ----------
    const searchForm = document.querySelector('form.filters');
    function runSearch() {
        const asked = new URLSearchParams(location.search);
        if (!searchForm || !Array.from(asked.keys()).length) { return; }
        asked.forEach(function (value, name) {
            if (searchForm.elements[name]) { searchForm.elements[name].value = value; }
        });
        const picks = [];
        searchForm.querySelectorAll('select').forEach(function (select) {
            if (select.value) { picks.push(clean(select.options[select.selectedIndex].text)); }
        });
        const word = clean((asked.get('keyword') || asked.get('groupname') || '')).toLowerCase();
        const from = asked.get('startdate'), to = asked.get('enddate');
        let showing = 0;
        document.querySelectorAll('[data-row]').forEach(function (row) {
            const part = row.querySelector('[data-find], [data-highlight]') || row;
            const parts = Array.from(row.querySelectorAll('*')).map(function (el) { return clean(el.textContent); });
            const time = row.querySelector('time');
            const day = time ? time.getAttribute('datetime').slice(0, 10) : '';
            const ok = part.textContent.toLowerCase().includes(word) &&
                picks.every(function (pick) { return parts.includes(pick); }) &&
                (!from || day >= from) && (!to || day <= to);
            row.hidden = !ok;
            if (ok) { showing++; }
        });
        const count = document.getElementById('result-count');
        if (count) { count.textContent = showing; }
        const none = document.getElementById('no-rows');
        if (none) { none.hidden = showing > 0; }
        if (asked.get('keyword')) { highlight(asked.get('keyword')); }
        updateMarking();
    }
    runSearch();

    // ---------- Forms ----------
    document.addEventListener('submit', function (event) {
        const form = event.target;
        if (event.defaultPrevented) { return; }      // the person pressed Cancel
        event.preventDefault();

        // Search: put the filters in the address and reload the full list
        if (form.matches('form.filters')) {
            const query = new URLSearchParams();
            new FormData(form).forEach(function (value, name) { if (value) { query.set(name, value); } });
            location.href = form.getAttribute('action') + (query.toString() ? '?' + query : '');
            return;
        }
        // Messaging dashboard: each group has its own page
        if (form.id === 'group-pick') {
            const group = form.elements.groupid.value;
            location.href = form.getAttribute('action') + (group ? 'group-' + group + '/' : '');
            return;
        }
        if (form.id === 'composer') { sendMessage(form); return; }

        const action = form.elements.action ? form.elements.action.value : '';
        if (action === 'edit') {
            const box = form.closest('.msg-box');
            const text = form.elements.messagebody.value;
            box.querySelector('p.message-text').textContent = text;
            form.elements.messagebody.defaultValue = text;
            const when = box.querySelector('footer span');
            if (!when.textContent.includes('(edited)')) { when.append(' (edited)'); }
            form.classList.add('d-none');
            say('Edited on your screen. A refresh puts it back.');
        } else if (action === 'delete') {
            const picked = form.querySelectorAll('input[name=messageids]:checked');
            picked.forEach(function (box) { box.closest('tr').remove(); });
            form.dispatchEvent(new Event('change'));
            document.getElementById('delete-expired').disabled = true;
            updateMarking();
            say('Deleted on your screen. A refresh brings them back.');
        } else if (action === 'remove_member') {
            const id = form.elements.groupmemberid.value;
            const button = document.querySelector('[data-memberid="' + id + '"]');
            if (button) { button.closest('li').remove(); }
            bootstrap.Modal.getInstance(document.getElementById('modal-1')).hide();
            say('Removed on your screen. A refresh brings them back.');
        } else {
            say("The demo can't save this. In the real app it goes to the database.");
        }
    });

    // ---------- Sending a message: add it to the chat on this screen ----------
    function sendMessage(form) {
        const label = form.querySelector('input[name=handlinglabel]:checked');
        const chat = document.getElementById('chat-area');
        document.querySelector('#label-filter [data-show=all]').click();

        const make = function (tag, className, text) {
            const el = document.createElement(tag);
            el.className = className || '';
            if (text) { el.textContent = text; }
            return el;
        };
        const msg = make('article', 'msg mine new');
        msg.dataset.msgLabel = label.value;
        const box = make('div', 'msg-box');
        box.dataset.labelEdge = label.value;
        const head = make('header');
        const chip = make('span', 'lbl', label.value);
        chip.dataset.label = label.value;
        head.append(make('strong', '', 'You'), chip);
        const foot = make('footer');
        foot.append(make('span', '', 'Just now'), make('span', '', document.getElementById('composer-note').textContent));
        box.append(head, make('p', 'message-text', form.elements.messagebody.value.trim()), foot);
        const old = chat.querySelector('.msg.mine .ri-avatar');
        const face = make('span', old ? old.className : 'ri-avatar', document.querySelector('.demo-bar').dataset.initials);
        msg.append(face, box);
        chat.querySelectorAll('.empty').forEach(function (el) { el.remove(); });
        chat.append(msg);
        chat.scrollTop = chat.scrollHeight;
        form.elements.messagebody.value = '';
        form.dispatchEvent(new Event('input'));
        updateMarking();
        say('Sent on your screen only. A refresh clears it.');
    }
})();
