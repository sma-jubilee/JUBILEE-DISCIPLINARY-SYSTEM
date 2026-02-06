
import { Rule, RuleType, ViolationCategory } from './types';

export const INITIAL_STUDENT_POINTS = 150;
export const GRADE_PROMOTION_POINTS = 100;

export const DEFAULT_RULES: Rule[] = [
  // Penghargaan (Merits)
  { id: 'm1', category: ViolationCategory.NONE, type: RuleType.MERIT, points: 5, description: 'Menjadi pengurus kelas menjalankan tugas dengan baik' },
  { id: 'm2', category: ViolationCategory.NONE, type: RuleType.MERIT, points: 10, description: 'Menjadi pengurus OSIS selain pengurus inti' },
  { id: 'm3', category: ViolationCategory.NONE, type: RuleType.MERIT, points: 25, description: 'Menjadi pengurus inti OSIS' },
  { id: 'm4', category: ViolationCategory.NONE, type: RuleType.MERIT, points: 10, description: 'Membawa nama baik sekolah tingkat kecamatan' },
  { id: 'm5', category: ViolationCategory.NONE, type: RuleType.MERIT, points: 15, description: 'Membawa nama baik sekolah tingkat Kota Administrasi' },
  { id: 'm6', category: ViolationCategory.NONE, type: RuleType.MERIT, points: 25, description: 'Membawa nama baik sekolah tingkat Propinsi' },
  { id: 'm7', category: ViolationCategory.NONE, type: RuleType.MERIT, points: 50, description: 'Membawa nama baik sekolah tingkat Nasional' },
  { id: 'm8', category: ViolationCategory.NONE, type: RuleType.MERIT, points: 100, description: 'Membawa nama baik sekolah tingkat Internasional' },
  { id: 'm9', category: ViolationCategory.NONE, type: RuleType.MERIT, points: 20, description: 'Melaporkan pelanggaran disertai bukti' },
  { id: 'm10', category: ViolationCategory.NONE, type: RuleType.MERIT, points: 35, description: 'Menjadi juara kelas / ranking di kelas' },

  // Penampilan Diri
  { id: 'p1', category: ViolationCategory.PENAMPILAN, type: RuleType.DEMERIT, points: -1, description: 'Seragam tidak lengkap / tidak rapih' },
  { id: 'p2', category: ViolationCategory.PENAMPILAN, type: RuleType.DEMERIT, points: -1, description: 'Rambut panjang & di cat' },
  { id: 'p3', category: ViolationCategory.PENAMPILAN, type: RuleType.DEMERIT, points: -1, description: 'Alis di kerok' },
  { id: 'p4', category: ViolationCategory.PENAMPILAN, type: RuleType.DEMERIT, points: -1, description: 'Kuku panjang & di warnai' },
  { id: 'p5', category: ViolationCategory.PENAMPILAN, type: RuleType.DEMERIT, points: -1, description: 'Wajah make up' },
  { id: 'p6', category: ViolationCategory.PENAMPILAN, type: RuleType.DEMERIT, points: -1, description: 'Tindik (laki-laki)' },
  { id: 'p7', category: ViolationCategory.PENAMPILAN, type: RuleType.DEMERIT, points: -1, description: 'Tato' },

  // Disiplin Diri
  { id: 'd1', category: ViolationCategory.DISIPLIN, type: RuleType.DEMERIT, points: -1, description: 'Terlambat Morning Prayer' },
  { id: 'd2', category: ViolationCategory.DISIPLIN, type: RuleType.DEMERIT, points: -1, description: 'Terlambat ke sekolah' },
  { id: 'd3', category: ViolationCategory.DISIPLIN, type: RuleType.DEMERIT, points: -1, description: 'Terlambat masuk kelas Recess 1' },
  { id: 'd4', category: ViolationCategory.DISIPLIN, type: RuleType.DEMERIT, points: -1, description: 'Terlambat masuk kelas Recess 2' },
  { id: 'd5', category: ViolationCategory.DISIPLIN, type: RuleType.DEMERIT, points: -10, description: 'Alpha / Meninggalkan sekolah tanpa izin' },
  { id: 'd6', category: ViolationCategory.DISIPLIN, type: RuleType.DEMERIT, points: -35, description: 'Alpha / Tanpa izin selama 3 hari' },
  { id: 'd7', category: ViolationCategory.DISIPLIN, type: RuleType.DEMERIT, points: -2, description: 'Meninggalkan jam pelajaran' },
  { id: 'd8', category: ViolationCategory.DISIPLIN, type: RuleType.DEMERIT, points: -1, description: 'Menggunakan laptop/Ipad tanpa izin' },
  { id: 'd9', category: ViolationCategory.DISIPLIN, type: RuleType.DEMERIT, points: -5, description: 'Membawa barang non-sekolah (makeup, kartu, dll)' },
  { id: 'd10', category: ViolationCategory.DISIPLIN, type: RuleType.DEMERIT, points: -75, description: 'Membawa barang berbahaya (vape, sajam, dll)' },
  { id: 'd11', category: ViolationCategory.DISIPLIN, type: RuleType.DEMERIT, points: -1, description: 'Meninggalkan barang pribadi di kelas' },
  { id: 'd12', category: ViolationCategory.DISIPLIN, type: RuleType.DEMERIT, points: -5, description: 'Tidak mengumpulkan HP' },

  // Integritas Diri
  { id: 'i1', category: ViolationCategory.INTEGRITAS, type: RuleType.DEMERIT, points: -75, description: 'Menyontek' },
  { id: 'i2', category: ViolationCategory.INTEGRITAS, type: RuleType.DEMERIT, points: -5, description: 'Berbohong (ket palsu)' },
  { id: 'i3', category: ViolationCategory.INTEGRITAS, type: RuleType.DEMERIT, points: -5, description: 'Tidak sopan / melawan guru' },
  { id: 'i4', category: ViolationCategory.INTEGRITAS, type: RuleType.DEMERIT, points: -20, description: 'Pencurian area sekolah' },
  { id: 'i5', category: ViolationCategory.INTEGRITAS, type: RuleType.DEMERIT, points: -100, description: 'Pencurian luar sekolah' },
  { id: 'i6', category: ViolationCategory.INTEGRITAS, type: RuleType.DEMERIT, points: -100, description: 'Mencemarkan nama baik sekolah' },
  { id: 'i7', category: ViolationCategory.INTEGRITAS, type: RuleType.DEMERIT, points: -3, description: 'Tidak menjaga kebersihan sekolah' },
  { id: 'i8', category: ViolationCategory.INTEGRITAS, type: RuleType.DEMERIT, points: -75, description: 'Merusak fasilitas sekolah' },

  // Pergaulan
  { id: 's1', category: ViolationCategory.PERGAULAN, type: RuleType.DEMERIT, points: -160, description: 'Tindakan ASUSILA di sekolah' },
  { id: 's2', category: ViolationCategory.PERGAULAN, type: RuleType.DEMERIT, points: -1, description: 'Berkata kasar' },
  { id: 's3', category: ViolationCategory.PERGAULAN, type: RuleType.DEMERIT, points: -10, description: 'Bekerja sama dalam keburukan' },
  { id: 's4', category: ViolationCategory.PERGAULAN, type: RuleType.DEMERIT, points: -1, description: 'Membawa tamu tanpa izin' },
  { id: 's5', category: ViolationCategory.PERGAULAN, type: RuleType.DEMERIT, points: -75, description: 'Bullying (Verbal & Fisik)' },
  { id: 's6', category: ViolationCategory.PERGAULAN, type: RuleType.DEMERIT, points: -75, description: 'Miras / Narkoba / Pornografi' },
  { id: 's7', category: ViolationCategory.PERGAULAN, type: RuleType.DEMERIT, points: -75, description: 'Provokator dan berantem' },
];
