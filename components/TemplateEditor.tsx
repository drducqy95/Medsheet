
import React, { useState } from 'react';
import { MedicalTemplate, InputField, SheetDefinition, MappingRule, FieldType } from '../types';
import FieldEditor from './template-editor/FieldEditor';
import SheetManager from './template-editor/SheetManager';
import RuleBuilder from './template-editor/RuleBuilder';

interface TemplateEditorProps {
  onSave: (template: MedicalTemplate) => void;
  onCancel: () => void;
}

const TemplateEditor: React.FC<TemplateEditorProps> = ({ onSave, onCancel }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const [fields, setFields] = useState<InputField[]>([
    { id: 'f1', label: 'Họ tên', type: 'text' },
    { id: 'f2', label: 'Giới tính', type: 'gender' },
    { id: 'f3', label: 'Chỉ định', type: 'text' }
  ]);

  const [sheets, setSheets] = useState<SheetDefinition[]>([]);
  const [rules, setRules] = useState<MappingRule[]>([]);

  // ---- Field Handlers ----
  const handleAddField = (label: string, type: FieldType) => {
    setFields([...fields, { id: `f-${Date.now()}`, label, type }]);
  };

  const handleRemoveField = (id: string) => setFields(fields.filter(f => f.id !== id));

  // ---- Sheet Handlers ----
  const handleAddSheet = (name: string) => {
    setSheets([...sheets, { id: `s-${Date.now()}`, name, columns: [] }]);
  };

  const handleRemoveSheet = (id: string) => setSheets(sheets.filter(s => s.id !== id));

  const handleAddColumnToSheet = (sheetId: string, sourceFieldId: string) => {
    const field = fields.find(f => f.id === sourceFieldId);
    if (!field) return;
    setSheets(sheets.map(s => s.id === sheetId ? {
      ...s,
      columns: [...s.columns, { headerName: field.label, sourceFieldId }]
    } : s));
  };

  // ---- Rule Handlers ----
  const handleAddRule = (rule: MappingRule) => {
    setRules([...rules, rule]);
  };

  const handleRemoveRule = (id: string) => {
    setRules(rules.filter(r => r.id !== id));
  };

  // ---- Main Save ----
  const handleSave = () => {
    if (!name) return alert("Vui lòng nhập tên mẫu");
    onSave({
      id: crypto.randomUUID(),
      name,
      description,
      inputFields: fields,
      sheets,
      rules
    });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-20">
      <div className="flex items-center justify-between bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex-1 space-y-4">
          <h2 className="text-2xl font-bold text-slate-800">Thiết lập quy trình nhập liệu</h2>
          <div className="grid grid-cols-2 gap-4">
            <input
              placeholder="Tên mẫu (Dùng làm tên file Excel)"
              value={name} onChange={e => setName(e.target.value)}
              className="p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              placeholder="Mô tả mẫu"
              value={description} onChange={e => setDescription(e.target.value)}
              className="p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <FieldEditor
          fields={fields}
          onAddField={handleAddField}
          onRemoveField={handleRemoveField}
        />
        <SheetManager
          sheets={sheets}
          fields={fields}
          onAddSheet={handleAddSheet}
          onRemoveSheet={handleRemoveSheet}
          onAddColumn={handleAddColumnToSheet}
        />
      </div>

      <RuleBuilder
        rules={rules}
        fields={fields}
        sheets={sheets}
        onAddRule={handleAddRule}
        onRemoveRule={handleRemoveRule}
      />

      <div className="flex gap-4">
        <button onClick={handleSave} className="flex-1 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 shadow-xl transition-all">LƯU QUY TRÌNH</button>
        <button onClick={onCancel} className="px-10 py-4 bg-slate-200 text-slate-700 font-bold rounded-2xl hover:bg-slate-300 transition-all">HỦY</button>
      </div>
    </div>
  );
};

export default TemplateEditor;
