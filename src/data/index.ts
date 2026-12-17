import profileJson from './profile.json';
import experienceJson from './experience.json';
import educationJson from './education.json';
import documentsJson from './documents.json';
import skillsJson from './skills.json';
import contactJson from './contact.json';
import type {
  ContactData,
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
