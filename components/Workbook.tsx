
import React, { useState, useEffect } from 'react';
import { WorkbookState, MedicalSheet } from '../types';
import { convertToCSV, generateExcelXML } from '../utils/exportUtils';

interface WorkbookProps {
  workbook: WorkbookState;
}

const formatDate = (dateString: any) => {
  if (typeof dateString === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
    const [year, month, day] = dateString.split('-');
    return `${day}/${month}/${year}`;
  }
  return dateString;
};

const Workbook: React.FC<WorkbookProps> = ({ workbook }) => {
  const sheetNames = Object.keys(workbook);
  const [activeSheet, setActiveSheet] = useState<string | null>(null);

  useEffect(() => {
    // Đồng bộ sheet đang hoạt động khi workbook thay đổi
    if (sheetNames.length > 0 && !sheetNames.includes(activeSheet || '')) {
      setActiveSheet(sheetNames[0]);
    } else if (sheetNames.length === 0) {
      setActiveSheet(null);
    }
  }, [sheetNames, activeSheet]);


  const handleDownloadSheet = (sheetName: string) => {
    const csvContent = convertToCSV(workbook[sheetName].rows);
    const blob = new Blob(["\uFEFF" + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${sheetName}_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const handleDownloadFullExcel = () => {
    const xmlContent = generateExcelXML(workbook);
    const blob = new Blob([xmlContent], { type: 'application/vnd.ms-excel' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Medical_Report_${new Date().getTime()}.xls`;
    link.click();
  };

  if (sheetNames.length === 0) {
    return (
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-20 text-center text-slate-400">
        <p className="text-xl font-bold mb-2">Chưa có dữ liệu</p>
        <p className="text-sm">Vui lòng nhập bệnh nhân để xem kết quả.</p>
      </div>
    );
  }

  const currentSheet = activeSheet ? workbook[activeSheet] : null;
  const headers = currentSheet?.rows[0] ? Object.keys(currentSheet.rows[0]) : [];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col h-full overflow-hidden">
      <div className="p-4 bg-slate-50 border-b flex flex-wrap gap-2 justify-between items-center">
        <h2 className="font-bold text-slate-800 flex items-center gap-2">
          <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20"><path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z" /><path d="M12 2.252A8.001 8.001 0 0117.748 8H12V2.252z" /></svg>
          Bảng tính kết quả
        </h2>
        <div className="flex gap-2">
          <button
            onClick={handleDownloadFullExcel}
            className="text-xs bg-indigo-600 text-white px-3 py-1.5 rounded-lg hover:bg-indigo-700 font-bold flex items-center gap-1 shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
            Xuất Toàn Bộ Excel
          </button>
          <button
            onClick={() => activeSheet && handleDownloadSheet(activeSheet)}
            className="text-xs bg-green-600 text-white px-3 py-1.5 rounded-lg hover:bg-green-700"
          >
            Lưu CSV Sheet này
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50 sticky top-0">
            <tr>
              {headers.map(h => (
                <th key={h} className="px-4 py-3 text-left text-[10px] font-bold text-slate-500 uppercase tracking-widest whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {currentSheet?.rows.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-50">
                {headers.map(h => (
                  <td key={h} className="px-4 py-3 text-sm text-slate-700 whitespace-nowrap">
                    {h.toLowerCase().includes('ngày') ? formatDate(row[h]) : row[h]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-2 flex gap-1 overflow-x-auto bg-slate-100 border-t">
        {sheetNames.map(name => (
          <button
            key={name}
            onClick={() => setActiveSheet(name)}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap ${activeSheet === name ? 'bg-white text-blue-600 shadow-sm border border-blue-200' : 'text-slate-500 hover:bg-slate-200'}`}
          >
            {name} ({workbook[name].rows.length})
          </button>
        ))}
      </div>
    </div>
  );
};

export default Workbook;
