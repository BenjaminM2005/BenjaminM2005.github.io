// Interactive parts of the portfolio, in plain JavaScript.

document.addEventListener("DOMContentLoaded", function () {

    // ---------- 1. Light / dark mode ----------
    var themeBtn = document.getElementById("theme-toggle");
    themeBtn.addEventListener("click", function () {
        var dark = document.documentElement.getAttribute("data-theme") === "dark";
        var next = dark ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try { localStorage.setItem("theme", next); } catch (e) {}
    });

    // ---------- 2. Phone menu ----------
    var menuBtn = document.getElementById("menu-btn");
    var navLinks = document.getElementById("nav-links");
    menuBtn.addEventListener("click", function () { navLinks.classList.toggle("open"); });
    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () { navLinks.classList.remove("open"); });
    });

    // ---------- 3. Things that change as you scroll ----------
    var nav = document.getElementById("nav");
    var progress = document.getElementById("progress");
    var toTop = document.getElementById("to-top");
    var sections = document.querySelectorAll("section[id]");

    function onScroll() {
        var y = window.scrollY;
        var max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
        nav.classList.toggle("scrolled", y > 40);
        toTop.classList.toggle("show", y > 700);

        // highlight the menu link for the section on screen
        var current = "";
        sections.forEach(function (section) {
            if (section.offsetTop - 140 <= y) { current = section.id; }
        });
        navLinks.querySelectorAll("a").forEach(function (link) {
            link.classList.toggle("active", link.getAttribute("href") === "#" + current);
        });
    }
    window.addEventListener("scroll", onScroll);
    onScroll();

    toTop.addEventListener("click", function () { window.scrollTo({ top: 0 }); });

    // ---------- 4. Fade sections in as they scroll into view ----------
    var revealer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { revealer.observe(el); });

    // ---------- 5. Count the numbers up ----------
    var counter = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) { return; }
            var el = entry.target;
            var end = Number(el.getAttribute("data-count"));
            var start = end > 1000 ? end - 30 : 0;   // years count up from just below
            var steps = 40;
            var i = 0;
            var timer = setInterval(function () {
                i++;
                el.textContent = Math.round(start + (end - start) * (i / steps));
                if (i >= steps) { clearInterval(timer); }
            }, 30);
            counter.unobserve(el);
        });
    }, { threshold: 0.4 });
    document.querySelectorAll("[data-count]").forEach(function (el) {
        el.textContent = "0";          // the real number is in the HTML, in case JavaScript is off
        counter.observe(el);
    });

    // ---------- 6. Typing effect in the intro ----------
    var phrases = ["build web apps", "design databases", "turn data into answers", "automate busywork", "work where business meets tech"];
    var typed = document.getElementById("typed");
    var p = 0, letters = phrases[0].length, deleting = true;
    function type() {
        var word = phrases[p];
        letters += deleting ? -1 : 1;
        typed.textContent = word.slice(0, letters);
        var wait = deleting ? 40 : 75;
        if (!deleting && letters === word.length) { deleting = true; wait = 1800; }
        else if (deleting && letters === 0) { deleting = false; p = (p + 1) % phrases.length; wait = 300; }
        setTimeout(type, wait);
    }
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setTimeout(type, 2200); }

    // ---------- 7. Project filters ----------
    var cards = document.querySelectorAll("#project-grid .card");
    var filterButtons = document.querySelectorAll(".filter");
    var skillNote = document.getElementById("skill-note");

    function showCards(test) {
        cards.forEach(function (card) {
            var show = test(card);
            card.classList.toggle("hide", !show);
            if (show) {
                card.classList.add("visible");
                card.classList.remove("flash");
                void card.offsetWidth;            // restart the little pop-in animation
                card.classList.add("flash");
            }
        });
    }

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            filterButtons.forEach(function (b) { b.classList.remove("active"); });
            button.classList.add("active");
            skillNote.hidden = true;
            var type = button.getAttribute("data-filter");
            showCards(function (card) {
                return type === "all" || card.getAttribute("data-cat").split(" ").indexOf(type) !== -1;
            });
        });
    });

    // ---------- 8. Click a skill to see projects that use it ----------
    function usesSkill(card, skill) {
        return card.getAttribute("data-skills").split(",").indexOf(skill) !== -1;
    }

    document.querySelectorAll(".skill-chips button").forEach(function (chip) {
        var skill = chip.textContent.trim();
        var count = 0;
        cards.forEach(function (card) { if (usesSkill(card, skill)) { count++; } });

        if (count === 0) {
            chip.classList.add("no-project");
            chip.title = "On my resume, not in a project card yet";
            return;
        }
        chip.title = "See the " + count + " project" + (count > 1 ? "s" : "") + " that use " + skill;
        chip.insertAdjacentHTML("beforeend", "<sup>" + count + "</sup>");

        chip.addEventListener("click", function () {
            filterButtons.forEach(function (b) { b.classList.remove("active"); });
            document.getElementById("skill-name").textContent = skill;
            skillNote.hidden = false;
            showCards(function (card) { return usesSkill(card, skill); });
            document.getElementById("projects").scrollIntoView();
        });
    });

    document.getElementById("clear-skill").addEventListener("click", function () {
        filterButtons[0].click();
    });

    // ---------- 9. Copy email button ----------
    var copyBtn = document.getElementById("copy-email");
    copyBtn.addEventListener("click", function () {
        var email = document.getElementById("email-text").textContent;
        function done() {
            copyBtn.textContent = "Copied!";
            copyBtn.classList.add("done");
            setTimeout(function () { copyBtn.textContent = "Copy email"; copyBtn.classList.remove("done"); }, 2000);
        }
        if (navigator.clipboard) {
            navigator.clipboard.writeText(email).then(done, function () { window.location.href = "mailto:" + email; });
        } else {
            window.location.href = "mailto:" + email;
        }
    });
});
