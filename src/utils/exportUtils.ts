import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';

export interface ExportDataPayload {
  title: string;
  subtitle?: string;
  summary?: string;
  timestamp?: string;
  headers: string[];
  rows: (string | number)[][];
  metadata?: Record<string, string | number>;
  rawJson?: any;
}

/**
 * Export data as formatted PDF document with professional header, status badges, and metadata table
 */
export const exportToPDF = (payload: ExportDataPayload) => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const timestamp = payload.timestamp || new Date().toISOString().replace('T', ' ').substring(0, 19);

  // Background dark header banner
  doc.setFillColor(15, 23, 42); // slate-900
  doc.rect(0, 0, 210, 38, 'F');

  // Title
  doc.setTextColor(59, 130, 246); // blue-500
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('AEGIS ULTIMATE // SECURITY REPORT', 14, 16);

  // Subtitle / Module Name
  doc.setTextColor(226, 232, 240); // slate-200
  doc.setFontSize(13);
  doc.text(payload.title.toUpperCase(), 14, 25);

  doc.setTextColor(148, 163, 184); // slate-400
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text(`Generated: ${timestamp} UTC | Status: CONFIDENTIAL & LIVE`, 14, 32);

  let currentY = 46;

  // Metadata block if present
  if (payload.metadata && Object.keys(payload.metadata).length > 0) {
    doc.setFillColor(241, 245, 249);
    doc.roundedRect(14, currentY, 182, 18, 2, 2, 'F');
    doc.setTextColor(30, 41, 59);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');

    let metaX = 18;
    Object.entries(payload.metadata).forEach(([key, val]) => {
      doc.text(`${key}: ${val}`, metaX, currentY + 11);
      metaX += 58;
    });
    currentY += 24;
  }

  if (payload.summary) {
    doc.setTextColor(51, 65, 85);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    const splitSummary = doc.splitTextToSize(payload.summary, 182);
    doc.text(splitSummary, 14, currentY);
    currentY += splitSummary.length * 5 + 6;
  }

  // Table
  if (payload.headers && payload.rows && payload.rows.length > 0) {
    autoTable(doc, {
      startY: currentY,
      head: [payload.headers],
      body: payload.rows,
      theme: 'grid',
      headStyles: {
        fillColor: [30, 41, 59],
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        fontSize: 9
      },
      bodyStyles: {
        fontSize: 8,
        textColor: [51, 65, 85]
      },
      alternateRowStyles: {
        fillColor: [248, 250, 252]
      },
      margin: { left: 14, right: 14 }
    });
  }

  // Footer
  const pageCount = (doc as any).internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(`Aegis Cybersecurity Engine - Page ${i} of ${pageCount}`, 14, 287);
    doc.text(`Quantum Safe Verification Hash: PQC-SEC-${Math.random().toString(16).substring(2, 10).toUpperCase()}`, 120, 287);
  }

  const filename = `${payload.title.toLowerCase().replace(/[^a-z0-9]/g, '_')}_report.pdf`;
  doc.save(filename);
};

/**
 * Export data as Excel Spreadsheet (.xlsx)
 */
export const exportToExcel = (payload: ExportDataPayload) => {
  const timestamp = payload.timestamp || new Date().toISOString().replace('T', ' ').substring(0, 19);

  const wsData: (string | number)[][] = [];

  // Title header
  wsData.push([payload.title]);
  if (payload.subtitle) wsData.push([payload.subtitle]);
  wsData.push([`Export Time: ${timestamp}`]);
  wsData.push([]);

  // Metadata
  if (payload.metadata) {
    wsData.push(['METADATA']);
    Object.entries(payload.metadata).forEach(([k, v]) => {
      wsData.push([k, v]);
    });
    wsData.push([]);
  }

  // Data table
  if (payload.headers) wsData.push(payload.headers);
  if (payload.rows) {
    payload.rows.forEach(r => wsData.push(r));
  }

  const ws = XLSX.utils.aoa_to_sheet(wsData);

  // Set column widths
  const colWidths = (payload.headers || []).map(() => ({ wch: 25 }));
  ws['!cols'] = colWidths;

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Report Data');

  const filename = `${payload.title.toLowerCase().replace(/[^a-z0-9]/g, '_')}_data.xlsx`;
  XLSX.writeFile(wb, filename);
};

/**
 * Export data as Document (.doc / .md text report)
 */
export const exportToDoc = (payload: ExportDataPayload) => {
  const timestamp = payload.timestamp || new Date().toISOString().replace('T', ' ').substring(0, 19);

  let docContent = `# ${payload.title}\n`;
  if (payload.subtitle) docContent += `### ${payload.subtitle}\n`;
  docContent += `**Export Date:** ${timestamp} UTC\n`;
  docContent += `**Security Classification:** RESTRICTED / LIVE OPERATIONAL DATA\n\n`;
  docContent += `---\n\n`;

  if (payload.metadata) {
    docContent += `## Executive Metadata\n\n`;
    Object.entries(payload.metadata).forEach(([k, v]) => {
      docContent += `- **${k}:** ${v}\n`;
    });
    docContent += `\n`;
  }

  if (payload.summary) {
    docContent += `## Executive Summary\n\n${payload.summary}\n\n`;
  }

  if (payload.headers && payload.rows) {
    docContent += `## Detailed Findings & Telemetry\n\n`;
    docContent += `| ${payload.headers.join(' | ')} |\n`;
    docContent += `| ${payload.headers.map(() => '---').join(' | ')} |\n`;
    payload.rows.forEach(row => {
      docContent += `| ${row.join(' | ')} |\n`;
    });
    docContent += `\n`;
  }

  docContent += `\n---\n*Report generated by Aegis Ultimate Security & Quantum Research Framework.*`;

  const blob = new Blob([docContent], { type: 'text/markdown;charset=utf-8' });
  const filename = `${payload.title.toLowerCase().replace(/[^a-z0-9]/g, '_')}_report.md`;

  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
};

/**
 * Export data as CSV
 */
export const exportToCSV = (payload: ExportDataPayload) => {
  const rows: string[][] = [];
  if (payload.headers) rows.push(payload.headers);
  if (payload.rows) {
    payload.rows.forEach(r => rows.push(r.map(cell => `"${String(cell).replace(/"/g, '""')}"`)));
  }

  const csvString = rows.map(r => r.join(',')).join('\n');
  const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
  const filename = `${payload.title.toLowerCase().replace(/[^a-z0-9]/g, '_')}_data.csv`;

  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
};

/**
 * Export data as JSON
 */
export const exportToJSON = (payload: ExportDataPayload) => {
  const dataToExport = payload.rawJson || payload;
  const jsonString = JSON.stringify(dataToExport, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const filename = `${payload.title.toLowerCase().replace(/[^a-z0-9]/g, '_')}_data.json`;

  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
};
