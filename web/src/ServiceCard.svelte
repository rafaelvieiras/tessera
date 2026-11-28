<script>
	let { svc, meta, cfg, onremove } = $props();

	const kinds = [
		{ kind: 'lan', label: 'LAN' },
		{ kind: 'mesh', label: 'Mesh' },
		{ kind: 'public', label: 'Public' }
	];

	function addEndpoint(kind) {
		svc.endpoints.push({ kind, label: kind === 'public' ? 'Public' : kind.toUpperCase(), url: '' });
	}

	function hasKind(kind) {
		return svc.endpoints.some((e) => e.kind === kind);
	}
</script>

<div class="te-card">
	<div class="te-card__head">
		<input class="te-card__name" type="text" bind:value={svc.name} placeholder="Service name" />
		<button class="btn btn--ghost" type="button" onclick={onremove}>Remove</button>
	</div>

	<div class="te-grid">
		<label class="te-field">
			<span>Logo</span>
			<select bind:value={svc.icon}>
				<option value="">(monogram)</option>
				<optgroup label="Brand marks">
					{#each meta?.logos ?? [] as logo}
						<option value={logo}>{logo}</option>
					{/each}
				</optgroup>
				<optgroup label="Pictograms">
					{#each meta?.icons ?? [] as icon}
						<option value={icon}>{icon}</option>
					{/each}
				</optgroup>
			</select>
		</label>
		<label class="te-field">
			<span>Endpoint first</span>
			<select bind:value={svc.endpoint_kind}>
				<option value="">(page default)</option>
				{#each kinds as k}
					{#if hasKind(k.kind)}
						<option value={k.kind}>{k.label}</option>
					{/if}
				{/each}
			</select>
		</label>
		<label class="te-field">
			<span>Group</span>
			<select bind:value={svc.group}>
				<option value="">(none)</option>
				{#each cfg.groups as group}
					<option value={group.id}>{group.name || group.id}</option>
				{/each}
			</select>
		</label>
		<label class="te-field te-field--wide">
			<span>Description</span>
			<input type="text" bind:value={svc.description} placeholder="What it is, in one line" />
		</label>
	</div>

	<div class="te-eps">
		<span class="te-eps__label">Endpoints</span>
		{#each svc.endpoints as ep, j (ep)}
			<div class="te-row te-row--ep">
				<select bind:value={ep.kind} aria-label="Endpoint kind">
					{#each kinds as k}
						<option value={k.kind}>{k.label}</option>
					{/each}
				</select>
				<input type="text" bind:value={ep.label} placeholder="Label" aria-label="Endpoint label" />
				<input
					class="te-grow"
					type="text"
					bind:value={ep.url}
					placeholder="http://192.168.1.10:8080 or https://name.example.com"
					aria-label="Endpoint URL"
				/>
				<input
					type="text"
					bind:value={ep.probe}
					placeholder="health path (optional)"
					aria-label="Probe URL"
				/>
				<button
					class="btn btn--ghost"
					type="button"
					onclick={() => svc.endpoints.splice(j, 1)}
					disabled={svc.endpoints.length === 1}>Remove</button
				>
			</div>
		{/each}
		<div class="te-chips">
			{#each kinds as k}
				{#if !hasKind(k.kind)}
					<button class="btn btn--ghost" type="button" onclick={() => addEndpoint(k.kind)}>
						+ {k.label}
					</button>
				{/if}
			{/each}
		</div>
	</div>

	<details class="te-sec te-sec--inner">
		<summary>Health check</summary>
		<div class="te-grid">
			<label class="te-field te-field--check">
				<input
					type="checkbox"
					checked={svc.health.enabled !== false}
					onchange={(e) => (svc.health.enabled = e.currentTarget.checked ? undefined : false)}
				/>
				<span>Probe this service</span>
			</label>
			<label class="te-field">
				<span>Method</span>
				<select bind:value={svc.health.method}>
					<option value="">HEAD, then GET</option>
					<option value="HEAD">HEAD</option>
					<option value="GET">GET</option>
				</select>
			</label>
			<label class="te-field">
				<span>Timeout (ms, 0 = default)</span>
				<input type="number" min="0" max="30000" bind:value={svc.health.timeout_ms} />
			</label>
		</div>
		<p class="te-hint">
			Without a status list, anything below 500 counts as alive: a login wall is still a running
			service. Leave all of this empty to use the defaults. Turn the probe off for a service that
			is down on purpose, such as one that scales to zero when idle.
		</p>
	</details>
</div>
