
import React, { useState } from 'react';
import { Student, Teacher } from '../types';
import { 
  Search, 
  UserPlus, 
  ChevronRight, 
  X,
  Trash2,
  GraduationCap,
  Edit,
  Save
} from 'lucide-react';

interface StudentListProps {
  students: Student[];
  teachers: Teacher[];
  onAddStudent: (name: string, className: string, teacherId?: string) => void;
  onUpdateStudent: (student: Student) => void;
  onDeleteStudent: (id: string) => void;
  onSelectStudent: (id: string) => void;
}

const StudentList: React.FC<StudentListProps> = ({ students, teachers, onAddStudent, onUpdateStudent, onDeleteStudent, onSelectStudent }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [classFilter, setClassFilter] = useState('All');
  const [isAdding, setIsAdding] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  
  // Form States
  const [formData, setFormData] = useState({ name: '', class: '', wali: '' });

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.fullName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClass = classFilter === 'All' || student.className === classFilter;
    return matchesSearch && matchesClass;
  });

  const uniqueClasses = Array.from(new Set(students.map(s => s.className))).sort();

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.class) {
      onAddStudent(formData.name, formData.class, formData.wali || undefined);
      setFormData({ name: '', class: '', wali: '' });
      setIsAdding(false);
    }
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingStudent && formData.name && formData.class) {
      onUpdateStudent({
        ...editingStudent,
        fullName: formData.name,
        className: formData.class,
        homeroomTeacherId: formData.wali || undefined
      });
      setEditingStudent(null);
      setFormData({ name: '', class: '', wali: '' });
    }
  };

  const startEdit = (s: Student) => {
    setEditingStudent(s);
    setFormData({ 
      name: s.fullName, 
      class: s.className, 
      wali: s.homeroomTeacherId || '' 
    });
  };

  const getConsequenceStyle = (pts: number) => {
    if (pts > 200) return 'text-green-700 bg-green-50 border-green-200';
    if (pts > 100) return 'text-indigo-700 bg-indigo-50 border-indigo-200';
    if (pts > 75) return 'text-yellow-800 bg-yellow-100 border-yellow-300';
    if (pts > 50) return 'text-orange-700 bg-orange-100 border-orange-300';
    return 'text-red-700 bg-red-100 border-red-300';
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-4xl font-black text-black tracking-tighter uppercase">Siswa Jubilee</h2>
          <p className="text-slate-600 font-bold uppercase text-[10px] tracking-[0.2em]">Manajemen Poin & Wali Kelas</p>
        </div>
        <button onClick={() => { setIsAdding(true); setFormData({name:'', class:'', wali:''}); }} className="bg-black text-white px-8 py-5 rounded-[1.5rem] font-black flex items-center justify-center space-x-3 shadow-xl hover:bg-slate-800 transition-all uppercase tracking-widest text-[10px]">
          <UserPlus size={18} />
          <span>Tambah Siswa</span>
        </button>
      </div>

      {/* Class Filters */}
      <div className="bg-white p-3 rounded-[2rem] border-2 border-slate-200 shadow-sm flex flex-wrap gap-2 items-center">
        <button onClick={() => setClassFilter('All')} className={`px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-[0.15em] transition-all ${classFilter === 'All' ? 'bg-black text-white shadow-md' : 'text-slate-400 hover:bg-slate-50'}`}>Semua Kelas</button>
        {uniqueClasses.map(c => (
          <button key={c} onClick={() => setClassFilter(c)} className={`px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-[0.15em] transition-all ${classFilter === c ? 'bg-black text-white shadow-md' : 'text-slate-400 hover:bg-slate-50'}`}>{c}</button>
        ))}
        <div className="ml-auto w-full md:w-64 relative mt-2 md:mt-0">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
          <input 
            type="text" placeholder="Cari nama..."
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-black outline-none transition-all font-bold text-xs"
            value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border-2 border-slate-200 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-slate-600 text-[10px] uppercase tracking-[0.2em] font-black border-b border-slate-200">
                <th className="px-8 py-6">Profil Siswa</th>
                <th className="px-8 py-6">Status Poin</th>
                <th className="px-8 py-6">Wali Kelas (Homeroom)</th>
                <th className="px-8 py-6 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.length > 0 ? filteredStudents.map(student => {
                const homeroom = teachers.find(t => t.id === student.homeroomTeacherId);
                return (
                  <tr key={student.id} className="hover:bg-slate-50 transition-all group">
                    <td className="px-8 py-6 cursor-pointer" onClick={() => onSelectStudent(student.id)}>
                      <div className="flex items-center">
                        <div className="w-12 h-12 rounded-[1rem] bg-black text-white flex items-center justify-center font-black text-xl border-2 border-white shadow-md group-hover:scale-110 transition-transform">
                          {student.fullName.charAt(0)}
                        </div>
                        <div className="ml-5">
                          <p className="font-black text-black text-lg tracking-tight leading-none mb-1 group-hover:text-indigo-600">{student.fullName}</p>
                          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{student.className}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className={`inline-flex px-5 py-2 rounded-2xl font-black text-xl border-2 ${getConsequenceStyle(student.currentPoints)}`}>
                        {student.currentPoints}
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      {homeroom ? (
                        <div className="flex items-center space-x-3">
                           <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center border-2 border-white shadow-sm overflow-hidden shrink-0">
                              {homeroom.photo ? <img src={homeroom.photo} className="w-full h-full object-cover" /> : <GraduationCap size={18} className="text-slate-400" />}
                           </div>
                           <div className="min-w-0">
                             <p className="text-[11px] font-black text-black uppercase truncate tracking-tight leading-none">{homeroom.name}</p>
                             <p className="text-[9px] font-bold text-indigo-600 uppercase tracking-tighter truncate mt-1">Guru {homeroom.subject}</p>
                           </div>
                        </div>
                      ) : (
                        <span className="text-[10px] font-bold text-slate-300 italic">Belum ditentukan</span>
                      )}
                    </td>
                    <td className="px-8 py-6 text-right">
                       <div className="flex items-center justify-end space-x-2">
                         <button 
                           onClick={(e) => { e.stopPropagation(); startEdit(student); }} 
                           className="p-3 text-slate-400 hover:text-black hover:bg-slate-100 rounded-2xl transition-all"
                           title="Edit Data Siswa"
                         >
                           <Edit size={18} />
                         </button>
                         <button 
                           onClick={(e) => { 
                             e.preventDefault();
                             e.stopPropagation(); 
                             onDeleteStudent(student.id); 
                           }} 
                           className="p-3 text-red-300 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all"
                           title="Hapus Siswa"
                         >
                           <Trash2 size={18} />
                         </button>
                         <button 
                           onClick={() => onSelectStudent(student.id)} 
                           className="p-3 text-black bg-slate-100 hover:bg-black hover:text-white rounded-2xl transition-all shadow-sm"
                         >
                           <ChevronRight size={18} />
                         </button>
                       </div>
                    </td>
                  </tr>
                );
              }) : (
                <tr><td colSpan={4} className="px-8 py-20 text-center text-slate-300 font-black uppercase tracking-widest text-xs">Siswa tidak ditemukan</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Add / Edit */}
      {(isAdding || editingStudent) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4">
          <div className="bg-white rounded-[3rem] w-full max-w-md shadow-3xl p-8 animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-8 border-b pb-4">
              <h3 className="text-2xl font-black text-black tracking-tight uppercase">
                {isAdding ? 'Siswa Baru' : 'Edit Siswa'}
              </h3>
              <button onClick={() => { setIsAdding(false); setEditingStudent(null); }} className="w-10 h-10 flex items-center justify-center bg-slate-100 text-slate-400 rounded-full hover:bg-slate-200"><X size={20} /></button>
            </div>
            <form onSubmit={isAdding ? handleAddSubmit : handleEditSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Nama Lengkap</label>
                <input type="text" required placeholder="Nama Siswa" className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-black outline-none font-bold" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Kelas Jubilee</label>
                <input type="text" required placeholder="Contoh: XII-IPA-1" className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-black outline-none font-bold" value={formData.class} onChange={e => setFormData({ ...formData, class: e.target.value })} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Wali Kelas (Homeroom)</label>
                <select 
                  className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-black outline-none font-bold appearance-none cursor-pointer" 
                  value={formData.wali} 
                  onChange={e => setFormData({ ...formData, wali: e.target.value })}
                >
                  <option value="">Pilih Wali Kelas (Opsional)</option>
                  {teachers.map(t => <option key={t.id} value={t.id}>{t.name} ({t.subject})</option>)}
                </select>
              </div>
              <button type="submit" className="w-full py-5 bg-black text-white rounded-[2rem] font-black uppercase tracking-widest text-[11px] shadow-2xl hover:scale-105 transition-all flex items-center justify-center space-x-2">
                {isAdding ? <UserPlus size={18} /> : <Save size={18} />}
                <span>{isAdding ? 'Registrasi Siswa' : 'Simpan Perubahan'}</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentList;
