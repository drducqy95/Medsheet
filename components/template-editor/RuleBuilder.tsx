
import React from 'react';
import { MappingRule, InputField, SheetDefinition } from '../../types';

interface RuleBuilderProps {
    rules: MappingRule[];
    fields: InputField[];
    sheets: SheetDefinition[];
    onAddRule: (rule: MappingRule) => void;
    onRemoveRule: (id: string) => void;
}

const RuleBuilder: React.FC<RuleBuilderProps> = ({ rules, fields, sheets, onAddRule, onRemoveRule }) => {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-6">
            <div className="flex items-center gap-2 border-b pb-4">
                <div className="w-8 h-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-bold">3</div>
                <h3 className="font-bold text-slate-700">Cài đặt nguyên tắc phân lọc (Auto-Logic)</h3>
            </div>

            <div className="p-5 bg-orange-50 border border-orange-100 rounded-xl space-y-4">
                <div className="flex gap-2 items-start text-orange-800 bg-orange-100/50 p-3 rounded-lg">
                    <svg className="w-5 h-5 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    <p className="text-sm">Thiết lập: Nếu trường <b>[Chỉ định]</b> bằng <b>[Giá trị]</b> thì tự động điền vào <b>[Danh sách Sheet]</b></p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    <select className="p-2.5 border border-orange-200 rounded-lg text-sm bg-white outline-none focus:ring-2 focus:ring-orange-500" id="rule-trigger-field">
                        <option value="">Chọn trường...</option>
                        {fields.map(f => <option key={f.id} value={f.id}>{f.label}</option>)}
                    </select>
                    <input placeholder="Giá trị kích hoạt (VD: Siêu âm gan)..." className="p-2.5 border border-orange-200 rounded-lg text-sm bg-white outline-none focus:ring-2 focus:ring-orange-500" id="rule-trigger-val" />
                    <div className="col-span-1 md:col-span-2 flex gap-2">
                        <button
                            className="flex-1 py-2.5 bg-orange-600 text-white rounded-lg text-sm font-bold hover:bg-orange-700 shadow-sm transition-all active:scale-[0.98]"
                            onClick={() => {
                                const fid = (document.getElementById('rule-trigger-field') as HTMLSelectElement).value;
                                const fval = (document.getElementById('rule-trigger-val') as HTMLInputElement).value;
                                if (!fid || !fval) return alert("Vui lòng chọn trường và nhập giá trị");

                                // Demo logic: auto-map all sheets. In real app, user should select target sheets.
                                // For simplicity in this refactor, we keep original behavior but it should be improved later.
                                onAddRule({
                                    id: Date.now().toString(),
                                    triggerFieldId: fid,
                                    triggerValue: fval,
                                    targetSheetIds: sheets.map(s => s.id)
                                });

                                // Clear input
                                (document.getElementById('rule-trigger-val') as HTMLInputElement).value = '';
                            }}
                        >
                            + Tạo quy tắc
                        </button>
                    </div>
                </div>

                <div className="space-y-2 max-h-60 overflow-y-auto custom-scrollbar">
                    {rules.length === 0 && <p className="text-xs text-center text-orange-400 italic py-2">Chưa có quy tắc nào.</p>}
                    {rules.map(r => (
                        <div key={r.id} className="flex items-center justify-between p-3 bg-white rounded-lg border border-orange-100 shadow-sm text-sm group hover:border-orange-300 transition-all">
                            <span className="text-slate-700">
                                Nếu <b>{fields.find(f => f.id === r.triggerFieldId)?.label}</b> là <b className="text-orange-600">"{r.triggerValue}"</b>
                                <span className="mx-2 text-slate-400">→</span>
                                Gửi tới <span className="bg-green-100 text-green-700 px-1.5 py-0.5 rounded text-xs font-bold">{r.targetSheetIds.length} sheet</span>
                            </span>
                            <button onClick={() => onRemoveRule(r.id)} className="text-slate-400 hover:text-red-500 p-1 rounded hover:bg-red-50 transition-colors">✕</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RuleBuilder;
