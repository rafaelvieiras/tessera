<script>
	import ServiceCard from './ServiceCard.svelte';

	let { cfg, meta, onadd } = $props();
</script>

<details class="te-sec" open>
	<summary>Services <span class="te-count">{cfg.services.length}</span></summary>
	{#each cfg.services as svc, i (svc)}
		<ServiceCard {svc} {meta} {cfg} onremove={() => cfg.services.splice(i, 1)} />
	{/each}
	<button class="btn btn--ghost te-add" type="button" onclick={onadd}>Add service</button>
</details>
