<script lang="ts">
  import type { ExperiencesEvent, IResume } from '$lib/content';

  let { resume, full = false }: { resume: IResume; full?: boolean } = $props();

  const bulletList = (experience: ExperiencesEvent) =>
    full ? (experience.experiencesList ?? []) : (experience.experiencesListShort ?? []);
</script>

<article class="print-resume" data-print-root data-print-mode={full ? 'full' : 'short'}>
  <header class="identity">
    <h1>{resume.fullName}</h1>
    <p class="headline">{resume.mainRoleTitle}</p>
    <p class="contact-line">
      {resume.contact.address.city}
      <span aria-hidden="true"> | </span>
      {#if resume.contact.showPhone}
        <a href={`tel:${resume.contact.phone}`}>{resume.contact.phone}</a>
        <span aria-hidden="true"> | </span>
      {/if}
      <a href={`mailto:${resume.contact.email}`}>{resume.contact.email}</a>
    </p>
    <p class="contact-line">
      {#each resume.social.filter((item) => item.enable) as item, index (item.href)}
        {#if index > 0}<span aria-hidden="true"> | </span>{/if}
        <a href={item.href}>{item.href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</a>
      {/each}
      <span aria-hidden="true"> | </span>
      <a href={resume.contact.blog}>{resume.contact.blog.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</a>
    </p>
  </header>

  <section aria-labelledby="profile-heading">
    <h2 id="profile-heading">Profile</h2>
    <p>{resume.presentation}</p>
  </section>

  <section aria-labelledby="skills-heading">
    <h2 id="skills-heading">Core skills</h2>
    <p class="skills-line">{resume.mainSkills.map((skill) => skill.name).join(' | ')}</p>
  </section>

  <section aria-labelledby="experience-heading">
    <h2 id="experience-heading">Experience</h2>
    {#each resume.experiences as experience (experience.companyName)}
      <section class="experience-entry" aria-label={`${experience.role} at ${experience.companyName}`}>
        <div class="experience-heading">
          <div>
            <h3>{experience.role}</h3>
            <p class="company">{experience.companyName}</p>
          </div>
          <time datetime={experience.dateStartTime}>{experience.date}</time>
        </div>
        <p>{experience.description}</p>
        {#if bulletList(experience).length > 0}
          <ul>
            {#each bulletList(experience) as bullet}
              <li data-experience-bullet>{bullet}</li>
            {/each}
          </ul>
        {/if}
        {#if full && experience.metrics && experience.metrics.length > 0}
          <p class="impact"><strong>Selected impact:</strong> {experience.metrics.join(' | ')}</p>
        {/if}
        {#if experience.skillAquiredList.length > 0}
          <p class="technologies"><strong>Technologies:</strong> {experience.skillAquiredList.map((skill) => skill.name).join(', ')}</p>
        {/if}
      </section>
    {/each}
  </section>

  {#if resume.certifications.length > 0}
    <section aria-labelledby="certifications-heading" class="certifications">
      <h2 id="certifications-heading">Certifications</h2>
      <ul>
        {#each resume.certifications as certification (certification.id)}
          <li>{certification.content} ({certification.date})</li>
        {/each}
      </ul>
    </section>
  {/if}
</article>

<style>
  :global(html:has(.print-resume)),
  :global(body:has(.print-resume)) {
    margin: 0 !important;
    background: #fff !important;
    color: #000 !important;
    color-scheme: light !important;
  }

  .print-resume {
    box-sizing: border-box;
    width: 210mm;
    min-height: 297mm;
    margin: 0 auto;
    padding: 12mm 14mm;
    background: #fff !important;
    color: #000 !important;
    font-family: Arial, Helvetica, sans-serif;
    font-size: 10pt;
    line-height: 1.32;
  }

  .print-resume,
  .print-resume * {
    color: #000 !important;
  }

  .identity {
    padding-bottom: 4mm;
    border-bottom: 1px solid #000;
  }

  h1,
  h2,
  h3,
  p {
    margin: 0;
  }

  h1 {
    font-size: 23pt;
    line-height: 1.05;
  }

  .headline {
    margin-top: 1.5mm;
    font-size: 13pt;
    font-weight: 700;
  }

  .contact-line {
    margin-top: 1.5mm;
    font-size: 8.7pt;
  }

  a {
    color: #000;
    text-decoration: none;
  }

  section {
    margin-top: 4mm;
  }

  h2 {
    margin-bottom: 1.8mm;
    padding-bottom: 1mm;
    border-bottom: 1px solid #000;
    font-size: 11pt;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  h3 {
    font-size: 10.5pt;
  }

  .skills-line,
  .technologies,
  .impact {
    font-size: 8.8pt;
  }

  .experience-entry {
    margin-top: 3mm;
    break-inside: avoid;
  }

  .experience-heading {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8mm;
    margin-bottom: 1mm;
  }

  .company {
    font-weight: 700;
  }

  time {
    flex: none;
    font-size: 9pt;
    font-weight: 700;
  }

  ul {
    margin: 1.2mm 0 0;
    padding-left: 5mm;
  }

  li {
    margin-bottom: 0.7mm;
  }

  .experience-entry li {
    list-style: disc;
  }

  .technologies,
  .impact {
    margin-top: 1mm;
  }

  .certifications {
    break-inside: avoid;
  }

  @media screen and (max-width: 820px) {
    .print-resume {
      width: 100%;
      min-height: 100vh;
      padding: 24px;
    }
  }

  @media print {
    @page {
      size: A4;
      margin: 12mm 14mm;
    }

    .print-resume {
      width: auto;
      min-height: auto;
      margin: 0;
      padding: 0;
      box-shadow: none;
      print-color-adjust: exact;
      -webkit-print-color-adjust: exact;
    }
  }
</style>
