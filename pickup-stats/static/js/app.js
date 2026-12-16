// Small, plain JavaScript helpers for Pickup Stats.

document.addEventListener("DOMContentLoaded", function () {

    // 1. Mobile menu: the hamburger button shows and hides the nav links.
    var toggle = document.querySelector("[data-menu-toggle]");
    var menu = document.querySelector("[data-menu]");
    if (toggle && menu) {
        toggle.addEventListener("click", function () {
            menu.classList.toggle("open");
        });
    }

    // 2. Search boxes: hide items that don't match what the user types.
    //    <input data-filter="#list-id"> filters the [data-item] elements inside #list-id.
    document.querySelectorAll("[data-filter]").forEach(function (input) {
        var list = document.querySelector(input.getAttribute("data-filter"));
        var empty = document.querySelector(input.getAttribute("data-empty"));
        input.addEventListener("input", function () {
            var text = input.value.toLowerCase();
            var shown = 0;
            list.querySelectorAll("[data-item]").forEach(function (item) {
                var match = item.textContent.toLowerCase().indexOf(text) !== -1;
                item.style.display = match ? "" : "none";
                if (match) { shown++; }
            });
            if (empty) { empty.style.display = shown === 0 ? "block" : "none"; }
        });
    });

    // 3. Sortable tables: click a column header with data-sort to sort by it.
    document.querySelectorAll("th[data-sort]").forEach(function (header) {
        header.addEventListener("click", function () {
            var table = header.closest("table");
            var body = table.querySelector("tbody");
            var column = Array.prototype.indexOf.call(header.parentNode.children, header);
            var ascending = !header.classList.contains("asc");

            table.querySelectorAll("th[data-sort]").forEach(function (th) {
                th.classList.remove("asc", "desc");
            });
            header.classList.add(ascending ? "asc" : "desc");

            var rows = Array.prototype.slice.call(body.querySelectorAll("tr"));
            rows.sort(function (a, b) {
                var x = a.children[column].textContent.trim();
                var y = b.children[column].textContent.trim();
                var result = header.getAttribute("data-sort") === "number"
                    ? Number(x) - Number(y)
                    : x.localeCompare(y);
                return ascending ? result : -result;
            });
            rows.forEach(function (row) { body.appendChild(row); });
        });
    });

    // 4. Log a Game form: show 4 player slots at first, then add more with a button.
    var slots = document.querySelectorAll("fieldset.player-slot");
    var addButton = document.querySelector("[data-add-slot]");
    if (slots.length && addButton) {
        slots.forEach(function (slot, index) {
            var hasValue = Array.prototype.some.call(
                slot.querySelectorAll("input, select"),
                function (field) { return field.value !== ""; }
            );
            var hasError = slot.querySelector(".text-danger") !== null;
            if (index >= 4 && !hasValue && !hasError) { slot.hidden = true; }
        });
        addButton.addEventListener("click", function () {
            var next = document.querySelector("fieldset.player-slot[hidden]");
            if (next) {
                next.hidden = false;
                next.querySelector("select").focus();
            }
            if (!document.querySelector("fieldset.player-slot[hidden]")) {
                addButton.style.display = "none";
            }
        });
        if (!document.querySelector("fieldset.player-slot[hidden]")) {
            addButton.style.display = "none";
        }
    }
});
