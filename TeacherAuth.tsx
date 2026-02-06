
import React, { useState } from 'react';
import { Teacher } from '../types';
import { UserCircle, Camera, CheckCircle2, School } from 'lucide-react';

interface TeacherAuthProps {
  onAuth: (teacher: Teacher) => void;
}

const TeacherAuth: React.FC<TeacherAuthProps> = ({ onAuth }) => {
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [homeroomClass, setHomeroomClass] = useState('');
  const [photo, setPhoto] = useState<string | undefined>();

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPhoto(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && subject) {
      const newTeacher: Teacher = {
        id: 't-' + Date.now(),
        name,
        subject,
        homeroomClass: homeroomClass || undefined,
        photo
      };
      onAuth(newTeacher);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100 p-8 md:p-12 animate-in zoom-in-95 duration-500">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center text-white mx-auto mb-6 shadow-xl shadow-indigo-100">
            <School size={40} />
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Identitas Pengajar</h2>
          <p className="text-slate-500 font-medium text-sm mt-2">Selamat datang di Sistem Jubilee</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-col items-center mb-6">
            <div className="relative group cursor-pointer" onClick={() => document.getElementById('teacher-photo')?.click()}>
              <div className="w-24 h-24 rounded-full bg-slate-100 border-4 border-white shadow-md flex items-center justify-center overflow-hidden">
                {photo ? <img src={photo} alt="Preview" className="w-full h-full object-cover" /> : <UserCircle size={48} className="text-slate-300" />}
              </div>
              <div className="absolute bottom-0 right-0 bg-indigo-600 text-white p-2 rounded-full shadow-lg border-2 border-white group-hover:scale-110 transition-transform">
                <Camera size={16} />
              </div>
              <input type="file" id="teacher-photo" hidden onChange={handlePhotoUpload} accept="image/*" />
            </div>
            <p className="text-[10px] font-black text-slate-400 mt-3 uppercase tracking-widest">Klik untuk ganti foto</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Nama Lengkap & Gelar</label>
              <input 
                type="text" required placeholder="Contoh: Drs. Heru Wijaya"
                className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-100 outline-none font-bold transition-all mt-1"
                value={name} onChange={e => setName(e.target.value)}
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Mata Pelajaran / Posisi</label>
              <input 
                type="text" required placeholder="Contoh: Guru Fisika / Staf TU"
                className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-100 outline-none font-bold transition-all mt-1"
                value={subject} onChange={e => setSubject(e.target.value)}
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Wali Kelas (Jika Ada)</label>
              <input 
                type="text" placeholder="Contoh: XII-IPA-1 (Kosongkan jika bukan)"
                className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-100 outline-none font-bold transition-all mt-1"
                value={homeroomClass} onChange={e => setHomeroomClass(e.target.value)}
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-5 bg-indigo-600 text-white rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95 flex items-center justify-center space-x-2"
          >
            <CheckCircle2 size={18} />
            <span>MASUK KE SISTEM</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default TeacherAuth;
