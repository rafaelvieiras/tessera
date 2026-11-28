/* Status refresh and edit trigger.
 *
 * This is the only script that runs on every page load, so it stays small and is
 * inlined in the document: no request, no framework, no hydration. It paints the
 * reachability dot, and when the preferred endpoint of a tile is down it points
 * the tile at the endpoint that answered instead — the whole reason every
 * service carries two addresses. It also loads the editor module on demand: a
 * visitor who only reads never downloads it.
 *
 * The server pre-renders the HTML with the preferred endpoint already in the
 * href, so the page is fully usable with JavaScript disabled; this only refines
 * it with information that did not exist at render time.
 */
(function () {
	var host = document.getElementById('tessera-data');
	if (!host) return;
	var every = parseInt(host.getAttribute('data-refresh') || '0', 10);

	var pill = document.getElementById('tessera-status');
	var pillDot = document.getElementById('tessera-status-dot');
	var pillText = document.getElementById('tessera-status-text');
	var updated = document.getElementById('tessera-updated');
	var cards = Array.prototype.slice.call(document.querySelectorAll('.card'));

	// Each card carries its own endpoint order (preferred kind first), because
	// the preference is per service, not per visitor.
	function rank(card, kind) {
		var order = (card.getAttribute('data-order') || 'public,lan,mesh').split(',');
		var i = order.indexOf(kind);
		return i < 0 ? order.length : i;
	}

	function kicker(res) {
		if (!res) return '';
		if (!res.ok) return 'down';
		return res.latency_ms > 800 ? 'slow' : 'up';
	}

	function paint(state) {
		var up = 0;
		var total = 0;
		cards.forEach(function (card) {
			var svc = (state.services || {})[card.getAttribute('data-svc')];
			var alive = [];
			var measured = 0;
			Array.prototype.forEach.call(card.querySelectorAll('.ep'), function (a) {
				var kind = a.getAttribute('data-kind');
				var res = svc && svc[kind];
				var st = kicker(res);
				if (res) {
					measured++;
					if (res.ok) alive.push(a);
				}
				a.setAttribute('data-state', st);
				var dot = a.querySelector('.ep__dot');
				if (dot) dot.setAttribute('data-state', st);
			});
			total += measured;
			up += alive.length;
			card.setAttribute('data-down', measured > 0 && alive.length === 0 ? '1' : '0');

			// Preferred endpoint down (or unknown): borrow the href of one that answered.
			var main = card.querySelector('[data-main]');
			if (!main || !alive.length) return;
			var preferred = card.getAttribute('data-primary');
			var chosen = alive[0];
			for (var i = 0; i < alive.length; i++) {
				if (alive[i].getAttribute('data-kind') === preferred) { chosen = alive[i]; break; }
			}
			if (rank(card, chosen.getAttribute('data-kind')) > rank(card, preferred)) {
				chosen = alive.slice().sort(function (x, y) {
					return rank(card, x.getAttribute('data-kind')) - rank(card, y.getAttribute('data-kind'));
				})[0];
			}
			var href = chosen.getAttribute('data-url');
			if (href && href !== main.getAttribute('href')) main.setAttribute('href', href);
		});

		if (pill) {
			pill.hidden = false;
			var all = total > 0 && up === total;
			pillDot.setAttribute('data-state', total > 0 && up === 0 ? 'down' : (all ? 'up' : 'slow'));
			pillText.textContent = up + '/' + total + ' up';
		}
		if (updated && state.checked_at) {
			updated.textContent = 'checked ' + new Date(state.checked_at).toLocaleTimeString();
		}
	}

	function tick() {
		fetch('/api/status', { headers: { Accept: 'application/json' }, cache: 'no-store' })
			.then(function (r) { return r.ok ? r.json() : null; })
			.then(function (j) { if (j) paint(j); })
			.catch(function () {
				if (!pill) return;
				pill.hidden = false;
				pillDot.setAttribute('data-state', 'down');
				pillText.textContent = 'server unreachable';
			});
	}

	tick();
	if (every > 0) setInterval(tick, every * 1000);

	// Tag filter. The chips are links to #tag=<name>, so the choice survives a
	// reload and works with the back button; this only does the hiding.
	var chips = Array.prototype.slice.call(document.querySelectorAll('#tessera-tags [data-tag]'));
	var groups = Array.prototype.slice.call(document.querySelectorAll('.group'));
	var empty = document.getElementById('tessera-empty');

	function applyTag() {
		var match = /(?:^#|&)tag=([^&]*)/.exec(window.location.hash);
		var tag = match ? decodeURIComponent(match[1]) : '';
		var shown = 0;

		cards.forEach(function (card) {
			var tags = (card.getAttribute('data-tags') || '').split(' ');
			var ok = !tag || tags.indexOf(tag) >= 0;
			card.hidden = !ok;
			if (ok) shown++;
		});
		groups.forEach(function (group) {
			var any = group.querySelector('.card:not([hidden])');
			group.hidden = !any;
		});
		chips.forEach(function (chip) {
			var on = (chip.getAttribute('data-tag') || '') === tag;
			chip.classList.toggle('chip--on', on);
			chip.setAttribute('aria-current', on ? 'true' : 'false');
		});
		if (empty) empty.hidden = shown > 0;
		if (pillText && !tag) { /* the pill already counts every measured endpoint */ }
		document.documentElement.setAttribute('data-filter', tag);
	}

	if (chips.length) {
		applyTag();
		window.addEventListener('hashchange', applyTag);
	}

	// The editor is a separate module, fetched only when someone asks to edit.
	var edit = document.getElementById('tessera-edit');
	var url = host.getAttribute('data-editor');
	if (!edit || !url) return;
	edit.addEventListener('click', function () {
		import(url)
			.then(function (m) { m.openEditor(); })
			.catch(function () {
				edit.textContent = 'Editor unavailable';
				edit.disabled = true;
			});
	});
	window.addEventListener('keydown', function (event) {
		if ((event.key === 'e' || event.key === 'E') && (event.altKey || event.metaKey)) {
			event.preventDefault();
			edit.click();
		}
	});
})();
