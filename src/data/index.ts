import profileJson from './profile.json';
import experienceJson from './experience.json';
import educationJson from './education.json';
import documentsJson from './documents.json';
import skillsJson from './skills.json';
import contactJson from './contact.json';
import atencionJson from './profiles/atencion.json';
import type {
  ContactData,
  CvProfileKey,
  DocumentsData,
  EducationData,
  ExperienceData,
  FullCvData,
  ProfileData,
  SkillsData
} from '../types/cv';

export const profileData: ProfileData = profileJson;
export const experienceData = experienceJson as ExperienceData;
export const educationData: EducationData = educationJson;
export const documentsData = documentsJson as DocumentsData;
export const skillsData: SkillsData = skillsJson;
export const contactData = contactJson as ContactData;

export const cvData: FullCvData = {
  profile: profileData,
  experience: experienceData,
  education: educationData,
  documents: documentsData,
  skills: skillsData,
  contact: contactData
};

export const atencionCvData: FullCvData = {
  profile: atencionJson.profile as ProfileData,
  experience: atencionJson.experience as ExperienceData,
  education: atencionJson.education as EducationData,
  documents: atencionJson.documents as DocumentsData,
  skills: atencionJson.skills as SkillsData,
  contact: {
    ...contactData,
    ...atencionJson.contact
  } as ContactData
};

export function resolveProfileKeyFromSearch(search: string): CvProfileKey {
  try {
    const params = new URLSearchParams(search);
    const raw = params.get('perfil')?.trim().toLowerCase();
    if (raw === 'atencion' || raw === 'farmacia' || raw === 'atencion-cliente') {
      return 'atencion';
    }
  } catch {
    // Ignore malformed query strings
  }
  return 'default';
}

export function getCvData(profileKey: CvProfileKey): FullCvData {
  return profileKey === 'atencion' ? atencionCvData : cvData;
}
