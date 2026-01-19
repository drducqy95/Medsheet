
import { PatientEntry, WorkbookState, SheetRow, MedicalTemplate } from '../types';

// Helper: Xử lý sheet tổng hợp
const distributeToSummarySheet = (
  entry: PatientEntry,
  workbook: WorkbookState,
  template: MedicalTemplate
): WorkbookState => {
  const summarySheetDef = template.sheets.find(s => s.name === 'Danh sách tổng hợp');
  if (!summarySheetDef) return workbook;

  const currentSheet = workbook[summarySheetDef.name] || { name: summarySheetDef.name, rows: [] };

  const stt = currentSheet.rows.length + 1;
  const newRow: SheetRow = { stt };

  summarySheetDef.columns.forEach(col => {
    newRow[col.headerName] = entry.values[col.sourceFieldId];
  });

  // Return updated workbook copy
  return {
    ...workbook,
    [summarySheetDef.name]: {
      ...currentSheet,
      rows: [...currentSheet.rows, newRow]
    }
  };
};

// Helper: Tìm các sheet ID mục tiêu dựa trên Rules (Unchanged)
const findTargetSheetIds = (entry: PatientEntry, template: MedicalTemplate): string[] => {
  const targetIds: string[] = [];

  template.rules.forEach(rule => {
    const triggerValue = entry.values[rule.triggerFieldId];
    if (triggerValue === rule.triggerValue) {
      targetIds.push(...rule.targetSheetIds);

      if (rule.genderRules) {
        const genderField = template.inputFields.find(f => f.type === 'gender');
        const gender = genderField ? entry.values[genderField.id] : '';
        if (gender === 'Nam') targetIds.push(...rule.genderRules.Nam);
        if (gender === 'Nữ') targetIds.push(...rule.genderRules.Nữ);
      }
    }
  });

  return targetIds;
};

// Helper: Xử lý trường hợp không khớp rule (Fallback)
const handleFallbackSheet = (
  entry: PatientEntry,
  workbook: WorkbookState,
  template: MedicalTemplate
): WorkbookState => {
  const indicationField = template.inputFields.find(f => f.label.toLowerCase().includes('chỉ định')) || template.inputFields[0];
  const indicationValue = entry.values[indicationField.id];

  if (!indicationValue) return workbook;

  const existingSheetDef = template.sheets.find(s => s.name === indicationValue);
  if (existingSheetDef) {
    // Nếu có existing sheet def, sẽ được xử lý ở bước sau (return workbook as is, logic chính sẽ call findTargetSheetIds lại hoặc add ID)
    // Tuy nhiên logic cũ trả về string[]. Ở đây ta cần sửa lại logic chính một chút để xử lý fallback tốt hơn.
    // Để giữ logic đơn giản, ta sẽ move việc check existing sheet ra ngoài.
    // Nhưng function này trước đây vừa trả về ID vừa mutate workbook. Giờ ta sẽ chỉ mutate (immutably).
    return workbook; // Should be handled by main logic via IDs
  }

  // Dynamic sheet creation
  const sheetName = String(indicationValue);
  const currentSheet = workbook[sheetName] || { name: sheetName, rows: [] };

  const stt = currentSheet.rows.length + 1;
  const newRow: SheetRow = { stt };
  template.inputFields.forEach(f => {
    newRow[f.label] = entry.values[f.id];
  });

  return {
    ...workbook,
    [sheetName]: {
      ...currentSheet,
      rows: [...currentSheet.rows, newRow]
    }
  };
};

// Main Function
export const distributeToSheets = (
  entry: PatientEntry,
  currentWorkbook: WorkbookState,
  template: MedicalTemplate
): WorkbookState => {
  // Start with a shallow copy is NOT enough for nested objects if we mutate them.
  // We will build newWorkbook step by step immutably.
  let newWorkbook = { ...currentWorkbook };

  // 1. Phân phối vào Summary Sheet
  newWorkbook = distributeToSummarySheet(entry, newWorkbook, template);

  // 2. Tìm Target Sheets
  let targetSheetIds = findTargetSheetIds(entry, template);

  // 3. Fallback nếu không có rule khớp
  if (targetSheetIds.length === 0) {
    const indicationField = template.inputFields.find(f => f.label.toLowerCase().includes('chỉ định')) || template.inputFields[0];
    const indicationValue = entry.values[indicationField.id];

    if (indicationValue) {
      const existingSheetDef = template.sheets.find(s => s.name === indicationValue);
      if (existingSheetDef) {
        targetSheetIds.push(existingSheetDef.id);
      } else {
        // Handle dynamic sheet creation immutably
        newWorkbook = handleFallbackSheet(entry, newWorkbook, template);
      }
    }
  }

  // 4. Phân phối vào các Defined Sheets
  targetSheetIds.forEach(id => {
    const sheetDef = template.sheets.find(s => s.id === id);
    if (!sheetDef) return;

    const currentSheet = newWorkbook[sheetDef.name] || { name: sheetDef.name, rows: [] };
    const stt = currentSheet.rows.length + 1;
    const newRow: SheetRow = { stt };

    sheetDef.columns.forEach(col => {
      if (col.headerName === 'Chẩn đoán') {
        newRow[col.headerName] = `${sheetDef.name} bình thường`;
      } else {
        newRow[col.headerName] = entry.values[col.sourceFieldId];
      }
    });

    // Immutable update for this sheet
    newWorkbook = {
      ...newWorkbook,
      [sheetDef.name]: {
        ...currentSheet,
        rows: [...currentSheet.rows, newRow]
      }
    };
  });

  return newWorkbook;
};
