
import React, { useState } from 'react';
import { Teacher } from '../types';
import { Plus, Trash2, Edit2, Search, X, UserCircle, GraduationCap, Save } from 'lucide-react';

interface TeacherManagerProps {
  teachers: Teacher[];
  onUpdateTeachers: (teachers: Teacher[]) => void;
}

const TeacherManager: React.FC<TeacherManagerProps> = ({ teachers, onUpdateTeachers }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState<Partial<Teacher>>({});

  const filteredTeachers = teachers.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: string) => {
    if (confirm('PERINGATAN: Hapus guru ini dari direktori sekolah Jubilee?')) {
      onUpdateTeachers(teachers.filter(t => t.id !== id));
    }
  };

  const handleStartEdit = (t: Teacher) => {
    setEditingTeacher(t);
    setFormData(t);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.subject) return;

    if (editingTeacher) {
      onUpdateTeachers(teachers.map(t => t.id === editingTeacher.id ? { ...t, ...formData } as Teacher : t));
    } else {
      const newTeacher: Teacher = {
        id: 't-' + Date.now(),
        name: formData.name,
        subject: formData.subject,
        homeroomClass: formData.homeroomClass || undefined,
        photo: formData.photo
      };
      onUpdateTeachers([...teachers, newTeacher]);
    }
    
    setIsAdding(false);
    setEditingTeacher(null);
    setFormData({});
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setFormData({ ...formData, photo: reader.result as string });
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-4xl font-black text-black tracking-tighter uppercase">Direktori Guru</h2>
          <p className="text-slate-600 font-bold uppercase text-[10px] tracking-[0.2em]">Administrasi Tenaga Pengajar Jubilee</p>
        </div>
        <button 
          onClick={() => { setIsAdding(true); setFormData({}); }}
          className="bg-black text-white px-8 py-5 rounded-[1.5rem] font-black flex items-center justify-center space-x-3 shadow-xl hover:bg-slate-800 transition-all uppercase tracking-widest text-[10px]"
        >
          <Plus size={18} />
          <span>Tambah Guru</span>
        </button>
      </header>

      <div className="bg-white p-3 rounded-[2rem] border-2 border-slate-200 shadow-sm flex items-center">
        <Search className="ml-4 text-slate-400" size={20} />
        <input 
          type="text" placeholder="Cari nama guru atau mata pelajaran..."
          className="flex-1 px-4 py-3 bg-transparent outline-none font-bold text-black"
          value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTeachers.map(t => (
          <div key={t.id} className="bg-white rounded-[2.5rem] border-2 border-slate-200 p-8 shadow-sm hover:border-black transition-all group relative">
            <div className="absolute top-6 right-6 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={() => handleStartEdit(t)}
                className="p-2 text-slate-400 hover:text-black hover:bg-slate-100 rounded-xl transition-all"
              >
                <Edit2 size={16} />
              </button>
              <button 
                onClick={() => handleDelete(t.id)}
                className="p-2 text-slate-300 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
              >
                <Trash2 size={16} />
              </button>
            </div>
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 rounded-[1.5rem] bg-slate-100 flex items-center justify-center overflow-hidden border-2 border-white shadow-md shrink-0">
                {t.photo ? <img src={t.photo} className="w-full h-full object-cover" /> : <UserCircle className="text-slate-300" size={32} />}
              </div>
              <div className="min-w-0">
                <h4 className="font-black text-black text-lg leading-tight uppercase tracking-tight truncate">{t.name}</h4>
                <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mt-1 truncate">{t.subject}</p>
              </div>
            </div>
            {t.homeroomClass && (
              <div className="flex items-center space-x-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-xl border border-indigo-100">
                <GraduationCap size={16} />
                <span className="text-[10px] font-black uppercase tracking-widest">Wali Kelas: {t.homeroomClass}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {(isAdding || editingTeacher) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4">
          <div className="bg-white rounded-[3rem] w-full max-w-lg shadow-3xl p-8 animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-8 border-b pb-4">
              <h3 className="text-2xl font-black text-black tracking-tight uppercase">
                {isAdding ? 'Guru Baru' : 'Edit Data Guru'}
              </h3>
              <button onClick={() => { setIsAdding(false); setEditingTeacher(null); }} className="w-10 h-10 flex items-center justify-center bg-slate-100 text-slate-400 rounded-full hover:bg-slate-200"><X size={20} /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-6">
              <div className="flex flex-col items-center">
                <div className="relative group cursor-pointer" onClick={() => document.getElementById('teacher-form-photo')?.click()}>
                  <div className="w-20 h-20 rounded-2xl bg-slate-100 border-2 border-slate-200 flex items-center justify-center overflow-hidden">
                    {formData.photo ? <img src={formData.photo} className="w-full h-full object-cover" /> : <Plus className="text-slate-300" />}
                  </div>
                  <input type="file" id="teacher-form-photo" hidden onChange={handlePhotoUpload} accept="image/*" />
                </div>
                <p className="text-[9px] font-black text-slate-400 mt-2 uppercase">Unggah Foto</p>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Nama Lengkap</label>
                <input type="text" required className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-black outline-none font-bold text-black" value={formData.name || ''} onChange={e => setFormData({ ...formData, name: e.target.value })} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Mata Pelajaran</label>
                <input type="text" required className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-black outline-none font-bold text-black" value={formData.subject || ''} onChange={e => setFormData({ ...formData, subject: e.target.value })} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Wali Kelas (Opsional)</label>
                <input type="text" placeholder="Contoh: XII-IPA-1" className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-black outline-none font-bold text-black" value={formData.homeroomClass || ''} onChange={e => setFormData({ ...formData, homeroomClass: e.target.value })} />
              </div>
              <button type="submit" className="w-full py-5 bg-black text-white rounded-[2rem] font-black uppercase tracking-widest text-[10px] shadow-xl flex items-center justify-center space-x-2">
                {editingTeacher ? <Save size={18} /> : <Plus size={18} />}
                <span>{editingTeacher ? 'Simpan Perubahan' : 'Tambahkan Guru'}</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherManager;
