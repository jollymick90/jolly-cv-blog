<script lang="ts">
  import CvHtmlPrintable from '$lib/components/pages/cv/CvHtmlPrintable.svelte';
  import type { Profile } from '$lib/content/profile.d.ts';

  let { data }: { data: { profile: Profile; lang: 'it' | 'en' } } = $props();
</script>

<CvHtmlPrintable profile={data.profile} lang={data.lang} />
