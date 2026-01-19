
import React, { useState } from 'react';
import { PatientEntry, MedicalTemplate } from '../types';

interface MedicalFormProps {
  template: MedicalTemplate;
  onSubmit: (values: Record<string, any>) => void;
  indications: string[];
  doctors: string[];
}

const MedicalForm: React.FC<MedicalFormProps> = ({ template, onSubmit, indications, doctors }) => {
  const [formValues, setFormValues] = useState<Record<string, any>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formValues);
    setFormValues({});
  };

  const handleFieldChange = (fieldId: string, value: any) => {
    setFormValues(prev => ({ ...prev, [fieldId]: value }));
  };

  const renderInputField = (field: typeof template.inputFields[0]) => {
    const isIndicationField = field.label.toLowerCase().includes('chỉ định');
    const isDoctorField = field.label.toLowerCase().includes('bác sĩ');

    if (isIndicationField || isDoctorField) {
      const listId = isIndicationField ? 'indications-list' : 'doctors-list';
      const options = isIndicationField ? indications : doctors;
      return (
        <>
          <input
            list={listId}
            type="text"
            placeholder="..."
            value={formValues[field.id] || ''}
            onChange={(e) => handleFieldChange(field.id, e.target.value)}
            className="w-full p-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
          <datalist id={listId}>
            {options.map((opt, i) => <option key={i} value={opt} />)}
          </datalist>
        </>
      );
    }

    if (field.type === 'gender') {
      return (
        <div className="flex gap-3">
          {['Nam', 'Nữ'].map(g => (
            <button type="button" onClick={() => handleFieldChange(field.id, g)} className={`flex-1 py-2.5 rounded-lg border font-medium transition-all ${formValues[field.id] === g ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-200'}`}>{g}</button>
          ))}
        </div>
      );
    }

    return (
      <input
        type={field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : 'text'}
        placeholder="..."
        value={formValues[field.id] || ''}
        onChange={(e) => handleFieldChange(field.id, e.target.value)}
        className="w-full p-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        required
      />
    );
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
      <h4 className="text-lg font-bold text-blue-900 mb-6">{template.name}</h4>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {template.inputFields.map((field) => (
            <div key={field.id} className={field.type === 'text' && field.label.length > 15 ? 'md:col-span-2' : ''}>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">{field.label}</label>
              {renderInputField(field)}
            </div>
          ))}
        </div>

        <div className="pt-4">
          <button type="submit" className="w-full py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-black shadow-lg transition-all active:scale-[0.98]">LƯU VÀ PHÂN LOẠI</button>
        </div>
      </form>
    </div>
  );
};

export default MedicalForm;
