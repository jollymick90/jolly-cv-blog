import { defaultLang } from '$lib/i18n/lang.store';
import { getProfile } from '$lib/utils/profile-utils';
import type { Profile } from '$lib/content/profile.d.ts';
import type { IResume } from '$lib/content/resume';
import type { LangAvailable } from '$lib/types';

export function profileToResume(profile: Profile): IResume {
  return {
    title: `${profile.name} — ${profile.role}`,
    fullName: profile.name,
    mainRoleTitle: profile.role,
    presentation: profile.bio,
    contact: {
      email: profile.contact.email,
      blog: profile.contact.blog,
      showPhone: true,
      phone: profile.contact.phone,
      address: {
        showStreet: false,
        street: '',
        city: profile.contact.city,
        nearestBigCity: profile.contact.city,
        useShortAddress: true,
        zipcode: '',
        country: 'Italy'
      }
    },
    certifications: profile.certifications.map(c => ({
      id: c.id,
      type: 'cert' as const,
      content: c.content,
      date: c.date
    })),
    speakers: [],
    studies: [],
    experiences: profile.experiences.map((e, i) => ({
      id: i,
      type: 'work' as const,
      date: e.period,
      companyName: e.company,
      role: e.role,
      description: e.description,
      longDescription: e.description,
      dateStart: e.startDate,
      dateEnd: e.endDate ?? 'Present',
      dateStartTime: e.startDate,
      dateEndTime: e.endDate,
      experiencesList: e.bullets,
      experiencesListShort: e.bullets.slice(0, 3),
      metrics: e.metrics,
      skillAquiredList: e.tags.map((name) => ({ name }))
    })),
    mainSkills: profile.stack.map(s => ({ name: s })),
    skills: profile.stack.map((name) => ({ name, level: 100, levelTag: 'high' as const })),
    social: [
      {
        icon: 'LinkedInIcon' as const,
        href: profile.contact.linkedin,
        ariaLabel: 'LinkedIn profile',
        enable: true
      },
      {
        icon: 'GitHubIcon' as const,
        href: profile.contact.github,
        ariaLabel: 'GitHub profile',
        enable: true
      }
    ]
  };
}

/**
 * @deprecated Use getProfile() from '$lib/utils/profile-utils' instead.
 * This function is kept for backward compatibility with print routes.
 */
export function getResumeLang(lang: LangAvailable = defaultLang as LangAvailable): IResume {
  return profileToResume(getProfile(lang));
}
