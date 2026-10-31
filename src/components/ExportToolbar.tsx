import { useState } from 'react';
import { Download, FileText, Table, FileCode, FileSpreadsheet, Check, Sparkles } from 'lucide-react';
import { exportToPDF, exportToExcel, exportToDoc, exportToCSV, exportToJSON, ExportDataPayload } from '../utils/exportUtils';

interface ExportToolbarProps {
  payload: ExportDataPayload;
  className?: string;
  buttonLabel?: string;
}

export const ExportToolbar = ({ payload, className = "", buttonLabel = "Export Data" }: ExportToolbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleExport = (type: 'pdf' | 'excel' | 'doc' | 'csv' | 'json') => {
    switch (type) {
      case 'pdf':
        exportToPDF(payload);
        break;
      case 'excel':
        exportToExcel(payload);
        break;
      case 'doc':
        exportToDoc(payload);
        break;
      case 'csv':
        exportToCSV(payload);
        break;
      case 'json':
        exportToJSON(payload);
        break;
    }
    setIsOpen(false);
  };

  const handleCopyMarkdown = () => {
    let mdStr = `# ${payload.title}\n\n`;
    if (payload.summary) mdStr += `${payload.summary}\n\n`;
    if (payload.headers && payload.rows) {
      mdStr += `| ${payload.headers.join(' | ')} |\n`;
      mdStr += `| ${payload.headers.map(() => '---').join(' | ')} |\n`;
      payload.rows.forEach(row => {
        mdStr += `| ${row.join(' | ')} |\n`;
      });
    }
    navigator.clipboard.writeText(mdStr);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`relative inline-block ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs flex items-center gap-2 shadow-md transition-all active:scale-95"
      >
        <Download className="w-4 h-4" />
        <span>{buttonLabel}</span>
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-56 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl z-40 p-1.5 space-y-1 font-sans text-xs">
            <div className="px-3 py-1.5 text-[10px] font-mono text-slate-500 uppercase tracking-wider font-semibold">
              Select Export Format
            </div>
            
            <button
              onClick={() => handleExport('pdf')}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-200 hover:bg-slate-800 transition-colors text-left font-medium"
            >
              <FileText className="w-4 h-4 text-red-400 shrink-0" />
              <div>
                <div>PDF Document (.pdf)</div>
                <div className="text-[10px] text-slate-500 font-normal">Formatted executive report</div>
              </div>
            </button>

            <button
              onClick={() => handleExport('excel')}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-200 hover:bg-slate-800 transition-colors text-left font-medium"
            >
              <FileSpreadsheet className="w-4 h-4 text-emerald-400 shrink-0" />
              <div>
                <div>Excel Workbook (.xlsx)</div>
                <div className="text-[10px] text-slate-500 font-normal">Structured multi-column table</div>
              </div>
            </button>

            <button
              onClick={() => handleExport('doc')}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-200 hover:bg-slate-800 transition-colors text-left font-medium"
            >
              <FileCode className="w-4 h-4 text-blue-400 shrink-0" />
              <div>
                <div>Markdown Report (.md)</div>
                <div className="text-[10px] text-slate-500 font-normal">Document / GitHub Markdown</div>
              </div>
            </button>

            <button
              onClick={() => handleExport('csv')}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-200 hover:bg-slate-800 transition-colors text-left font-medium"
            >
              <Table className="w-4 h-4 text-amber-400 shrink-0" />
              <div>
                <div>CSV Spreadsheet (.csv)</div>
                <div className="text-[10px] text-slate-500 font-normal">Comma-separated raw dataset</div>
              </div>
            </button>

            <button
              onClick={() => handleExport('json')}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-200 hover:bg-slate-800 transition-colors text-left font-medium"
            >
              <Sparkles className="w-4 h-4 text-purple-400 shrink-0" />
              <div>
                <div>JSON Object (.json)</div>
                <div className="text-[10px] text-slate-500 font-normal">Raw payload for API integration</div>
              </div>
            </button>

            <div className="border-t border-slate-800 pt-1">
              <button
                onClick={handleCopyMarkdown}
                className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors text-left text-[11px]"
              >
                <span>{copied ? 'Copied to Clipboard!' : 'Copy Markdown snippet'}</span>
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : null}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
