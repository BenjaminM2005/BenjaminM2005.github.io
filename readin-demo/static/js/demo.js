// Demo version of ReadIn: there's no server, so forms work like this instead.
document.addEventListener("DOMContentLoaded", function () {

    function showNote(form, text) {
        var note = form.querySelector(".demo-note");
        if (!note) {
            note = document.createElement("div");
            note.className = "demo-note alert alert-warning mt-3 mb-0";
            form.appendChild(note);
        }
        note.textContent = text;
    }

    document.querySelectorAll("form").forEach(function (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            // Login page: go straight into the demo as the Security Admin
            if (form.querySelector("input[name=password]")) {
                window.location.href = "/readin-demo/";
                return;
            }

            // Search forms on the directory pages: filter the table in the browser
            var table = document.querySelector("table tbody");
            var isSearch = (form.getAttribute("method") || "").toLowerCase() === "get" && table;
            if (isSearch && !form.querySelector("[name=q]")) {
                var texts = [];
                var picks = [];
                form.querySelectorAll("input[type=text], input[type=search]").forEach(function (input) {
                    if (input.value.trim()) { texts.push(input.value.trim().toLowerCase()); }
                });
                form.querySelectorAll("select").forEach(function (select) {
                    if (select.value) { picks.push(select.options[select.selectedIndex].text.trim()); }
                });
                var shown = 0;
                table.querySelectorAll("tr").forEach(function (row) {
                    var cells = Array.prototype.map.call(row.children, function (td) { return td.textContent.trim(); });
                    var rowText = row.textContent.toLowerCase();
                    var ok = texts.every(function (t) { return rowText.indexOf(t) !== -1; }) &&
                             picks.every(function (p) { return cells.indexOf(p) !== -1; });
                    row.style.display = ok ? "" : "none";
                    if (ok) { shown++; }
                });
                showNote(form, "Demo search: showing " + shown + " matching row(s). Click Clear to see everyone again.");
                return;
            }

            showNote(form, "This is a read-only demo, so changes aren't saved. Download the code from Ben's portfolio to run the full app.");
        });
    });
});
