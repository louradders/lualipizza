// Hides the sticky "Check your date" bar on phones while the enquiry form
// or the page's own call-to-action section is on screen.
(function () {
    var bar = document.querySelector('.mobile-cta');
    if (!bar || !('IntersectionObserver' in window)) return;
    var targets = document.querySelectorAll('#enquire, .cta-band, .site-footer');
    var visible = new Set();
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target);
        });
        bar.classList.toggle('is-hidden', visible.size > 0);
    }, { threshold: 0.05 });
    targets.forEach(function (t) { io.observe(t); });
})();
