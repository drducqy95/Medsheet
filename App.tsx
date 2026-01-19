
import React, { useState } from 'react';
import MedicalForm from './components/MedicalForm';
import Workbook from './components/Workbook';
import TemplateEditor from './components/TemplateEditor';
import DataListView from './components/DataListView';
import { MedicalTemplate, AppView } from './types';
import { useMedicalData } from './hooks/useMedicalData';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('DASHBOARD');
  const [selectedTemplate, setSelectedTemplate] = useState<MedicalTemplate | null>(null);

  const {
    templates,
    allEntries,
    workbook,
    indications,
    doctors,
    addEntry,
    addTemplate,
    resetWorkbook
  } = useMedicalData();

  const handleNewEntry = (values: Record<string, any>) => {
    if (!selectedTemplate) return;
    addEntry(values, selectedTemplate);
  };

  const handleSelectTemplate = (template: MedicalTemplate) => {
    setSelectedTemplate(template);
    resetWorkbook();
    setView('ENTRY');
  };

  const handleSaveNewTemplate = (newTemplate: MedicalTemplate) => {
    addTemplate(newTemplate);
    setView('DASHBOARD');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-blue-900 text-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView('DASHBOARD')}>
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-blue-900" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 000 2h6a1 1 0 100-2H7z" clipRule="evenodd" /></svg>
            </div>
            <h1 className="text-lg font-bold">MedSheet Pro</h1>
          </div>

          <nav className="flex gap-2">
            <button onClick={() => setView('DASHBOARD')} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${view === 'DASHBOARD' ? 'bg-blue-800' : 'hover:bg-blue-800/50'}`}>Trang chủ</button>
            <button onClick={() => setView('DATALIST')} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${view === 'DATALIST' ? 'bg-blue-800' : 'hover:bg-blue-800/50'}`}>Xem danh sách</button>
            <button onClick={() => setView('SETUP')} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${view === 'SETUP' ? 'bg-blue-800' : 'hover:bg-blue-800/50'}`}>Thiết lập</button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        {view === 'DASHBOARD' && (
          <div className="max-w-4xl mx-auto">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold text-slate-800 mb-2">Xin chào!</h2>
              <p className="text-slate-600">Chọn một mẫu nhập liệu có sẵn hoặc tạo quy tắc mới để bắt đầu.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {templates.map(tpl => (
                <div key={tpl.id} onClick={() => handleSelectTemplate(tpl)} className="group bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/10 transition-all cursor-pointer relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -mr-12 -mt-12 group-hover:bg-blue-100 transition-colors"></div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">{tpl.name}</h3>
                  <p className="text-sm text-slate-500 mb-4 line-clamp-2">{tpl.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-2 py-1 bg-blue-50 text-blue-600 text-[10px] font-semibold rounded uppercase tracking-wider">{tpl.inputFields?.length || 0} trường</span>
                    <span className="px-2 py-1 bg-green-50 text-green-600 text-[10px] font-semibold rounded uppercase tracking-wider">{tpl.sheets?.length || 0} sheet</span>
                    <span className="px-2 py-1 bg-orange-50 text-orange-600 text-[10px] font-semibold rounded uppercase tracking-wider">{tpl.rules?.length || 0} quy tắc</span>
                  </div>
                  <div className="flex items-center text-blue-600 text-sm font-bold group-hover:translate-x-1 transition-transform">Bắt đầu nhập liệu <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg></div>
                </div>
              ))}
              <div onClick={() => setView('SETUP')} className="bg-slate-50 p-6 rounded-2xl border-2 border-dashed border-slate-300 hover:border-blue-400 hover:bg-white transition-all cursor-pointer flex flex-col items-center justify-center text-center group">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-3 group-hover:scale-110 transition-transform"><svg className="w-6 h-6 text-slate-400 group-hover:text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg></div>
                <h3 className="text-lg font-bold text-slate-700">Tạo mẫu mới</h3>
                <p className="text-sm text-slate-500">Thiết lập quy trình nhập liệu riêng của bạn.</p>
              </div>
            </div>
          </div>
        )}

        {view === 'SETUP' && <TemplateEditor onSave={handleSaveNewTemplate} onCancel={() => setView('DASHBOARD')} />}

        {view === 'DATALIST' && <DataListView entries={allEntries} templates={templates} onBack={() => setView('DASHBOARD')} />}

        {view === 'ENTRY' && selectedTemplate && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
            <div className="xl:col-span-5 flex flex-col gap-6">
              <button onClick={() => setView('DASHBOARD')} className="flex items-center text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors w-fit"><svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>Quay lại</button>
              <MedicalForm
                template={selectedTemplate}
                onSubmit={handleNewEntry}
                indications={indications}
                doctors={doctors}
              />
            </div>
            <div className="xl:col-span-7"><Workbook workbook={workbook} /></div>
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-slate-500 text-sm">
          <p>MedSheet by DrDucQy</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
