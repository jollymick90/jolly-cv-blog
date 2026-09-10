<script lang="ts">
	import type { IResume } from "$lib/content";
	import PrintResume from "./PrintResume.svelte";
	import ResumeV4 from "./ResumeV4/ResumeV4.svelte";

	const { resume, printable, full = false }: {
		resume: IResume,
		printable?: boolean,
		full?: boolean
		} = $props();
</script>
{#if printable}
	<PrintResume {resume} {full} />
{:else}
	<ResumeV4 {resume}></ResumeV4>
{/if}
