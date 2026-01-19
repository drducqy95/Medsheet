
import { WorkbookState, SheetRow } from '../types';

export const convertToCSV = (rows: SheetRow[]): string => {
    if (rows.length === 0) return "";
    const headers = Object.keys(rows[0]);
    const csvRows = [
        headers.join(","),
        ...rows.map(row => headers.map(h => `"${row[h] || ''}"`).join(","))
    ];
    return csvRows.join("\n");
};

/**
 * Tạo file Excel XML (SpreadsheetML) hỗ trợ nhiều sheet
 */
export const generateExcelXML = (workbook: WorkbookState): string => {
    const sheetNames = Object.keys(workbook);

    let xml = `<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:html="http://www.w3.org/TR/REC-html40">
 <DocumentProperties xmlns="urn:schemas-microsoft-com:office:office">
  <Author>MedSheet Pro</Author>
  <Created>${new Date().toISOString()}</Created>
 </DocumentProperties>
 <Styles>
  <Style ss:ID="Default" ss:Name="Normal">
   <Alignment ss:Vertical="Bottom"/>
   <Borders/>
   <Font ss:FontName="Calibri" x:Family="Swiss" ss:Size="11" ss:Color="#000000"/>
   <Interior/>
   <NumberFormat/>
   <Protection/>
  </Style>
  <Style ss:ID="Header">
   <Font ss:FontName="Calibri" x:Family="Swiss" ss:Size="11" ss:Color="#FFFFFF" ss:Bold="1"/>
   <Interior ss:Color="#1E3A8A" ss:Pattern="Solid"/>
  </Style>
 </Styles>`;

    sheetNames.forEach(name => {
        const sheet = workbook[name];
        const rows = sheet.rows;
        if (rows.length === 0) return;

        const headers = Object.keys(rows[0]);

        xml += `\n <Worksheet ss:Name="${name.replace(/[\[\]\*\?\/\\]/g, '')}">
  <Table>
   <Row ss:StyleID="Header">`;

        headers.forEach(h => {
            xml += `\n    <Cell><Data ss:Type="String">${h}</Data></Cell>`;
        });

        xml += `\n   </Row>`;

        rows.forEach(row => {
            xml += `\n   <Row>`;
            headers.forEach(h => {
                const value = row[h];
                const type = typeof value === 'number' ? 'Number' : 'String';
                xml += `\n    <Cell><Data ss:Type="${type}">${value === undefined || value === null ? '' : value}</Data></Cell>`;
            });
            xml += `\n   </Row>`;
        });

        xml += `\n  </Table>
 </Worksheet>`;
    });

    xml += `\n</Workbook>`;
    return xml;
};
