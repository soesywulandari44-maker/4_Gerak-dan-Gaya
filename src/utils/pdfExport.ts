import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { LEARNING_CONFIG } from '../config/learningConfig';
import { StudentState, TrialRecord } from '../types/learning';

const SERIES_COLORS = ['#dc2626', '#059669', '#0284c7', '#d97706', '#7c3aed', '#0f172a'];

/**
 * Menggambar grafik v-t atau s-t ke canvas (digunakan baik di Stage 4 maupun untuk ekspor PDF)
 */
export function drawKinematicsChart(
  canvas: HTMLCanvasElement,
  trials: TrialRecord[],
  mode: 'vt' | 'st'
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  // Latar bersih putih
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);

  const pad = { top: 44, right: 24, bottom: 52, left: 64 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;

  // Judul grafik
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 15px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(
    mode === 'vt'
      ? 'Grafik Kecepatan terhadap Waktu (v–t) · Data Simulasi'
      : 'Grafik Jarak Tempuh terhadap Waktu (s–t) · Data Simulasi',
    pad.left,
    24
  );

  if (trials.length === 0) {
    ctx.fillStyle = '#64748b';
    ctx.font = '13px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Belum ada data simulasi yang direkam.', w / 2, h / 2);
    return;
  }

  const maxTime = Math.max(5, ...trials.map((t) => Math.ceil(t.timeS)));
  let maxY = 10;
  trials.forEach((tr) => {
    const endT = Math.max(tr.timeS, 1);
    const valAtEnd =
      mode === 'vt'
        ? Math.max(0, tr.initialVelocityMs + tr.accelerationMs2 * endT)
        : Math.max(0, tr.initialVelocityMs * endT + 0.5 * tr.accelerationMs2 * endT * endT);
    const peakV = Math.max(tr.initialVelocityMs, tr.finalVelocityMs, valAtEnd);
    const candidate = mode === 'vt' ? peakV : Math.max(tr.distanceM, valAtEnd);
    if (candidate > maxY) maxY = candidate;
  });
  maxY = Math.ceil(maxY * 1.15);

  // Grid & sumbu
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  ctx.font = '11px "JetBrains Mono", monospace';
  ctx.fillStyle = '#475569';

  const yTicks = 5;
  for (let i = 0; i <= yTicks; i++) {
    const val = (maxY / yTicks) * i;
    const y = pad.top + plotH - (i / yTicks) * plotH;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(pad.left + plotW, y);
    ctx.stroke();

    ctx.textAlign = 'right';
    ctx.fillText(val.toFixed(0), pad.left - 8, y + 4);
  }

  const xTicks = 5;
  for (let i = 0; i <= xTicks; i++) {
    const val = (maxTime / xTicks) * i;
    const x = pad.left + (i / xTicks) * plotW;
    ctx.beginPath();
    ctx.moveTo(x, pad.top);
    ctx.lineTo(x, pad.top + plotH);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillText(val.toFixed(1), x, pad.top + plotH + 18);
  }

  // Garis sumbu utama
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(pad.left, pad.top);
  ctx.lineTo(pad.left, pad.top + plotH);
  ctx.lineTo(pad.left + plotW, pad.top + plotH);
  ctx.stroke();

  // Label sumbu
  ctx.fillStyle = '#0f172a';
  ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Waktu t (detik)', pad.left + plotW / 2, h - 10);

  ctx.save();
  ctx.translate(18, pad.top + plotH / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText(mode === 'vt' ? 'Kecepatan v (m/s)' : 'Jarak s (meter)', 0, 0);
  ctx.restore();

  // Plot tiap percobaan siswa
  trials.slice(0, 6).forEach((tr, idx) => {
    const color = SERIES_COLORS[idx % SERIES_COLORS.length];
    const tEnd = Math.max(0.5, tr.timeS);
    const steps = 32;

    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    if (idx % 2 === 1) {
      ctx.setLineDash([6, 4]);
    } else {
      ctx.setLineDash([]);
    }

    ctx.beginPath();
    for (let sIdx = 0; sIdx <= steps; sIdx++) {
      const t = (tEnd / steps) * sIdx;
      const yVal =
        mode === 'vt'
          ? Math.max(0, tr.initialVelocityMs + tr.accelerationMs2 * t)
          : Math.max(0, tr.initialVelocityMs * t + 0.5 * tr.accelerationMs2 * t * t);

      const px = pad.left + (t / maxTime) * plotW;
      const py = pad.top + plotH - (Math.min(yVal, maxY) / maxY) * plotH;
      if (sIdx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Titik akhir percobaan
    const finalYVal = mode === 'vt' ? tr.finalVelocityMs : tr.distanceM;
    const endX = pad.left + (tEnd / maxTime) * plotW;
    const endY = pad.top + plotH - (Math.min(finalYVal, maxY) / maxY) * plotH;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(endX, endY, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Label kecil di ujung kurva
    ctx.font = 'bold 11px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`P${tr.trialNumber}`, Math.min(endX + 6, pad.left + plotW - 22), Math.max(endY - 4, pad.top + 12));
  });
}

function renderChartToDataUrl(trials: TrialRecord[], mode: 'vt' | 'st'): string {
  const canvas = document.createElement('canvas');
  canvas.width = 760;
  canvas.height = 360;
  drawKinematicsChart(canvas, trials, mode);
  return canvas.toDataURL('image/png');
}

export function getLevelInfo(points: number, evalCorrectCount: number) {
  if (points >= 450 && evalCorrectCount >= 4) {
    return { title: 'Jawara Formula 1 Sains', rank: 'Level 3 (Juara Utama)' };
  }
  if (points >= 250) {
    return { title: 'Pembalap Sirkuit Andal', rank: 'Level 2 (Menengah)' };
  }
  return { title: 'Pembalap Akademi Pemula', rank: 'Level 1 (Dasar)' };
}

export function exportLkpdToPdf(state: StudentState): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageHeight - 16) {
      doc.addPage();
      y = 18;
    }
  };

  const addSectionTitle = (title: string) => {
    ensureSpace(14);
    doc.setFillColor(241, 245, 249);
    doc.rect(margin, y, contentWidth, 8, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text(title, margin + 3, y + 5.5);
    y += 11;
  };

  const addWrappedParagraph = (label: string, text: string) => {
    ensureSpace(14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(51, 65, 85);
    doc.text(label, margin, y);
    y += 4.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    const cleanText = text.trim() || '(Belum diisi)';
    const lines = doc.splitTextToSize(cleanText, contentWidth);
    for (const line of lines) {
      ensureSpace(5);
      doc.text(line, margin, y);
      y += 4.5;
    }
    y += 2;
  };

  // Header Dokumen
  doc.setFillColor(220, 38, 38);
  doc.rect(0, 0, pageWidth, 26, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(255, 255, 255);
  doc.text('LKPD DIGITAL INTERAKTIF — JAWARA FORMULA 1 FISIKA', margin, 11);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(`${LEARNING_CONFIG.schoolName} | ${LEARNING_CONFIG.subject} | ${LEARNING_CONFIG.gradePhase}`, margin, 18);
  doc.text(`Topik: ${LEARNING_CONFIG.topicTitle}`, margin, 23);

  y = 33;

  // Identitas Siswa
  addSectionTitle('A. IDENTITAS PESERTA DIDIK');
  autoTable(doc, {
    startY: y,
    margin: { left: margin, right: margin },
    theme: 'grid',
    styles: { fontSize: 9, cellPadding: 2.5 },
    body: [
      ['Nama Siswa', state.studentName || '-', 'Kelas / No. Absen', `${state.studentClass || '-'} / ${state.studentNumber || '-'}`],
      ['Tanggal Pengerjaan', state.dateStr || '-', 'Tanggal Cetak PDF', new Date().toLocaleDateString('id-ID', { dateStyle: 'long' })],
      ['Pendamping / Maskot', `${LEARNING_CONFIG.mascot.name} (${LEARNING_CONFIG.mascot.role})`, 'Sekolah', LEARNING_CONFIG.schoolName],
    ],
  });
  y = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 6;

  // Tujuan Pembelajaran
  addSectionTitle('B. TUJUAN PEMBELAJARAN (TP 4.1 – 4.6)');
  LEARNING_CONFIG.learningObjectives.forEach((tp) => {
    addWrappedParagraph(`TP ${tp.code}`, tp.text);
  });

  // Misi 1
  addSectionTitle('C. MISI 1 — TEMUKAN MASALAH & HIPOTESIS AWAL');
  addWrappedParagraph('Pertanyaan Investigasi Siswa:', state.studentQuestion);
  addWrappedParagraph('Dugaan Awal / Hipotesis:', state.initialHypothesis);

  // Misi 2
  addSectionTitle('D. MISI 2 — PENGUATAN KONSEP (MENJODOHKAN & MINI-KUIS)');
  const matchCorrect = LEARNING_CONFIG.matchingExercise.pairs.filter(
    (p) => state.matchingAnswers[p.id] === p.correctRightId
  ).length;
  const miniCorrect = LEARNING_CONFIG.miniQuizzes.filter(
    (q) => state.miniQuizAnswers[q.id] === q.correctIndex
  ).length;
  addWrappedParagraph(
    'Ringkasan Skor Konsep Misi 2:',
    `Menjodohkan Konsep: ${matchCorrect}/${LEARNING_CONFIG.matchingExercise.pairs.length} benar | Mini-Kuis: ${miniCorrect}/${LEARNING_CONFIG.miniQuizzes.length} benar.`
  );

  // Misi 3
  addSectionTitle('E. MISI 3 — LAB MAYA GLBB (TABEL DATA SIMULASI)');
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text('Catatan: Seluruh angka di bawah ini merupakan DATA SIMULASI berdasarkan model Hukum II Newton (a = (F_mesin - f) / m).', margin, y);
  y += 4;

  autoTable(doc, {
    startY: y,
    margin: { left: margin, right: margin },
    theme: 'striped',
    headStyles: { fillColor: [5, 150, 105], fontSize: 8 },
    styles: { fontSize: 8, cellPadding: 2 },
    head: [['No', 'Sirkuit (Data Simulasi)', 'm (kg)', 'F mesin (N)', 'f gesek (N)', 'a (m/s2)', 'v0 (m/s)', 't (s)', 'vt (m/s)', 's (m)']],
    body:
      state.trials.length > 0
        ? state.trials.map((t) => [
            t.trialNumber,
            t.trackLabel,
            t.massKg,
            t.engineForceN,
            t.frictionForceN,
            t.accelerationMs2.toFixed(2),
            t.initialVelocityMs,
            t.timeS.toFixed(1),
            t.finalVelocityMs.toFixed(1),
            t.distanceM.toFixed(1),
          ])
        : [['-', 'Belum ada data simulasi terekam', '-', '-', '-', '-', '-', '-', '-', '-']],
  });
  y = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 5;

  addWrappedParagraph('Variabel Bebas (yang diubah):', state.varIndependent);
  addWrappedParagraph('Variabel Terikat (yang diukur/diamati):', state.varDependent);
  addWrappedParagraph('Variabel Kontrol (yang dijaga tetap):', state.varControl);
  addWrappedParagraph('Catatan Pengamatan Lab:', state.labNotes);

  // Misi 4 + Grafik Canvas
  addSectionTitle('F. MISI 4 — OLAH DATA & GRAFIK SIMULASI');
  if (state.trials.length > 0) {
    ensureSpace(72);
    const vtImg = renderChartToDataUrl(state.trials, 'vt');
    const stImg = renderChartToDataUrl(state.trials, 'st');
    const imgW = (contentWidth - 4) / 2;
    const imgH = imgW * (360 / 760);
    doc.addImage(vtImg, 'PNG', margin, y, imgW, imgH);
    doc.addImage(stImg, 'PNG', margin + imgW + 4, y, imgW, imgH);
    y += imgH + 5;
  }
  addWrappedParagraph('Interpretasi Pola Grafik & Perhitungan:', state.graphInterpretation);

  // Misi 5
  addSectionTitle('G. MISI 5 — RANCANGAN SOLUSI REKAYASA MOBIL');
  addWrappedParagraph(
    'Pilihan Paket Desain:',
    `Bodi: ${state.designBody === 'karbon' ? 'Serat Karbon Ringan' : 'Rangka Baja Tangguh'} | Ban: ${
      state.designTire === 'slick' ? 'Ban Slick Aspal F1' : 'Ban Pacul Off-Road Dakar'
    } | Aerodinamika: ${state.designAero === 'sayap_rendah' ? 'Hambatan Rendah (Kecepatan Puncak)' : 'Downforce Tinggi (Tikungan Stabil)'}`
  );
  addWrappedParagraph('Uraian Rancangan Solusi:', state.designPlan);
  addWrappedParagraph('Alasan Ilmiah (Gaya, Massa & Hukum Newton):', state.designReason);
  addWrappedParagraph('Prediksi Performa di Sirkuit:', state.designPrediction);

  // Misi 6
  addSectionTitle('H. MISI 6 — KESIMPULAN & REFLEKSI DIRI');
  addWrappedParagraph('Kesimpulan Terhadap Hipotesis Awal:', state.conclusionText);
  addWrappedParagraph('Penerapan Gerak & Gaya dalam Kehidupan Sehari-hari:', state.dailyLifeExample);
  addWrappedParagraph(
    'Refleksi Pemahaman Siswa:',
    `Tingkat Pemahaman: ${state.reflectionFeeling || '-'} | Catatan Refleksi: ${state.reflectionText || '-'}`
  );

  // Misi 7 & Skor Akhir
  addSectionTitle('I. MISI 7 — HASIL EVALUASI, SKOR & LENCANA');
  const evalCorrect = LEARNING_CONFIG.evaluationQuestions.filter(
    (q) => state.evalAnswers[q.id] === q.correctIndex
  ).length;
  const evalScore = Math.round((evalCorrect / LEARNING_CONFIG.evaluationQuestions.length) * 100);
  const levelInfo = getLevelInfo(state.points, evalCorrect);
  const earnedBadges = LEARNING_CONFIG.missions
    .filter((m) => state.completedMissions.includes(m.id))
    .map((m) => m.badge)
    .join(', ');

  autoTable(doc, {
    startY: y,
    margin: { left: margin, right: margin },
    theme: 'grid',
    styles: { fontSize: 9, cellPadding: 2.5 },
    body: [
      ['Skor Uji Kompetensi (Misi 7)', `${evalScore} / 100 (${evalCorrect} dari ${LEARNING_CONFIG.evaluationQuestions.length} soal benar)`],
      ['Total Poin Aktivitas', `${state.points} Poin`],
      ['Level Pencapaian', `${levelInfo.title} — ${levelInfo.rank}`],
      ['Lencana yang Diraih', earnedBadges || 'Belum ada lencana'],
    ],
  });

  const safeStudentName = (state.studentName || 'Siswa')
    .trim()
    .replace(/[^a-zA-Z0-9\s_-]/g, '')
    .replace(/\s+/g, '_');
  doc.save(`LKPD_4_Gerak_dan_Gaya_Pada_Benda_${safeStudentName}.pdf`);
}
