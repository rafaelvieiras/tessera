<script>
	import { onMount } from 'svelte';
	import General from './General.svelte';
	import Groups from './Groups.svelte';
	import Services from './Services.svelte';

	let { onclose } = $props();

	let cfg = $state(null);
	let meta = $state(null);
	let loadError = $state('');
	let saveError = $state('');
	let saving = $state(false);

	onMount(load);

	async function load() {
		try {
			const [config, info] = await Promise.all([
				fetch('/api/config', { cache: 'no-store' }).then((r) => {
					if (!r.ok) throw new Error(`config: HTTP ${r.status}`);
					return r.json();
				}),
				fetch('/api/meta', { cache: 'no-store' }).then((r) => r.json())
			]);
			cfg = normalize(config);
			meta = info;
		} catch (err) {
			loadError = err.message;
		}
	}

	// normalize makes every editable field addressable: a bind target must
	// exist, and the Go side omits empty optional objects.
	function normalize(doc) {
		for (const svc of doc.services ?? []) {
			svc.tags ??= [];
			svc.endpoints ??= [];
			svc.health ??= { enabled: true, method: '', timeout_ms: 0, expect_status: [] };
			svc.endpoint_kind ??= '';
			for (const ep of svc.endpoints) ep.probe ??= '';
		}
		doc.groups ??= [];
		doc.defaults ??= {};
		doc.defaults.endpoint_kind ??= 'public';
		return doc;
	}

	// clean drops what the operator did not fill in, so the saved file stays
	// readable instead of carrying empty strings and zeroes everywhere.
	function clean(doc) {
		// JSON round-trip, not structuredClone: `cfg` is a Svelte state proxy and
		// the structured clone algorithm refuses proxies.
		const out = JSON.parse(JSON.stringify(doc));
		for (const svc of out.services) {
			if (
				!svc.health ||
				(svc.health.enabled !== false &&
					!svc.health.method &&
					!svc.health.timeout_ms &&
					!svc.health.expect_status?.length)
			) {
				delete svc.health;
			}
			for (const ep of svc.endpoints) {
				if (!ep.probe) delete ep.probe;
				if (!ep.label) delete ep.label;
			}
			if (!svc.group) delete svc.group;
			if (!svc.endpoint_kind) delete svc.endpoint_kind;
			if (!svc.description) delete svc.description;
			if (!svc.tags?.length) delete svc.tags;
		}
		for (const group of out.groups) if (!group.description) delete group.description;
		if (!out.defaults?.endpoint_kind) delete out.defaults;
		if (!out.tagline) delete out.tagline;
		if (!out.theme.accent) delete out.theme.accent;
		return out;
	}

	async function save() {
		saving = true;
		saveError = '';
		try {
			const res = await fetch('/api/config', {
				method: 'PUT',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(clean(cfg))
			});
			if (!res.ok) {
				saveError = await describe(res);
				return;
			}
			// The page is server-rendered from the saved document, so a reload
			// is both the cheapest and the most honest way to show the result.
			location.reload();
		} catch (err) {
			saveError = err.message;
		} finally {
			saving = false;
		}
	}

	async function describe(res) {
		const text = await res.text();
		try {
			const body = JSON.parse(text);
			return body.error || `HTTP ${res.status}`;
		} catch {
			return text || `HTTP ${res.status}`;
		}
	}

	async function onImport(event) {
		const file = event.currentTarget.files?.[0];
		event.currentTarget.value = '';
		if (!file) return;
		saveError = '';
		try {
			const text = await file.text();
			const check = await fetch('/api/config/validate', { method: 'POST', body: text });
			const verdict = await check.json();
			if (!verdict.ok) {
				saveError = verdict.error || 'invalid config';
				return;
			}
			cfg = normalize(JSON.parse(text));
		} catch (err) {
			saveError = err.message;
		}
	}

	function addService() {
		const n = cfg.services.length + 1;
		cfg.services.push({
			id: '',
			name: `Service ${n}`,
			group: cfg.groups[0]?.id ?? '',
			description: '',
			icon: 'server',
			tags: [],
			endpoints: [
				{ kind: 'lan', label: 'LAN', url: '' },
				{ kind: 'public', label: 'Public', url: '' }
			]
		});
	}
</script>

<div class="te-backdrop" role="presentation" onclick={onclose}></div>

<div class="te-panel" role="dialog" aria-modal="true" aria-label="Edit dashboard">
	<header class="te-head">
		<div>
			<h2>Edit dashboard</h2>
			<p class="te-sub">
				Saved to the server as JSON. The file can also be edited outside the browser and is picked
				up on the next save.
			</p>
		</div>
		<button class="btn btn--ghost" type="button" onclick={onclose} aria-label="Close">Close</button>
	</header>

	{#if loadError}
		<p class="te-error">Could not load the config: {loadError}</p>
	{:else if !cfg}
		<p class="te-sub">Loading…</p>
	{:else}
		<div class="te-body">
			<General {cfg} {meta} />
			<Groups {cfg} />
			<Services {cfg} {meta} onadd={addService} />
		</div>

		{#if saveError}
			<p class="te-error" role="alert">{saveError}</p>
		{/if}

		<footer class="te-foot">
			<label class="btn btn--ghost te-file">
				Import JSON
				<input type="file" accept="application/json,.json" onchange={onImport} hidden />
			</label>
			<a class="btn btn--ghost" href="/config.json" download="tessera.json">Export</a>
			<a class="btn btn--ghost" href="/api/config" target="_blank" rel="noreferrer">View JSON</a>
			<span class="te-grow"></span>
			<button class="btn" type="button" onclick={onclose}>Cancel</button>
			<button class="btn btn--primary" type="button" onclick={save} disabled={saving}>
				{saving ? 'Saving…' : 'Save'}
			</button>
		</footer>
	{/if}
</div>
