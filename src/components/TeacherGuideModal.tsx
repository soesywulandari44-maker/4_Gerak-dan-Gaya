import React from 'react';
import { X, CheckCircle2, BookOpen, Compass, Sliders, FileText } from 'lucide-react';
import { LEARNING_CONFIG } from '../config/learningConfig';

interface TeacherGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TeacherGuideModal: React.FC<TeacherGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="teacher-guide-title"
    >
      <div className="bg-white rounded-2xl border border-slate-200 max-w-4xl w-full max-h-[88vh] flex flex-col shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div>
            <h2 id="teacher-guide-title" className="text-lg font-bold text-slate-900">
              Panduan Guru, Langkah 0 &amp; Rancangan Ilmiah
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              {LEARNING_CONFIG.schoolName} · {LEARNING_CONFIG.subject} · {LEARNING_CONFIG.gradePhase}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] rounded-xl border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-700"
            aria-label="Tutup panduan guru"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6 text-sm text-slate-800 leading-relaxed">
          {/* 1. Peta Konsep */}
          <section>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-3">
              <Compass className="w-4 h-4 text-emerald-700" aria-hidden="true" />
              1. Peta Konsep Inti &amp; Miskonsepsi Umum Siswa Kelas 7
            </h3>
            <div className="grid sm:grid-cols-2 gap-3 mb-4">
              {LEARNING_CONFIG.step0.conceptMap.map((c) => (
                <div key={c.title} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70">
                  <div className="font-semibold text-slate-900">{c.title}</div>
                  <p className="text-xs text-slate-600 mt-1">{c.detail}</p>
                </div>
              ))}
            </div>
            <div className="p-3.5 rounded-xl border border-amber-200 bg-amber-50/60">
              <div className="font-semibold text-amber-950 mb-1.5">Miskonsepsi Umum yang Diluruskan:</div>
              <ul className="list-disc pl-5 space-y-1 text-xs text-amber-900">
                {LEARNING_CONFIG.step0.misconceptions.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* 2. Model Ilmiah & Jenis Lab Maya */}
          <section>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-3">
              <Sliders className="w-4 h-4 text-red-600" aria-hidden="true" />
              2. Model Ilmiah/Matematis &amp; Alasan Pemilihan Lab Maya
            </h3>
            <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
              <p className="text-xs text-slate-700">
                <strong>Jenis Lab Maya:</strong> {LEARNING_CONFIG.step0.virtualLabRationale}
              </p>
              <div className="font-semibold text-xs text-slate-900 pt-1">Persamaan &amp; Rentang Realistis:</div>
              <ul className="list-disc pl-5 space-y-1 text-xs text-slate-700">
                {LEARNING_CONFIG.step0.scientificModel.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* 3. Alur Misi & Keterkaitan TP */}
          <section>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-3">
              <FileText className="w-4 h-4 text-sky-700" aria-hidden="true" />
              3. Alur Misi STEM &amp; Keterkaitan Tujuan Pembelajaran (TP 4.1–4.6)
            </h3>
            <div className="grid sm:grid-cols-3 gap-2.5 text-xs">
              {LEARNING_CONFIG.missions.map((m) => (
                <div key={m.id} className="p-3 rounded-xl border border-slate-200 bg-slate-50/50">
                  <div className="font-bold text-slate-900">{m.fullTitle}</div>
                  <div className="text-slate-600 mt-0.5">Lencana: {m.badge}</div>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Checklist Kualitas */}
          <section>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
              4. Checklist Kualitas Keilmuan &amp; Pedagogi
            </h3>
            <ul className="space-y-1.5 text-xs">
              {LEARNING_CONFIG.qualityChecklist.map((chk, idx) => (
                <li key={idx} className="flex items-start gap-2 text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{chk.item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 5. Panduan Guru */}
          <section>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-2">
              <BookOpen className="w-4 h-4 text-slate-700" aria-hidden="true" />
              5. Panduan Singkat Guru (Kustomisasi &amp; Penggunaan Kelas)
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-700">
              <li>
                <strong>Mengganti Konten &amp; Parameter:</strong> Seluruh tujuan pembelajaran, soal evaluasi, petunjuk bertingkat, identitas sekolah, dan rentang slider simulasi terpusat pada objek <code className="font-mono bg-slate-100 px-1 py-0.5 rounded">LEARNING_CONFIG</code> di <code className="font-mono bg-slate-100 px-1 py-0.5 rounded">src/config/learningConfig.ts</code>.
              </li>
              <li>
                <strong>Alur 3 JP (±120 menit):</strong> Tahap 0–2 (±35 menit) untuk pengantar &amp; konsep; Tahap 3–4 (±40 menit) untuk praktikum Lab Maya GLBB &amp; grafik; Tahap 5–8 (±45 menit) untuk tantangan rekayasa, refleksi, evaluasi, dan pengumpulan PDF LKPD siswa.
              </li>
              <li>
                <strong>Penyimpanan &amp; Pengumpulan:</strong> Jawaban siswa tersimpan otomatis di peramban (<code className="font-mono bg-slate-100 px-1 py-0.5 rounded">localStorage</code>) dan dapat diunduh sebagai PDF resmi bernama <code className="font-mono bg-slate-100 px-1 py-0.5 rounded">LKPD_4_Gerak_dan_Gaya_Pada_Benda_[NamaSiswa].pdf</code>.
              </li>
            </ul>
          </section>
        </div>

        <div className="px-6 py-3.5 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="btn-tactile px-5 py-2.5 rounded-xl bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800"
          >
            Tutup Panduan
          </button>
        </div>
      </div>
    </div>
  );
};
