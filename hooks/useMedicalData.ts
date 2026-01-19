
import { useState, useEffect } from 'react';
import { PatientEntry, WorkbookState, MedicalTemplate } from '../types';
import { distributeToSheets } from '../utils/logic';
import { DEFAULT_TEMPLATES } from '../constants';
import { storage } from '../services/storage';

export const useMedicalData = () => {
    const [templates, setTemplates] = useState<MedicalTemplate[]>([]);
    const [allEntries, setAllEntries] = useState<PatientEntry[]>([]);
    const [workbook, setWorkbook] = useState<WorkbookState>({});

    // Autocomplete suggestions
    const [indications, setIndications] = useState<string[]>([]);
    const [doctors, setDoctors] = useState<string[]>([]);

    // Load initial data
    useEffect(() => {
        // Templates
        const savedTemplates = storage.getTemplates();
        if (savedTemplates.length > 0) {
            setTemplates(savedTemplates);
        } else {
            setTemplates(DEFAULT_TEMPLATES);
            storage.saveTemplates(DEFAULT_TEMPLATES);
        }

        // Entries
        setAllEntries(storage.getEntries());

        // Suggestions
        setIndications(storage.getIndications());
        setDoctors(storage.getDoctors());
    }, []);

    const addEntry = (values: Record<string, any>, template: MedicalTemplate) => {
        const newEntry: PatientEntry = {
            id: crypto.randomUUID(),
            templateId: template.id,
            values
        };

        // Update Entries
        const updatedEntries = [...allEntries, newEntry];
        setAllEntries(updatedEntries);
        storage.saveEntries(updatedEntries);

        // Update Suggestions
        updateSuggestions(values, template);

        // Update local Workbook state
        setWorkbook(prev => distributeToSheets(newEntry, prev, template));
    };

    const updateSuggestions = (values: Record<string, any>, template: MedicalTemplate) => {
        const indicationField = template.inputFields.find(f => f.label.toLowerCase().includes('chỉ định'));
        const doctorField = template.inputFields.find(f => f.label.toLowerCase().includes('bác sĩ'));

        let newIndications = [...indications];
        let newDoctors = [...doctors];
        let hasChanges = false;

        if (indicationField && values[indicationField.id] && !indications.includes(values[indicationField.id])) {
            newIndications.push(values[indicationField.id]);
            setIndications(newIndications);
            storage.saveIndications(newIndications);
            hasChanges = true;
        }

        if (doctorField && values[doctorField.id] && !doctors.includes(values[doctorField.id])) {
            newDoctors.push(values[doctorField.id]);
            setDoctors(newDoctors);
            storage.saveDoctors(newDoctors);
            hasChanges = true;
        }
    };

    const addTemplate = (newTemplate: MedicalTemplate) => {
        const updated = [...templates, newTemplate];
        setTemplates(updated);
        storage.saveTemplates(updated);
    };

    const resetWorkbook = () => setWorkbook({});

    return {
        templates,
        allEntries,
        workbook,
        indications,
        doctors,
        addEntry,
        addTemplate,
        resetWorkbook,
        setWorkbook // Export for manual overrides if needed
    };
};
