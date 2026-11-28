<script>
	let { cfg } = $props();

	function add() {
		cfg.groups.push({ id: '', name: 'New group', description: '' });
	}

	function remove(index) {
		const [gone] = cfg.groups.splice(index, 1);
		if (!gone) return;
		// A service that pointed at the removed group falls back to the tail
		// section instead of vanishing from the page.
		for (const svc of cfg.services) {
			if (svc.group === gone.id) svc.group = '';
		}
	}
</script>

<details class="te-sec">
	<summary>Groups <span class="te-count">{cfg.groups.length}</span></summary>
	{#each cfg.groups as group, i (group)}
		<div class="te-row">
			<input type="text" bind:value={group.id} placeholder="id" aria-label="Group id" />
			<input type="text" bind:value={group.name} placeholder="Name" aria-label="Group name" />
			<input
				type="text"
				bind:value={group.description}
				placeholder="Description (optional)"
				aria-label="Group description"
			/>
			<button class="btn btn--ghost" type="button" onclick={() => remove(i)}>Remove</button>
		</div>
	{/each}
	<button class="btn btn--ghost te-add" type="button" onclick={add}>Add group</button>
</details>
