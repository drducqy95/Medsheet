
import React, { useState } from 'react';
import { PatientEntry, MedicalTemplate, WorkbookState } from '../types';
import { distributeToSheets } from '../utils/logic';
import { generateExcelXML } from '../utils/exportUtils';
import Workbook from './Workbook';

interface DataListViewProps {
  entries: PatientEntry[];
  templates: MedicalTemplate[];
  onBack: () => void;
}

const DataListView: React.FC<DataListViewProps> = ({ entries, templates, onBack }) => {
  const [selectedTemplate, setSelectedTemplate] = useState<MedicalTemplate | null>(null);
  const [workbook, setWorkbook] = useState<WorkbookState>({});

  const handleExportAll = () => {
    if (entries.length === 0) return alert("Không có dữ liệu để xuất.");

    let finalWorkbook: WorkbookState = {};
    entries.forEach(entry => {
      const template = templates.find(t => t.id === entry.templateId);
      if (template) {
        finalWorkbook = distributeToSheets(entry, finalWorkbook, template);
      }
    });

    const xmlContent = generateExcelXML(finalWorkbook);
    const blob = new Blob([xmlContent], { type: 'application/vnd.ms-excel' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Full_Medical_Report_${new Date().getTime()}.xls`;
    link.click();
  };

  const handleViewTemplateData = (template: MedicalTemplate) => {
    const templateEntries = entries.filter(e => e.templateId === template.id);
    let generatedWorkbook: WorkbookState = {};

    templateEntries.forEach(entry => {
      generatedWorkbook = distributeToSheets(entry, generatedWorkbook, template);
    });

    setWorkbook(generatedWorkbook);
    setSelectedTemplate(template);
  };

  // Lọc ra các template có dữ liệu để hiển thị
  const templatesWithData = templates.map(t => {
    const entryCount = entries.filter(e => e.templateId === t.id).length;
    return { ...t, entryCount };
  }).filter(t => t.entryCount > 0);


  if (selectedTemplate) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setSelectedTemplate(null)}
            className="flex items-center text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
            Quay lại danh sách mẫu
          </button>
        </div>
        <h2 className="text-2xl font-bold text-slate-800">Dữ liệu cho mẫu: <span className="text-blue-600">{selectedTemplate.name}</span></h2>
        <Workbook workbook={workbook} />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-wrap gap-4 justify-between items-center mb-6 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Kho Dữ liệu</h2>
          <p className="text-sm text-slate-500">Chọn một mẫu để xem toàn bộ dữ liệu đã nhập cho mẫu đó.</p>
        </div>
        <button
          onClick={handleExportAll}
          className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all flex items-center gap-2"
          disabled={entries.length === 0}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
          Xuất Tất Cả ({entries.length} mục)
        </button>
      </div>

      {templatesWithData.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-slate-200">
          <p className="text-slate-500">Chưa có dữ liệu nào được lưu.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templatesWithData.map(template => (
            <div
              key={template.id}
              onClick={() => handleViewTemplateData(template)}
              className="group bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:border-blue-500 hover:shadow-lg transition-all cursor-pointer"
            >
              <h3 className="text-lg font-bold text-slate-800 mb-2">{template.name}</h3>
              <p className="text-sm text-slate-500 mb-4 h-10 line-clamp-2">{template.description}</p>
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full">
                  {template.entryCount} lượt nhập
                </span>
                <span className="text-blue-600 text-sm font-bold flex items-center group-hover:underline">
                  Xem bảng tính
                  <svg className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DataListView;
