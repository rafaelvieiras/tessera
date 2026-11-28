<script>
	let { cfg, meta } = $props();

	const kinds = [
		{ kind: 'public', label: 'Public' },
		{ kind: 'lan', label: 'LAN' },
		{ kind: 'mesh', label: 'Mesh' }
	];
</script>

<details class="te-sec" open>
	<summary>Page</summary>
	<div class="te-grid">
		<label class="te-field">
			<span>Title</span>
			<input type="text" bind:value={cfg.title} placeholder="Tessera" />
		</label>
		<label class="te-field">
			<span>Tagline</span>
			<input type="text" bind:value={cfg.tagline} placeholder="Self-hosted services, one tile each" />
		</label>
		<label class="te-field">
			<span>Theme</span>
			<select bind:value={cfg.theme.mode}>
				{#each meta?.theme_modes ?? ['auto', 'dark', 'light'] as mode}
					<option value={mode}>{mode}</option>
				{/each}
			</select>
		</label>
		<label class="te-field">
			<span>Density</span>
			<select bind:value={cfg.theme.density}>
				{#each meta?.densities ?? ['comfortable', 'compact'] as density}
					<option value={density}>{density}</option>
				{/each}
			</select>
		</label>
		<label class="te-field">
			<span>Accent</span>
			<input type="color" bind:value={cfg.theme.accent} />
		</label>
		<label class="te-field">
			<span>Columns (0 = auto)</span>
			<input type="number" min="0" max="12" bind:value={cfg.layout.columns} />
		</label>
		<label class="te-field">
			<span>Status refresh (s, 0 = off)</span>
			<input type="number" min="0" max="3600" bind:value={cfg.refresh_seconds} />
		</label>
		<label class="te-field te-field--check">
			<span>Reachability dots</span>
			<input type="checkbox" bind:checked={cfg.show_status} />
		</label>
		<label class="te-field">
			<span>Endpoint a card offers first</span>
			<select bind:value={cfg.defaults.endpoint_kind}>
				{#each kinds as k}
					<option value={k.kind}>{k.label}</option>
				{/each}
			</select>
		</label>
	</div>
</details>
