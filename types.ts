
export type Gender = 'Nam' | 'Nữ';
export type FieldType = 'text' | 'number' | 'date' | 'select' | 'gender';

export interface InputField {
  id: string;
  label: string;
  type: FieldType;
  options?: string[]; // Cho loại 'select'
}

export interface SheetColumnMapping {
  headerName: string;
  sourceFieldId: string; // ID của trường nhập liệu
}

export interface SheetDefinition {
  id: string;
  name: string;
  columns: SheetColumnMapping[];
}

export interface MappingRule {
  id: string;
  triggerFieldId: string; // Thường là trường "Chỉ định"
  triggerValue: string;
  targetSheetIds: string[];
  genderRules?: {
    Nam: string[]; // Sheet IDs
    Nữ: string[]; // Sheet IDs
  };
}

export interface MedicalTemplate {
  id: string;
  name: string;
  description: string;
  inputFields: InputField[];
  sheets: SheetDefinition[];
  rules: MappingRule[];
}

export interface PatientEntry {
  id: string;
  templateId: string; // ID của mẫu đã được sử dụng
  values: Record<string, any>; // Lưu dữ liệu theo ID của InputField
}

export interface SheetRow {
  stt: number;
  [columnName: string]: any;
}

export interface MedicalSheet {
  name: string;
  rows: SheetRow[];
}

export interface WorkbookState {
  [sheetName: string]: MedicalSheet;
}

export type AppView = 'DASHBOARD' | 'ENTRY' | 'SETUP' | 'DATALIST';
