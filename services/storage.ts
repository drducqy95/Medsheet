
import { MedicalTemplate, PatientEntry } from '../types';
import { STORAGE_KEYS } from '../constants';

export const storage = {
  getTemplates: (): MedicalTemplate[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.TEMPLATES);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading templates', error);
      return [];
    }
  },

  saveTemplates: (templates: MedicalTemplate[]) => {
    try {
      localStorage.setItem(STORAGE_KEYS.TEMPLATES, JSON.stringify(templates));
    } catch (error) {
      console.error('Error saving templates', error);
    }
  },

  getEntries: (): PatientEntry[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ENTRIES);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading entries', error);
      return [];
    }
  },

  saveEntries: (entries: PatientEntry[]) => {
    try {
      localStorage.setItem(STORAGE_KEYS.ENTRIES, JSON.stringify(entries));
    } catch (error) {
      console.error('Error saving entries', error);
    }
  },

  getIndications: (): string[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.INDICATIONS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading indications', error);
      return [];
    }
  },

  saveIndications: (indications: string[]) => {
    try {
      localStorage.setItem(STORAGE_KEYS.INDICATIONS, JSON.stringify(indications));
    } catch (error) {
      console.error('Error saving indications', error);
    }
  },

  getDoctors: (): string[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.DOCTORS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading doctors', error);
      return [];
    }
  },

  saveDoctors: (doctors: string[]) => {
    try {
      localStorage.setItem(STORAGE_KEYS.DOCTORS, JSON.stringify(doctors));
    } catch (error) {
      console.error('Error saving doctors', error);
    }
  }
};
