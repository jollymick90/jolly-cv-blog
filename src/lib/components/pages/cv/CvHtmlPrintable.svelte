<script lang="ts">
  import avatar from '$lib/img/profile-michele.png';
  import type { Profile } from '$lib/content/profile.d.ts';

  let { profile, lang = 'en' }: { profile: Profile; lang?: 'en' | 'it' } = $props();

  const isItalian = $derived(lang === 'it');
  const displayRole = $derived(profile.role.includes('Solution Builder') ? profile.role : `${profile.role} & Solution Builder`);
  const labels = $derived(
    isItalian
      ? {
          contacts: 'Contatti',
          skills: 'Competenze tecniche',
          certifications: 'Certificazioni',
          education: 'Formazione',
          community: 'Community',
          achievements: 'Risultati chiave',
          experience: 'Esperienza',
          speaking: 'Speaking & community',
          present: 'Presente',
          blog: 'Blog / Portfolio'
        }
      : {
          contacts: 'Contacts',
          skills: 'Technical skills',
          certifications: 'Certifications',
          education: 'Education',
          community: 'Community',
          achievements: 'Key achievements',
          experience: 'Experience',
          speaking: 'Speaking & community',
          present: 'Present',
          blog: 'Blog / Portfolio'
        }
  );

  const skillGroups = $derived(
    isItalian
      ? [
          ['Linguaggi', 'TypeScript · JavaScript · Java · Kotlin'],
          ['AI tools', 'Claude Code · Codex · GitHub Copilot · Cursor'],
          ['Frontend', 'React · Angular · Vue · Svelte · HTML/CSS'],
          ['Backend', 'Spring Boot · Node.js · GraphQL'],
          ['GIS', 'OpenLayers · Leaflet · GeoServer · PostGIS'],
          ['Cloud / DevOps', 'AWS · Docker · Kubernetes · Terraform'],
          ['Auth & API', 'Keycloak · WSO2 · REST'],
          ['Mobile', 'Android · React Native · Kotlin']
        ]
      : [
          ['Languages', 'TypeScript · JavaScript · Java · Kotlin'],
          ['AI tools', 'Claude Code · Codex · GitHub Copilot · Cursor'],
          ['Frontend', 'React · Angular · Vue · Svelte · HTML/CSS'],
          ['Backend', 'Spring Boot · Node.js · GraphQL'],
          ['GIS', 'OpenLayers · Leaflet · GeoServer · PostGIS'],
          ['Cloud / DevOps', 'AWS · Docker · Kubernetes · Terraform'],
          ['Auth & API', 'Keycloak · WSO2 · REST'],
          ['Mobile', 'Android · React Native · Kotlin']
        ]
  );

  const achievements = $derived(
    isItalian
      ? [
          ['+300% velocità di sviluppo', 'Workflow AI: delivery individuale di un progetto da 4 persone, 100% di test TDD.'],
          ['5M+ record geospaziali', 'Sistemi GIS per la Pubblica Amministrazione con risposta inferiore a 200 ms.'],
          ['500+ installazioni', 'Ecosistema Digital Signage IoT completo, dall’hardware al cloud.'],
          ['AI automation', 'Workflow agentici costruiti con Claude Code, Codex e Cursor.']
        ]
      : [
          ['+300% dev velocity', 'AI-driven workflow: solo delivery of a 4-person team project, 100% TDD coverage.'],
          ['5M+ geospatial records', 'GIS systems for Public Administration with response times below 200 ms.'],
          ['500+ installations', 'End-to-end IoT Digital Signage ecosystem, from hardware to cloud.'],
          ['AI automation', 'Agentic workflows built from scratch with Claude Code, Codex and Cursor.']
        ]
  );

  const speaking = $derived(
    isItalian
      ? [
          ['GDG Venezia — AI Built-In', '2026', 'Co-organizzazione con 3 partner; DevRel ed event management.'],
          ['GDG DevFest Venezia', 'Nov 2024', 'Talk su framework frontend e confronto per oltre 200 partecipanti.'],
          ['GDG Padova / Treviso', '2025', 'Talk: “Getting Started with Svelte: A Game-Changer for Web Developers”.']
        ]
      : [
          ['GDG Venezia — AI Built-In', '2026', 'Co-organized with 3 partners; DevRel and event management.'],
          ['GDG DevFest Venezia', 'Nov 2024', 'Talk on frontend frameworks for 200+ attendees.'],
          ['GDG Padova / Treviso', '2025', 'Talk: “Getting Started with Svelte: A Game-Changer for Web Developers”.']
        ]
  );
</script>

<svelte:head>
  <title>cv_michele_scarpa-2026</title>
  <meta name="description" content={`${profile.name} — ${profile.role}`} />
</svelte:head>

