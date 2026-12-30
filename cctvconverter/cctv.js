/* CCTV Converter pages: YouTube videos load only when Play is pressed; the menu shows the current page on a phone. */
(function () {
    document.querySelectorAll('.yt-frame').forEach(function (f) {
        var b = f.querySelector('.yt-play'), v = f.querySelector('video');
        if (v) {   /* our own copy: a play button on the cover picture; the player's bar comes when it plays, so it never covers the words */
            b = document.createElement('button'); b.type = 'button'; b.className = 'yt-play'; b.setAttribute('aria-label', 'Play: ' + v.getAttribute('aria-label')); b.appendChild(document.createElement('i'));
            v.controls = false; f.appendChild(b);
            b.addEventListener('click', function () { v.controls = true; b.remove(); v.focus(); v.play(); });
            return;
        }
        if (!b) return;
        b.addEventListener('click', function () {
            var p = document.createElement('iframe');
            p.src = 'https://www.youtube-nocookie.com/embed/' + f.getAttribute('data-video') + '?autoplay=1&rel=0&enablejsapi=1&origin=' + encodeURIComponent(location.origin);
            p.title = 'CCTV Converter video'; p.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; p.allowFullscreen = true;
            while (f.firstChild) f.removeChild(f.firstChild);
            f.appendChild(p);
        });
    });
    var n = document.querySelector('.c-sub nav'), c = n && n.querySelector('[aria-current]');
    function show() { if (c) { var a = c.getBoundingClientRect(), z = n.getBoundingClientRect(); if (a.left < z.left || a.right > z.right) n.scrollLeft += a.left - z.left - 16; } }
    show(); document.addEventListener('i18n-applied', show);
    /* a link to #prices lands there even with smooth scrolling or after the language changes the page height */
    var moved = false; ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (e) { addEventListener(e, function () { moved = true; }, { passive: true, once: true }); });
    function jump() { var t = !moved && location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView({ behavior: 'instant' }); }
    addEventListener('load', jump); document.addEventListener('i18n-applied', jump);
})();
