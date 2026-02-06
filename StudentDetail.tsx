
import React, { useState, useRef, useMemo } from 'react';
import { Student, Rule, PointRecord, RuleType, ViolationCategory } from '../types';
import { 
  ArrowLeft, 
  Plus, 
  History, 
  MapPin, 
  User, 
  Camera, 
  Video, 
  Paperclip, 
  Clock, 
  ChevronRight,
  AlertCircle,
  Award,
  X,
  CheckCircle2,
  FileText,
  ShieldAlert,
  ChevronDown,
  Info
} from 'lucide-react';

interface StudentDetailProps {
  student: Student;
  rules: Rule[];
  onRecordPoint: (studentId: string, rule: Rule, recordData: Partial<PointRecord>) => void;
  onBack: () => void;
}

const StudentDetail: React.FC<StudentDetailProps> = ({ student, rules, onRecordPoint, onBack }) => {
  const [activeTab, setActiveTab] = useState<'history' | 'add'>('history');
  
  // Selection Steps
  const [selectedType, setSelectedType] = useState<RuleType | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<ViolationCategory | null>(null);
  const [selectedRuleId, setSelectedRuleId] = useState('');

  // Metadata
  const [location, setLocation] = useState('');
  const [incidentTime, setIncidentTime] = useState(new Date().toISOString().slice(0, 16));
  const [witness, setWitness] = useState('');
  const [note, setNote] = useState('');
  const [evidenceType, setEvidenceType] = useState<'photo' | 'video' | 'item' | 'none'>('none');
  const [evidencePreview, setEvidencePreview] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Derived Selection Options
  const categories = useMemo(() => {
    if (selectedType === RuleType.MERIT) return [ViolationCategory.NONE];
    return [
      ViolationCategory.PENAMPILAN,
      ViolationCategory.DISIPLIN,
      ViolationCategory.INTEGRITAS,
      ViolationCategory.PERGAULAN
    ];
  }, [selectedType]);

  const filteredRules = useMemo(() => {
    if (!selectedType) return [];
    return rules.filter(r => r.type === selectedType && (!selectedCategory || r.category === selectedCategory));
  }, [rules, selectedType, selectedCategory]);

  const selectedRule = rules.find(r => r.id === selectedRuleId);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'photo' | 'video' | 'item') => {
    const file = e.target.files?.[0];
    if (file) {
      setEvidenceType(type);
      const reader = new FileReader();
      reader.onloadend = () => {
        setEvidencePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRule) return;

    onRecordPoint(student.id, selectedRule, {
      location,
      witness,
      timestamp: new Date(incidentTime).toISOString(),
      evidenceData: evidencePreview || note,
      evidenceType: evidenceType
    });

    // Reset form
    setSelectedType(null);
    setSelectedCategory(null);
    setSelectedRuleId('');
    setLocation('');
    setWitness('');
    setNote('');
    setEvidenceType('none');
    setEvidencePreview(null);
    setActiveTab('history');
  };

  const getConsequenceStatus = (points: number) => {
    if (points <= 0) return { label: 'Di Kembalikan ke Orang Tua / DO', color: 'bg-black text-white' };
    if (points <= 25) return { label: 'SP 3 + Panggilan Orang Tua', color: 'bg-red-900 text-white' };
    if (points <= 50) return { label: 'SP 2 + Panggilan Orang Tua', color: 'bg-rose-400 text-slate-900' };
    if (points <= 75) return { label: 'SP 1 + Panggilan Orang Tua', color: 'bg-orange-500 text-white' };
    if (points <= 100) return { label: 'Pembinaan Wali Kelas & BK', color: 'bg-yellow-400 text-slate-900' };
    return { label: 'Kondisi Aman / Baik', color: 'bg-green-500 text-white' };
  };

  const status = getConsequenceStatus(student.currentPoints);

  const getEvidenceIcon = (type?: string) => {
    switch (type) {
      case 'photo': return <Camera size={14} className="text-blue-500" />;
      case 'video': return <Video size={14} className="text-red-500" />;
      case 'item': return <Paperclip size={14} className="text-amber-500" />;
      default: return <FileText size={14} className="text-slate-400" />;
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-20">
      <button 
        onClick={onBack}
        className="flex items-center space-x-2 text-slate-500 hover:text-indigo-600 transition-colors group"
      >
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
        <span className="font-semibold text-sm">Kembali ke Daftar</span>
      </button>

      {/* Student Profile Card */}
      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/50 overflow-hidden transition-all hover:shadow-2xl hover:shadow-indigo-100/50">
        <div className={`h-3 ${status.color.split(' ')[0]}`} />
        <div className="p-8 md:p-10">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
            <div className="flex items-center space-x-6">
              <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-indigo-50 to-white text-indigo-600 flex items-center justify-center text-4xl font-black border-2 border-indigo-100 shadow-inner">
                {student.fullName.charAt(0)}
              </div>
              <div className="space-y-1">
                <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">{student.fullName}</h2>
                <div className="flex items-center space-x-3">
                  <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-sm font-bold border border-slate-200 uppercase tracking-wider">{student.className}</span>
                  <span className="text-slate-400 font-medium text-sm">ID: #{student.id.slice(-6)}</span>
                </div>
              </div>
            </div>
            <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 text-center min-w-[140px] shadow-sm">
              <p className="text-5xl font-black text-slate-900 leading-none mb-1">{student.currentPoints}</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Poin Total</p>
            </div>
          </div>

          <div className={`mt-10 p-5 rounded-[1.5rem] flex items-center space-x-4 ${status.color} shadow-lg ring-4 ring-white`}>
             <div className="p-2 bg-white/20 rounded-xl">
               <ShieldAlert size={24} />
             </div>
             <div className="flex-1">
               <p className="text-[10px] font-black uppercase tracking-widest opacity-80">Konsekuensi Terkini</p>
               <p className="font-black text-lg tracking-tight">{status.label}</p>
             </div>
             <div className="hidden md:block">
               <ChevronRight size={24} className="opacity-50" />
             </div>
          </div>
        </div>
      </div>

      {/* Main Tabs */}
      <div className="flex space-x-2 bg-slate-200/50 p-2 rounded-3xl w-full backdrop-blur-sm">
        <button 
          onClick={() => setActiveTab('history')}
          className={`flex-1 flex items-center justify-center space-x-3 py-4 rounded-2xl font-black text-sm transition-all ${activeTab === 'history' ? 'bg-white text-indigo-600 shadow-xl' : 'text-slate-500 hover:bg-white/50'}`}
        >
          <History size={20} />
          <span>REKAP JEJAK</span>
        </button>
        <button 
          onClick={() => setActiveTab('add')}
          className={`flex-1 flex items-center justify-center space-x-3 py-4 rounded-2xl font-black text-sm transition-all ${activeTab === 'add' ? 'bg-white text-indigo-600 shadow-xl' : 'text-slate-500 hover:bg-white/50'}`}
        >
          <Plus size={20} />
          <span>INPUT POIN</span>
        </button>
      </div>

      {activeTab === 'history' && (
        <div className="space-y-4 animate-in slide-in-from-bottom-6 duration-500">
          {student.history.length > 0 ? student.history.map(record => (
            <div key={record.id} className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm hover:border-indigo-200 transition-all hover:translate-y-[-2px] group">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex-1 space-y-3">
                  <div className="flex items-center space-x-2">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${record.pointsChanged > 0 ? 'bg-green-50 text-green-600 border-green-100' : 'bg-red-50 text-red-600 border-red-100'}`}>
                      {record.pointsChanged > 0 ? 'PENGHARGAAN' : 'PELANGGARAN'}
                    </span>
                    <span className="text-slate-300 text-sm">•</span>
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">{new Date(record.timestamp).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}</span>
                  </div>
                  <h4 className="font-black text-slate-800 text-xl leading-none">{record.ruleDescription}</h4>
                  
                  <div className="flex flex-wrap gap-4 text-xs font-bold text-slate-500 uppercase tracking-tighter">
                    <div className="flex items-center bg-slate-50 px-3 py-2 rounded-xl border border-slate-100">
                      <MapPin size={14} className="text-slate-400 mr-2 shrink-0" />
                      <span>{record.location || 'Lokasi tidak dicatat'}</span>
                    </div>
                    <div className="flex items-center bg-slate-50 px-3 py-2 rounded-xl border border-slate-100">
                      <User size={14} className="text-slate-400 mr-2 shrink-0" />
                      <span>Saksi: {record.witness || record.recorderName}</span>
                    </div>
                    {record.evidenceType !== 'none' && (
                      <div className="flex items-center bg-indigo-50 text-indigo-600 px-3 py-2 rounded-xl border border-indigo-100">
                        {getEvidenceIcon(record.evidenceType)}
                        <span className="ml-2">BUKTI TERLAMPIR</span>
                      </div>
                    )}
                  </div>
                  
                  {record.evidenceData && !record.evidenceData.startsWith('data:image') && (
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-sm text-slate-600 font-medium italic">
                      " {record.evidenceData} "
                    </div>
                  )}
                  {record.evidenceData && record.evidenceData.startsWith('data:image') && (
                    <div className="pt-2">
                      <img src={record.evidenceData} alt="Evidence" className="w-28 h-28 object-cover rounded-[1.5rem] border-2 border-slate-200 hover:scale-105 transition-transform cursor-pointer shadow-sm shadow-slate-200" />
                    </div>
                  )}
                </div>
                <div className={`text-4xl font-black shrink-0 ${record.pointsChanged > 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {record.pointsChanged > 0 ? '+' : ''}{record.pointsChanged}
                </div>
              </div>
            </div>
          )) : (
            <div className="bg-white p-20 text-center rounded-[3rem] border-2 border-dashed border-slate-200">
               <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                  <History className="text-slate-300" size={40} />
               </div>
               <h3 className="text-xl font-black text-slate-900 mb-2">Belum Ada Riwayat</h3>
               <p className="text-slate-500 font-medium max-w-xs mx-auto text-sm leading-relaxed">Siswa ini belum memiliki catatan prestasi maupun pelanggaran di sistem Jubilee.</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'add' && (
        <div className="bg-white p-8 md:p-12 rounded-[3rem] border border-slate-200 shadow-2xl shadow-slate-200/50 animate-in zoom-in-95 duration-300">
          <form onSubmit={handleSubmit} className="space-y-10">
            {/* STEP 1: Type Selection */}
            <div className="space-y-4">
              <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-4 text-center">Step 1: Pilih Jenis Input</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => { setSelectedType(RuleType.MERIT); setSelectedCategory(ViolationCategory.NONE); setSelectedRuleId(''); }}
                  className={`group relative overflow-hidden p-6 rounded-[2rem] border-2 transition-all flex flex-col items-center justify-center space-y-3 ${selectedType === RuleType.MERIT ? 'bg-green-50 border-green-500 text-green-700 shadow-lg shadow-green-100' : 'bg-white border-slate-100 text-slate-400 hover:border-green-200'}`}
                >
                  <Award size={32} className={selectedType === RuleType.MERIT ? 'scale-110 text-green-600' : 'opacity-40'} />
                  <span className="font-black text-sm uppercase tracking-wider">PENGHARGAAN</span>
                </button>
                <button
                  type="button"
                  onClick={() => { setSelectedType(RuleType.DEMERIT); setSelectedCategory(null); setSelectedRuleId(''); }}
                  className={`group relative overflow-hidden p-6 rounded-[2rem] border-2 transition-all flex flex-col items-center justify-center space-y-3 ${selectedType === RuleType.DEMERIT ? 'bg-red-50 border-red-500 text-red-700 shadow-lg shadow-red-100' : 'bg-white border-slate-100 text-slate-400 hover:border-red-200'}`}
                >
                  <AlertCircle size={32} className={selectedType === RuleType.DEMERIT ? 'scale-110 text-red-600' : 'opacity-40'} />
                  <span className="font-black text-sm uppercase tracking-wider">PELANGGARAN</span>
                </button>
              </div>
            </div>

            {/* STEP 2: Category Selection (Only for Demerit) */}
            {selectedType === RuleType.DEMERIT && (
              <div className="space-y-4 animate-in slide-in-from-top-4 duration-300">
                <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-4 text-center">Step 2: Pilih Kategori Pelanggaran</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => { setSelectedCategory(cat); setSelectedRuleId(''); }}
                      className={`p-4 rounded-2xl border-2 transition-all text-[10px] font-black uppercase tracking-tight text-center flex flex-col items-center justify-center ${selectedCategory === cat ? 'bg-red-600 border-red-600 text-white shadow-md' : 'bg-slate-50 border-slate-100 text-slate-500 hover:bg-white hover:border-red-100'}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 3: Rule Selection */}
            {(selectedType === RuleType.MERIT || (selectedType === RuleType.DEMERIT && selectedCategory)) && (
              <div className="space-y-4 animate-in slide-in-from-top-4 duration-300">
                <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-4 text-center">Step 3: Pilih Butir Aturan</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                    <CheckCircle2 size={20} className="text-slate-300 group-focus-within:text-indigo-500 transition-colors" />
                  </div>
                  <select 
                    required
                    className="w-full pl-12 pr-12 py-5 bg-slate-50 border-2 border-slate-100 rounded-[1.5rem] font-bold text-slate-800 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none appearance-none cursor-pointer transition-all hover:bg-white"
                    value={selectedRuleId}
                    onChange={e => setSelectedRuleId(e.target.value)}
                  >
                    <option value="">Pilih butir aturan...</option>
                    {filteredRules.map(r => (
                      <option key={r.id} value={r.id}>({r.points > 0 ? '+' : ''}{r.points}) {r.description}</option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-400">
                    <ChevronDown size={20} />
                  </div>
                </div>
              </div>
            )}

            {/* Metadata Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Waktu Kejadian</label>
                <div className="relative group">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500" size={18} />
                  <input 
                    type="datetime-local" 
                    required
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-bold text-slate-700 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                    value={incidentTime}
                    onChange={e => setIncidentTime(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Lokasi Kejadian</label>
                <div className="relative group">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500" size={18} />
                  <input 
                    type="text" 
                    placeholder="Contoh: Hall Jubilee, Kelas X"
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-bold text-slate-700 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Evidence & Witness */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1 text-center block">Saksi Utama</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500" size={18} />
                  <input 
                    type="text" 
                    placeholder="Nama saksi / rekan guru"
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-bold text-slate-700 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                    value={witness}
                    onChange={e => setWitness(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1 text-center block">Lampiran Bukti</label>
                <div className="flex gap-2">
                   <button 
                    type="button" 
                    onClick={() => fileInputRef.current?.click()}
                    className={`flex-1 flex flex-col items-center justify-center p-3 rounded-2xl border-2 border-dashed transition-all ${evidenceType === 'photo' ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-slate-200 text-slate-400 hover:border-slate-300'}`}
                   >
                     <Camera size={24} className="mb-1" />
                     <span className="text-[10px] font-black">FOTO</span>
                   </button>
                   <button 
                    type="button" 
                    onClick={() => fileInputRef.current?.click()}
                    className={`flex-1 flex flex-col items-center justify-center p-3 rounded-2xl border-2 border-dashed transition-all ${evidenceType === 'video' ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-slate-200 text-slate-400 hover:border-slate-300'}`}
                   >
                     <Video size={24} className="mb-1" />
                     <span className="text-[10px] font-black">VIDEO</span>
                   </button>
                   <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    onChange={(e) => handleFileChange(e, 'photo')} 
                    accept="image/*,video/*"
                  />
                </div>
              </div>
            </div>

            {/* Note & Evidence Preview */}
            <div className="space-y-4">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Kronologi Detil</label>
              <textarea 
                placeholder="Deskripsikan kejadian atau latar belakang penghargaan..."
                className="w-full px-6 py-5 bg-slate-50 border-2 border-slate-100 rounded-[2rem] font-medium text-slate-700 focus:ring-4 focus:ring-indigo-100 focus:bg-white outline-none min-h-[160px] resize-none transition-all"
                value={note}
                onChange={e => setNote(e.target.value)}
              />
              {evidencePreview && (
                <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-[1.5rem] border-2 border-green-100 animate-in fade-in duration-300">
                  <CheckCircle2 size={24} className="text-green-500" />
                  <div className="flex-1">
                    <p className="text-xs font-black text-green-700 uppercase tracking-widest">File Terlampir</p>
                    <p className="text-xs text-green-600 font-medium truncate">Bukti visual berhasil diunggah ke sistem.</p>
                  </div>
                  <button type="button" onClick={() => {setEvidencePreview(null); setEvidenceType('none')}} className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                    <X size={20} />
                  </button>
                </div>
              )}
            </div>

            <div className="pt-6">
              <button 
                type="submit"
                disabled={!selectedRuleId}
                className={`w-full py-6 rounded-[2rem] font-black text-xl transition-all shadow-2xl flex items-center justify-center space-x-4 uppercase tracking-[0.1em] ${!selectedRuleId ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none' : 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-[0.98] shadow-indigo-200'}`}
              >
                <CheckCircle2 size={32} />
                <span>Simpan Catatan Jubilee</span>
              </button>
              <p className="text-center text-[10px] font-black text-slate-400 mt-4 uppercase tracking-widest">Laporan ini akan langsung dikirim ke database pembinaan BK</p>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default StudentDetail;