<div class="cv-shell">
  <article class="resume-page" aria-labelledby="cv-name">
    <header class="profile-panel">
      <div class="profile">
        <img class="portrait" src={avatar} alt={profile.name} />
        <p class="profile-name">{profile.name}</p>
        <p class="profile-role">{displayRole}</p>
      </div>

      <section class="contacts" aria-labelledby="contacts-title">
        <h2 id="contacts-title" class="side-title">{labels.contacts}</h2>
        <ul class="contact-list">
          <li><a href={`mailto:${profile.contact.email}`}><span class="icon">✉</span><span>{profile.contact.email}</span></a></li>
          <li><a href={profile.contact.linkedin}><span class="icon">in</span><span>linkedin: michele-scarpa-90-arco</span></a></li>
          <li><a href={profile.contact.github}><span class="icon">⌘</span><span>github: jollymick90</span></a></li>
          <li><a href={profile.contact.blog}><span class="icon">↗</span><span>{labels.blog}: michele-scarpa.vercel.app</span></a></li>
          <li><span class="icon">⌖</span><span>{profile.contact.city}</span></li>
          <li><a href={`tel:${profile.contact.phone}`}><span class="icon">☎</span><span>{profile.contact.phone}</span></a></li>
        </ul>
      </section>
    </header>

    <main class="main-content">
      <header class="main-header">
        <h1 id="cv-name">{profile.name}</h1>
        <p class="headline">{displayRole}</p>
        <p class="summary">{profile.bio}</p>
      </header>

      <section class="main-section" aria-labelledby="achievements-title">
        <h2 id="achievements-title" class="section-title">{labels.achievements}</h2>
        <div class="achievements-grid">
          {#each achievements as achievement}
            <article class="achievement">
              <h3><span class="achievement-mark">↗</span><span>{achievement[0]}</span></h3>
              <p>{achievement[1]}</p>
            </article>
          {/each}
        </div>
      </section>

      <section class="main-section" aria-labelledby="experience-title">
        <h2 id="experience-title" class="section-title">{labels.experience}</h2>
        {#each profile.experiences as exp (exp.id)}
          <article class="job" class:compact-job={exp.id === 'donq-2026'}>
            {#if exp.id === 'donq-2026'}
              <p class="compact-line"><strong>{exp.role}</strong> — {exp.company} — {exp.period} · {exp.tags.join(' · ')}</p>
            {:else}
              <header class="entry-heading">
                <h3>{exp.role}</h3>
                <p class="date-range">{exp.period.replace('Present', labels.present)}</p>
              </header>
              <p class="company">{exp.company}</p>
              <p class="job-description">{exp.description}</p>
              <ul class="job-highlights">
                {#each exp.bullets as bullet}
                  <li>{bullet}</li>
                {/each}
              </ul>
              <ul class="tags" aria-label="Technologies">
                {#each exp.tags as tag}<li>{tag}</li>{/each}
              </ul>
            {/if}
          </article>
        {/each}
      </section>

      <section class="main-section" aria-labelledby="speaking-title">
        <h2 id="speaking-title" class="section-title">{labels.speaking}</h2>
        {#each speaking as event}
          <article class="event">
            <header class="entry-heading"><h3>{event[0]}</h3><p class="date-range">{event[1]}</p></header>
            <p>{event[2]}</p>
          </article>
        {/each}
      </section>
    </main>

    <aside class="sidebar" aria-label="Supporting information">
      <section class="side-section" aria-labelledby="skills-title">
        <h2 id="skills-title" class="side-title">{labels.skills}</h2>
        <dl>
          {#each skillGroups as group}
            <div class="skill-group"><dt>{group[0]}</dt><dd>{group[1]}</dd></div>
          {/each}
        </dl>
      </section>

      <section class="side-section" aria-labelledby="certifications-title">
        <h2 id="certifications-title" class="side-title">{labels.certifications}</h2>
        {#each profile.certifications as cert}
          <div class="side-entry"><h3>{cert.content}</h3><p>{cert.date}</p></div>
        {/each}
      </section>

      <section class="side-section" aria-labelledby="education-title">
        <h2 id="education-title" class="side-title">{labels.education}</h2>
        <div class="side-entry"><h3>B.Sc. Information Engineering</h3><p>Università di Padova — 2015</p></div>
        <div class="side-entry"><h3>Electronics &amp; Telecom Expert</h3><p>ITIS C. Zuccante — 2009</p></div>
      </section>

      <section class="side-section" aria-labelledby="community-title">
        <h2 id="community-title" class="side-title">{labels.community}</h2>
        {#each profile.community as item}
          <div class="side-entry"><h3>{item.title}</h3><p>{item.description}</p></div>
        {/each}
      </section>
    </aside>
  </article>
</div>

<style>
  :global(*) { box-sizing: border-box; }
  :global(html) { -webkit-text-size-adjust: 100%; }
  :global(body) { margin: 0; color: #222; font-family: Arial, Helvetica, sans-serif; font-size: 14px; line-height: 1.42; }
  :global(a) { color: inherit; }
  :global(h1), :global(h2), :global(h3), :global(p), :global(ul), :global(dl), :global(dd) { margin: 0; }
  .cv-shell { min-height: 100vh; padding: 32px 20px; background: #e9edf2; }
  .resume-page { display: grid; grid-template-columns: 29.4% minmax(0, 1fr); grid-template-rows: auto 1fr; grid-template-areas: 'profile main' 'sidebar main'; width: 100%; max-width: 1120px; margin: 0 auto; background: #1b2737; box-shadow: 0 12px 48px rgb(27 39 55 / 12%); }
  .profile-panel, .sidebar { min-width: 0; color: #fff; background: #1b2737; }
  .profile-panel { grid-area: profile; padding: 38px 28px 0; }
  .profile { text-align: center; }
  .portrait { width: 164px; height: 164px; margin: 0 auto; border: 2px solid #0b1420; border-radius: 50%; object-fit: cover; }
  .profile-name { margin-top: 8px; font-size: 25px; font-weight: 700; line-height: 1.18; }
  .profile-role { margin-top: 4px; color: #72b4f4; font-size: 16px; line-height: 1.28; }
  .contacts { margin-top: 16px; }
  .side-title { padding-bottom: 6px; margin-bottom: 8px; border-bottom: 1px solid #4a90d9; color: #fff; font-size: 14px; font-weight: 700; line-height: 1.25; text-transform: uppercase; }
  .contact-list { padding: 0; list-style: none; }
  .contact-list li, .contact-list a { display: flex; align-items: flex-start; gap: 9px; min-width: 0; }
  .contact-list li { margin-top: 4px; font-size: 13.4px; line-height: 1.35; }
  .contact-list a { text-decoration: none; }
  .contact-list a:hover { text-decoration: underline; }
  .contact-list span:last-child { min-width: 0; overflow-wrap: anywhere; }
  .icon { display: inline-flex; flex: 0 0 15px; width: 15px; height: 15px; align-items: center; justify-content: center; margin-top: 2px; color: #a2c1de; font-size: 11px; font-weight: 700; }
  .sidebar { grid-area: sidebar; padding: 8px 28px 34px; font-size: 13.5px; line-height: 1.4; }
  .side-section + .side-section { margin-top: 12px; }
  .skill-group + .skill-group { margin-top: 9px; }
  .skill-group dt { margin-bottom: 2px; color: #a2c1de; font-weight: 700; }
  .skill-group dd { padding-left: 5px; }
  .side-entry + .side-entry { margin-top: 8px; }
  .side-entry h3 { font-size: inherit; font-weight: 700; line-height: 1.3; }
  .side-entry p { color: #a2c1de; }
  .main-content { grid-area: main; min-width: 0; padding: 14px 28px 36px; background: #fff; color: #222; }
  .main-header h1 { color: #1b2737; font-size: 32px; font-weight: 700; line-height: 1.15; }
  .headline { margin-top: 3px; color: #2e76c2; font-size: 17px; line-height: 1.3; }
  .summary { margin-top: 8px; padding: 9px 11px; border-left: 4px solid #4a90d9; border-radius: 0 7px 7px 0; background: #f0f6fd; font-size: 15px; line-height: 1.4; }
  .main-section { margin-top: 13px; }
  .section-title { padding-bottom: 6px; margin-bottom: 12px; border-bottom: 1px solid #4a90d9; color: #1b2737; font-size: 16px; font-weight: 700; line-height: 1.25; text-transform: uppercase; }
  .achievements-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 16px; }
  .achievement { padding: 10px 12px; border-radius: 6px; background: #f0f6fd; }
  .achievement h3 { display: flex; align-items: center; gap: 7px; color: #1b2737; font-size: 14px; font-weight: 700; line-height: 1.3; }
  .achievement-mark { color: #2e76c2; }
  .achievement p { margin-top: 4px; color: #626b76; font-size: 13.5px; line-height: 1.35; }
  .job + .job { padding-top: 12px; margin-top: 14px; border-top: 1px solid #dce1e7; }
  .entry-heading { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 2px 10px; }
  .job h3 { color: #1b2737; font-size: 16px; font-weight: 700; line-height: 1.3; }
  .date-range { flex-shrink: 0; color: #626b76; font-size: 13.5px; white-space: nowrap; }
  .company { margin-top: 2px; color: #2e76c2; font-size: 14.5px; font-style: italic; font-weight: 700; line-height: 1.3; }
  .job-description { margin-top: 4px; color: #626b76; font-size: 13px; line-height: 1.35; }
  .job-highlights { margin-top: 5px; padding-left: 18px; }
  .job-highlights li { padding-left: 0; }
  .job-highlights li::marker { color: #4a90d9; }
  .tags { display: flex; flex-wrap: wrap; gap: 4px 5px; margin-top: 5px; padding: 0; list-style: none; }
  .tags li { padding: 2px 8px; border-radius: 3px; background: #dfeaf8; color: #285582; font-size: 12px; line-height: 1.3; }
  .event + .event { margin-top: 10px; }
  .event h3 { color: #1b2737; font-size: 14.5px; font-weight: 700; }
  .event > p { margin-top: 2px; }
  @media screen and (max-width: 800px) {
    .cv-shell { padding: 0; background: #fff; }
    .resume-page { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto auto auto; grid-template-areas: 'profile' 'main' 'sidebar'; box-shadow: none; }
    .profile-panel { padding: 28px 24px 25px; }
    .portrait { width: 136px; height: 136px; }
    .main-content { padding: 26px 24px 32px; }
    .sidebar { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; padding: 28px 24px 34px; }
    .side-section + .side-section { margin-top: 0; }
  }
  @media screen and (max-width: 520px) {
    .achievements-grid, .sidebar { grid-template-columns: minmax(0, 1fr); }
    .entry-heading { display: block; }
    .date-range { margin-top: 3px; }
  }
  @page { size: A4; margin: 0; }
  @media print {
    :global(html), :global(body) { width: 210mm; margin: 0; padding: 0; background: #fff; }
    :global(body) { font-size: 7.8pt; line-height: 1.3; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .cv-shell { min-height: 0; padding: 0; background: #fff; }
    .resume-page { grid-template-columns: 175pt minmax(0, 1fr); width: 210mm; max-width: none; min-height: 297mm; margin: 0; box-shadow: none; }
    .profile-panel { padding: 21pt 15pt 0; }
    .portrait { width: 88pt; height: 88pt; border-width: 1.2pt; }
    .profile-name { margin-top: 3pt; font-size: 13pt; }
    .profile-role { margin-top: 2pt; font-size: 8.5pt; }
    .contacts { margin-top: 8pt; }
    .side-title { padding-bottom: 3pt; margin-bottom: 5pt; border-bottom-width: .5pt; font-size: 8pt; }
    .contact-list li { margin-top: 1.5pt; font-size: 7.3pt; }
    .contact-list li, .contact-list a { gap: 5pt; }
    .icon { flex-basis: 8pt; width: 8pt; height: 8pt; margin-top: 1pt; font-size: 6.5pt; }
    .sidebar { padding: 3pt 12pt 12pt; font-size: 7.5pt; }
    .side-section + .side-section { margin-top: 5pt; }
    .skill-group + .skill-group { margin-top: 4pt; }
    .side-entry + .side-entry { margin-top: 3pt; }
    .main-content { padding: 5pt 15pt 18pt; }
    .main-header h1 { font-size: 16pt; }
    .headline { font-size: 9pt; }
    .summary { margin-top: 4pt; padding: 5pt 6pt; border-left-width: 2.5pt; border-radius: 0 4pt 4pt 0; font-size: 8pt; }
    .main-section { margin-top: 5pt; }
    .section-title { padding-bottom: 3pt; margin-bottom: 6pt; border-bottom-width: .5pt; font-size: 9pt; }
    .achievements-grid { gap: 7pt 9pt; }
    .achievement { padding: 5pt 6pt; border-radius: 3pt; }
    .achievement h3 { gap: 4pt; font-size: 8pt; }
    .achievement p { margin-top: 3pt; font-size: 7.5pt; }
    .job + .job { padding-top: 7pt; margin-top: 8pt; border-top-width: .5pt; }
    .job h3 { font-size: 9pt; }
    .date-range { font-size: 7.5pt; }
    .company { margin-top: 1pt; font-size: 8.2pt; }
    .job-description { margin-top: 2pt; font-size: 7.4pt; }
    .job-description { display: none; }
    .compact-job { padding-top: 3pt !important; margin-top: 4pt !important; }
    .compact-line { color: #626b76; font-size: 7.3pt; line-height: 1.2; }
    .compact-line strong { color: #1b2737; }
    .job-highlights { margin-top: 3pt; padding-left: 10pt; }
    .tags { gap: 2.5pt 3pt; margin-top: 3pt; }
    .tags li { padding: 1.5pt 4.5pt; border-radius: 2pt; font-size: 6.8pt; }
    .event + .event { margin-top: 6pt; }
    .event h3 { font-size: 8pt; }
    .event > p { margin-top: 1pt; }
    .job, .event, .achievement, .side-section, .profile { break-inside: avoid; }
    h1, h2, h3, .entry-heading, .company { break-after: avoid; }
    a { text-decoration: none; }
  }
</style>
