// Demo version: there's no database behind these pages, so forms don't save.
document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("form").forEach(function (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            var note = form.querySelector(".demo-note");
            if (!note) {
                note = document.createElement("p");
                note.className = "demo-note";
                note.textContent = "This is a read-only demo, so changes aren't saved. Download the code from Ben's portfolio to run the full app.";
                form.appendChild(note);
            }
            note.style.display = "block";
        });
    });
});
