
import React, { useState } from 'react';
import { SheetDefinition, InputField } from '../../types';

interface SheetManagerProps {
    sheets: SheetDefinition[];
    fields: InputField[];
    onAddSheet: (name: string) => void;
    onRemoveSheet: (id: string) => void;
    onAddColumn: (sheetId: string, fieldId: string) => void;
}

const SheetManager: React.FC<SheetManagerProps> = ({ sheets, fields, onAddSheet, onRemoveSheet, onAddColumn }) => {
    const [newSheetName, setNewSheetName] = useState('');

    const handleAdd = () => {
        if (!newSheetName) return;
        onAddSheet(newSheetName);
        setNewSheetName('');
    };

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-6">
            <div className="flex items-center gap-2 border-b pb-4">
                <div className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold">2</div>
                <h3 className="font-bold text-slate-700">Danh sách các Sheet</h3>
            </div>

            <div className="flex gap-2">
                <input
                    placeholder="Tên Sheet mới..."
                    value={newSheetName} onChange={e => setNewSheetName(e.target.value)}
                    className="flex-1 p-2 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-green-500"
                />
                <button onClick={handleAdd} className="p-2 bg-green-600 text-white rounded-lg px-4 hover:bg-green-700 transition-colors">+</button>
            </div>

            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1 custom-scrollbar">
                {sheets.map(s => (
                    <div key={s.id} className="p-4 border border-slate-200 rounded-xl space-y-3 bg-slate-50 hover:border-green-300 transition-colors">
                        <div className="flex justify-between items-center">
                            <span className="font-bold text-green-800">{s.name}</span>
                            <button onClick={() => onRemoveSheet(s.id)} className="text-red-400 text-xs hover:text-red-600 hover:underline">Xóa Sheet</button>
                        </div>
                        <div className="space-y-2">
                            <p className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-1">
                                Các cột <span className="bg-slate-200 text-slate-600 px-1.5 rounded-full">{s.columns.length}</span>
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                                {s.columns.map((c, i) => (
                                    <span key={i} className="px-2 py-1 bg-white border border-slate-200 text-slate-600 text-[10px] font-medium rounded shadow-sm">{c.headerName}</span>
                                ))}
                                {s.columns.length === 0 && <span className="text-[10px] text-slate-400 italic">Chưa có cột nào</span>}
                            </div>
                        </div>
                        <div className="pt-2 border-t border-slate-200/50">
                            <select
                                className="w-full p-2 text-xs border border-slate-200 rounded-lg bg-white outline-none focus:border-green-500"
                                onChange={(e) => {
                                    if (e.target.value) onAddColumn(s.id, e.target.value);
                                    e.target.value = "";
                                }}
                            >
                                <option value="">+ Thêm cột từ trường nhập...</option>
                                {fields.map(f => (
                                    <option key={f.id} value={f.id}>{f.label}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                ))}
                {sheets.length === 0 && <p className="text-xs text-center text-slate-400 py-4">Chưa có sheet nào.</p>}
            </div>
        </div>
    );
};

export default SheetManager;
