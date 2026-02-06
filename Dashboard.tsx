
import React, { useState } from 'react';
import { Student } from '../types';
import { 
  Users, 
  AlertCircle, 
  Trophy, 
  ChevronRight,
  ShieldCheck,
  Clock,
  ArrowUpRight,
  Zap,
  Info
} from 'lucide-react';

interface DashboardProps {
  students: Student[];
  onViewStudents: () => void;
  onViewStudent: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ students, onViewStudents, onViewStudent }) => {
  const [statusFilter, setStatusFilter] = useState<string | null>(null);

  const getStatus = (pts: number) => {
    if (pts > 200) return { label: 'Prestasi', color: 'bg-green-600 text-white', desc: 'Poin sangat tinggi' };
    if (pts > 100) return { label: 'Aman', color: 'bg-indigo-600 text-white', desc: 'Kondisi stabil' };
    if (pts > 75) return { label: 'Pembinaan', color: 'bg-yellow-400 text-black', desc: 'Wali Kelas & BK' };
    if (pts > 50) return { label: 'SP 1', color: 'bg-orange-600 text-white', desc: 'Surat Peringatan 1' };
    if (pts > 25) return { label: 'SP 2', color: 'bg-red-600 text-white', desc: 'Surat Peringatan 2' };
    if (pts > 0) return { label: 'SP 3', color: 'bg-red-950 text-white', desc: 'Surat Peringatan 3' };
    return { label: 'DO', color: 'bg-black text-white', desc: 'Drop Out' };
  };

  const filteredStudents = statusFilter 
    ? students.filter(s => getStatus(s.currentPoints).label === statusFilter)
    : [...students].sort((a,b) => a.currentPoints - b.currentPoints).slice(0, 6);

  const stats = [
    { label: 'Prestasi', count: students.filter(s => s.currentPoints > 200).length, color: 'bg-green-50 text-green-700 border-green-200' },
    { label: 'Aman', count: students.filter(s => s.currentPoints > 100 && s.currentPoints <= 200).length, color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
    { label: 'Pembinaan', count: students.filter(s => s.currentPoints > 75 && s.currentPoints <= 100).length, color: 'bg-yellow-50 text-yellow-900 border-yellow-300' },
    { label: 'SP 1', count: students.filter(s => s.currentPoints > 50 && s.currentPoints <= 75).length, color: 'bg-orange-50 text-orange-700 border-orange-200' },
    { label: 'SP 2', count: students.filter(s => s.currentPoints > 25 && s.currentPoints <= 50).length, color: 'bg-red-50 text-red-700 border-red-200' },
    { label: 'SP 3', count: students.filter(s => s.currentPoints > 0 && s.currentPoints <= 25).length, color: 'bg-slate-900 text-white border-slate-900' },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-4xl font-black tracking-tight text-black">Dashboard Monitor</h2>
          <p className="text-slate-700 font-bold uppercase text-xs tracking-[0.2em]">Ketertiban Sekolah Jubilee</p>
        </div>
        <div className="flex bg-white p-3 rounded-2xl border border-slate-300 shadow-sm items-center space-x-4">
           <div className="text-right">
             <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Total Siswa</p>
             <p className="text-lg font-black text-black">{students.length} Orang</p>
           </div>
           <Users size={24} className="text-black" />
        </div>
      </header>

      {/* Status Buttons Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map(s => (
          <button 
            key={s.label}
            onClick={() => setStatusFilter(statusFilter === s.label ? null : s.label)}
            className={`p-4 rounded-3xl border-2 transition-all hover:scale-105 flex flex-col items-center justify-center space-y-1 ${s.color} ${statusFilter === s.label ? 'ring-4 ring-indigo-300 scale-105 border-indigo-500' : 'shadow-sm border-transparent'}`}
          >
            <span className="text-3xl font-black">{s.count}</span>
            <span className="text-[11px] font-black uppercase tracking-widest">{s.label}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 bg-white rounded-[2.5rem] border border-slate-300 shadow-xl shadow-slate-200/50 overflow-hidden">
          <div className="p-8 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h3 className="font-black text-xl tracking-tight text-black">{statusFilter ? `Siswa: ${statusFilter}` : 'Data Monitor Prioritas'}</h3>
                <p className="text-xs text-slate-700 font-black uppercase tracking-widest">Penjelasan detail per individu</p>
              </div>
            </div>
            {statusFilter && (
              <button onClick={() => setStatusFilter(null)} className="text-[10px] font-black text-indigo-700 uppercase underline decoration-2 underline-offset-4">Reset Filter</button>
            )}
          </div>

          <div className="divide-y divide-slate-200">
            {filteredStudents.length > 0 ? filteredStudents.map(student => {
              const info = getStatus(student.currentPoints);
              return (
                <div key={student.id} className="p-6 hover:bg-slate-50 transition-all flex items-center group cursor-pointer" onClick={() => onViewStudent(student.id)}>
                  <div className="w-14 h-14 rounded-2xl bg-black text-white flex items-center justify-center font-black text-xl border-2 border-white shadow-sm group-hover:bg-indigo-700 transition-all">
                    {student.fullName.charAt(0)}
                  </div>
                  <div className="ml-5 flex-1">
                    <h4 className="font-black text-black group-hover:text-indigo-700 transition-colors text-xl tracking-tight">{student.fullName}</h4>
                    <div className="flex items-center space-x-2 mt-1">
                       <span className="text-[10px] font-black bg-slate-200 text-black px-3 py-1 rounded-full uppercase tracking-tighter">{student.className}</span>
                       <span className="text-[10px] font-black text-slate-600 italic">{info.desc}</span>
                    </div>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="font-black text-3xl text-black leading-none">{student.currentPoints}</p>
                    <span className={`text-[9px] px-3 py-1 rounded-full font-black uppercase tracking-[0.1em] shadow-sm inline-block ${info.color}`}>
                      {info.label}
                    </span>
                  </div>
                </div>
              );
            }) : (
              <div className="p-20 text-center flex flex-col items-center">
                <Info size={40} className="mb-2 text-slate-300" />
                <p className="text-sm font-black text-slate-400 uppercase tracking-widest">Tidak ada data untuk filter ini</p>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-black rounded-[2.5rem] p-8 text-white shadow-2xl">
            <Zap size={32} className="mb-6 text-yellow-400" />
            <h3 className="text-2xl font-black mb-2 tracking-tighter">Pusat Informasi</h3>
            <p className="text-slate-300 text-sm font-bold leading-relaxed mb-8 uppercase tracking-tight">Monitor ketertiban secara disiplin untuk menjaga nama baik Jubilee.</p>
            <button onClick={onViewStudents} className="w-full py-5 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-200 transition-colors shadow-lg">Daftar Lengkap Siswa</button>
          </div>
          
          <div className="bg-white rounded-[2rem] border-2 border-slate-200 p-8 shadow-sm">
             <div className="flex items-center space-x-3 mb-4">
                <Clock size={20} className="text-black" />
                <h4 className="text-xs font-black uppercase tracking-widest text-black underline decoration-indigo-500 decoration-2">Tips Penggunaan</h4>
             </div>
             <p className="text-xs text-black leading-relaxed font-bold uppercase tracking-tight">Gunakan filter status di atas untuk melihat detail per kategori SP secara instan.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
