
import { MedicalTemplate } from './types';

export const STORAGE_KEYS = {
  TEMPLATES: 'medsheet_templates',
  ENTRIES: 'medsheet_entries',
  INDICATIONS: 'medsheet_indications',
  DOCTORS: 'medsheet_doctors'
};

// Cấu hình cột chuẩn cho các sheet siêu âm
const STANDARD_ULTRASOUND_COLUMNS = [
  { headerName: 'Họ tên', sourceFieldId: 'f-name' },
  { headerName: 'Tuổi', sourceFieldId: 'f-age' },
  { headerName: 'Chẩn đoán', sourceFieldId: 'f-diag' },
  { headerName: 'Ngày', sourceFieldId: 'f-date' },
  { headerName: 'Bác sĩ', sourceFieldId: 'f-doc' }
];

// Cấu hình cột cho sheet tổng hợp
const SUMMARY_SHEET_COLUMNS = [
  { headerName: 'Họ tên', sourceFieldId: 'f-name' },
  { headerName: 'Tuổi', sourceFieldId: 'f-age' },
  { headerName: 'Giới tính', sourceFieldId: 'f-gender' },
  { headerName: 'Chỉ định', sourceFieldId: 'f-ind' },
  { headerName: 'Chẩn đoán', sourceFieldId: 'f-diag' },
  { headerName: 'Ngày thực hiện', sourceFieldId: 'f-date' },
  { headerName: 'Bác sĩ', sourceFieldId: 'f-doc' }
];

export const DEFAULT_TEMPLATES: MedicalTemplate[] = [
  {
    id: 't-ultrasound',
    name: 'Siêu âm Tổng quát',
    description: 'Mẫu chuẩn tự động phân loại siêu âm bụng, tuyến giáp, và các loại khác.',
    inputFields: [
      { id: 'f-name', label: 'Họ tên bệnh nhân', type: 'text' },
      { id: 'f-gender', label: 'Giới tính', type: 'gender' },
      { id: 'f-age', label: 'Tuổi', type: 'number' },
      { id: 'f-ind', label: 'Chỉ định', type: 'text' },
      { id: 'f-date', label: 'Ngày thực hiện', type: 'date' },
      { id: 'f-diag', label: 'Chẩn đoán', type: 'text' },
      { id: 'f-doc', label: 'Bác sĩ siêu âm', type: 'text' },
    ],
    sheets: [
      { id: 's-summary', name: 'Danh sách tổng hợp', columns: SUMMARY_SHEET_COLUMNS },
      { id: 's-gan', name: 'Siêu âm Gan', columns: STANDARD_ULTRASOUND_COLUMNS },
      { id: 's-duongmat', name: 'Siêu âm Đường mật', columns: STANDARD_ULTRASOUND_COLUMNS },
      { id: 's-lach', name: 'Siêu âm Lách', columns: STANDARD_ULTRASOUND_COLUMNS },
      { id: 's-tuy', name: 'Siêu âm Tụy', columns: STANDARD_ULTRASOUND_COLUMNS },
      { id: 's-than', name: 'Siêu âm Thận', columns: STANDARD_ULTRASOUND_COLUMNS },
      { id: 's-bangquang', name: 'Siêu âm Bàng quang', columns: STANDARD_ULTRASOUND_COLUMNS },
      { id: 's-tuyenliet', name: 'Siêu âm Tiền liệt tuyến', columns: STANDARD_ULTRASOUND_COLUMNS },
      { id: 's-tucung', name: 'Siêu âm tử cung', columns: STANDARD_ULTRASOUND_COLUMNS },
      { id: 's-buongtrung', name: 'Siêu âm buồng trứng', columns: STANDARD_ULTRASOUND_COLUMNS }
    ],
    rules: [
      {
        id: 'r-1',
        triggerFieldId: 'f-ind',
        triggerValue: 'Siêu âm ổ bụng tổng quát',
        targetSheetIds: [
          's-gan',
          's-duongmat',
          's-lach',
          's-tuy',
          's-than',
          's-bangquang'
        ],
        genderRules: {
          Nam: ['s-tuyenliet'],
          Nữ: ['s-tucung', 's-buongtrung']
        }
      }
    ]
  }
];
