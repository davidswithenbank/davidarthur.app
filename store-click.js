// Store click counter (20 Oct 2026). When a visitor clicks a Microsoft Store link, tell api.duovox.net so the
// DuoVox admin can show how many visitors go on to open the Store listing. Sends only the site, the product id
// and the page path - nothing about the visitor (no cookie, no id). Never delays or blocks the click.
(function () {
	var URL_ = 'https://api.duovox.net/web/store-click';
	document.addEventListener('click', function (e) {
		var site = location.hostname.replace(/^www\./, ''), body = null;
		var a = e.target && e.target.closest ? e.target.closest('a[href*="apps.microsoft.com/detail/"]') : null;
		if (a) {
			var m = a.href.match(/detail\/([0-9A-Za-z]{12})/);
			if (m) body = JSON.stringify({ site: site, product: m[1], page: location.pathname });
		} else {
			// Video download counter (9 Dec 2026): a click on a link to one of our .mp4 files sends only the
			// file name (without .mp4), the site and the page path - counted per day by the admin.
			var v = e.target && e.target.closest ? e.target.closest('a[href*=".mp4"]') : null;
			var n = v && v.pathname ? v.pathname.split('/').pop().replace(/\.mp4$/i, '').toLowerCase() : '';
			if (n && /^[a-z0-9-]{1,40}$/.test(n)) body = JSON.stringify({ site: site, video: n, page: location.pathname });
		}
		if (!body) return;
		try {
			if (navigator.sendBeacon) navigator.sendBeacon(URL_, new Blob([body], { type: 'text/plain' }));
			else fetch(URL_, { method: 'POST', body: body, keepalive: true, mode: 'no-cors' });
		} catch (err) { /* counting must never break the link */ }
	}, true);
})();

// Microsoft Ads (21 Dec 2026): a visitor whose address has msclkid (Microsoft adds it to every ad click) gets cid=msads
// in DuoVox Store links (9MSN7866TJQH) only, so Partner Center can count Store installs from the ads. The msclkid value
// is never read, sent or kept; nothing is stored. Changed when the link is pressed (click, middle click, menu, keyboard).
(function () {
	try { if (!new URLSearchParams(location.search).has('msclkid')) return; } catch (err) { return; }
	function carry(e) {
		try {
			var a = e.target && e.target.closest ? e.target.closest('a[href*="apps.microsoft.com/detail/9MSN7866TJQH"]') : null;
			if (!a) return;
			if (/[?&]cid=/.test(a.href)) a.href = a.href.replace(/([?&]cid=)[^&#]*/, '$1msads');
			else a.href = a.href.replace(/(#|$)/, (a.href.indexOf('?') < 0 ? '?' : '&') + 'cid=msads$1');
		} catch (err) { /* must never break the link */ }
	}
	['pointerdown', 'focusin', 'click'].forEach(function (t) { document.addEventListener(t, carry, true); });
})();
