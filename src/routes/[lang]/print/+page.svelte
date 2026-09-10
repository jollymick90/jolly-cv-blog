<script lang="ts">
	import Cv from '$lib/components/pages/resume/CV.svelte';
	import ContainerPrint from '$lib/components/template/ContainerPrint.svelte';
	import { profileToResume } from '$lib/utils/config-utils';

	const { data } = $props();
</script>

<svelte:head>
	<title>{data?.profile?.name ?? 'Resume'}</title>
</svelte:head>

<ContainerPrint>
	 <Cv resume={profileToResume(data.profile)} printable={true} full={false}/>
</ContainerPrint>
