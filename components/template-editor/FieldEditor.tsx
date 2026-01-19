
import React, { useState } from 'react';
import { InputField, FieldType } from '../../types';

interface FieldEditorProps {
    fields: InputField[];
    onAddField: (name: string, type: FieldType) => void;
    onRemoveField: (id: string) => void;
}

const FieldEditor: React.FC<FieldEditorProps> = ({ fields, onAddField, onRemoveField }) => {
    const [newFieldName, setNewFieldName] = useState('');
    const [newFieldType, setNewFieldType] = useState<FieldType>('text');

    const handleAdd = () => {
        if (!newFieldName) return;
        onAddField(newFieldName, newFieldType);
        setNewFieldName('');
    };

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-6">
            <div className="flex items-center gap-2 border-b pb-4">
                <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold">1</div>
                <h3 className="font-bold text-slate-700">Trường dữ liệu nhập</h3>
            </div>

            <div className="flex gap-2">
                <input
                    placeholder="Tên trường..."
                    value={newFieldName} onChange={e => setNewFieldName(e.target.value)}
                    className="flex-1 p-2 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <select
                    value={newFieldType} onChange={e => setNewFieldType(e.target.value as FieldType)}
                    className="p-2 border rounded-lg text-sm outline-none"
                >
                    <option value="text">Chữ</option>
                    <option value="number">Số</option>
                    <option value="date">Ngày</option>
                    <option value="gender">Giới tính</option>
                </select>
                <button onClick={handleAdd} className="p-2 bg-indigo-600 text-white rounded-lg px-4 hover:bg-indigo-700 transition-colors">+</button>
            </div>

            <div className="space-y-2 max-h-60 overflow-y-auto pr-1 custom-scrollbar">
                {fields.map(f => (
                    <div key={f.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100 hover:border-indigo-200 transition-colors">
                        <span className="text-sm font-medium text-slate-700">{f.label} <span className="text-[10px] text-slate-400 uppercase ml-1 bg-white px-1.5 py-0.5 rounded border">({f.type})</span></span>
                        <button onClick={() => onRemoveField(f.id)} className="text-slate-400 hover:text-red-500 transition-colors">✕</button>
                    </div>
                ))}
                {fields.length === 0 && <p className="text-xs text-center text-slate-400 py-4">Chưa có trường dữ liệu nào.</p>}
            </div>
        </div>
    );
};

export default FieldEditor;
