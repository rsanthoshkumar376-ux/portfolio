import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Award, CheckCircle2, ShieldCheck, FileText, ExternalLink, Download, Eye } from 'lucide-react';
import type { Certificate } from '../types/portfolio';

interface CertificateModalProps {
  cert: Certificate | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ cert, onClose }) => {
  const [viewMode, setViewMode] = useState<'preview' | 'details'>('preview');
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setViewMode('preview');
    setImgError(false);
  }, [cert?.id]);

  useEffect(() => {
    if (!cert) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [cert, onClose]);

  if (!cert) return null;

  const safeFileName = `${cert.title.replace(/[^a-z0-9]+/gi, '_')}_Certificate.pdf`;
  const previewImagePath = cert.certificateFile ? cert.certificateFile.replace(/\.pdf$/i, '.png') : undefined;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="fixed inset-0 z-[80] flex items-start sm:items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl glass-panel rounded-3xl border border-cyan-500/30 shadow-2xl p-5 sm:p-7 space-y-5 bg-[#060A17]/95 text-slate-100 my-4 sm:my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-mono text-cyan-400 font-bold uppercase tracking-wider block">
                {cert.issuer} • Completed {cert.date}
              </span>
              <h3 id="certificate-modal-title" className="text-lg sm:text-2xl font-bold text-white leading-tight">
                {cert.title}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close certificate modal"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* View Mode Tabs */}
        {cert.certificateFile && (
          <div className="flex rounded-xl bg-slate-900/80 p-1 border border-slate-800 text-xs font-semibold">
            <button
              onClick={() => setViewMode('preview')}
              className={`flex-1 py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                viewMode === 'preview'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Certificate Preview</span>
            </button>
            <button
              onClick={() => setViewMode('details')}
              className={`flex-1 py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                viewMode === 'details'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>Credential Details</span>
            </button>
          </div>
        )}

        {/* Crisp Visual Certificate Preview (PNG image rendered from verified PDF) */}
        {viewMode === 'preview' && previewImagePath && !imgError ? (
          <div className="space-y-2">
            <div className="w-full rounded-2xl overflow-hidden border border-cyan-500/25 bg-white shadow-inner">
              <img
                src={previewImagePath}
                alt={`${cert.title} official Infosys Springboard certificate`}
                onError={() => setImgError(true)}
                className="w-full h-auto max-h-[420px] object-contain mx-auto"
              />
            </div>
            <p className="text-[11px] text-slate-400 text-center font-mono">
              Official Infosys Springboard certificate with QR verification code. Use <strong>Open PDF</strong> or <strong>Download</strong> for the PDF file.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Certificate Badge Display */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-[#0A1128] border border-cyan-500/20 text-center space-y-3">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 p-[1.5px] shadow-lg shadow-cyan-500/20">
                <div className="w-full h-full bg-[#060A17] rounded-[14px] flex items-center justify-center">
                  <Award className="w-7 h-7 text-cyan-400" />
                </div>
              </div>
              <div>
                <p className="text-base font-bold text-white">{cert.title}</p>
                <p className="text-xs text-cyan-400 font-mono mt-0.5">Awarded to Santhosh Kumar R</p>
              </div>
              <div className="flex items-center justify-center gap-4 text-xs font-mono text-slate-300 pt-2 border-t border-slate-800">
                <span>Completed: <strong>{cert.date}</strong></span>
                {cert.credentialId && <span>ID: <strong className="text-cyan-300">{cert.credentialId}</strong></span>}
              </div>
            </div>

            {/* Competencies Verified */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                Verified Competencies &amp; Coursework:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {cert.skillsLearned.map((skill, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 rounded-xl bg-slate-900/60 border border-slate-800">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span className="text-slate-200">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Official Document Actions */}
        <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <FileText className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>Official Infosys Issued Document</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">
            {cert.certificateFile && (
              <>
                <a
                  href={cert.certificateFile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-sky-400 hover:from-cyan-300 hover:to-sky-300 transition-all shadow-sm"
                >
                  <span>Open PDF</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={cert.certificateFile}
                  download={safeFileName}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-cyan-300 bg-cyan-950/70 hover:bg-cyan-900/70 border border-cyan-500/30 transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
              </>
            )}

            {cert.verificationLink && (
              <a
                href={cert.verificationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-300 bg-slate-800 hover:bg-slate-700 transition-all"
              >
                <span>Verify</span>
              </a>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-800">
          <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            <span>Verified by Infosys Wingspan</span>
          </span>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-bold text-slate-200 bg-slate-800 hover:bg-slate-700 transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>,
    document.body
  );
};
