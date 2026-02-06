
import React, { useState } from 'react';
import { Teacher } from '../types';
import { UserCircle, Camera, CheckCircle2, User } from 'lucide-react';

interface TeacherProfileProps {
  teacher: Teacher;
  onUpdate: (updated: Teacher) => void;
}

const TeacherProfile: React.FC<TeacherProfileProps> = ({ teacher, onUpdate }) => {
  const [name, setName] = useState(teacher.name);
  const [subject, setSubject] = useState(teacher.subject);
  const [homeroomClass, setHomeroomClass] = useState(teacher.homeroomClass || '');
  const [photo, setPhoto] = useState(teacher.photo);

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
    onUpdate({
      ...teacher,
      name,
      subject,
      homeroomClass: homeroomClass || undefined,
      photo
    });
  };

  return (
    <div className="max-w-2xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white rounded-[3rem] border-2 border-slate-200 shadow-2xl overflow-hidden p-10">
        <header className="mb-10 text-center">
          <h2 className="text-3xl font-black text-black tracking-tighter uppercase">Profil Pengajar</h2>
          <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.2em] mt-2">Update Identitas Anda di Jubilee</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="flex flex-col items-center">
            <div className="relative group cursor-pointer" onClick={() => document.getElementById('profile-photo')?.click()}>
              <div className="w-32 h-32 rounded-[2.5rem] bg-slate-100 border-4 border-slate-200 shadow-inner flex items-center justify-center overflow-hidden transition-all group-hover:border-black">
                {photo ? <img src={photo} alt="Profile" className="w-full h-full object-cover" /> : <UserCircle size={64} className="text-slate-300" />}
              </div>
              <div className="absolute -bottom-2 -right-2 bg-black text-white p-3 rounded-2xl shadow-xl border-2 border-white group-hover:scale-110 transition-transform">
                <Camera size={20} />
              </div>
              <input type="file" id="profile-photo" hidden onChange={handlePhotoUpload} accept="image/*" />
            </div>
            <p className="text-[10px] font-black text-slate-400 mt-4 uppercase tracking-[0.2em]">Klik foto untuk mengganti</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Nama & Gelar</label>
              <input 
                type="text" required
                className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-100 focus:border-black outline-none font-bold text-black transition-all"
                value={name} onChange={e => setName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Mata Pelajaran</label>
              <input 
                type="text" required
                className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-100 focus:border-black outline-none font-bold text-black transition-all"
                value={subject} onChange={e => setSubject(e.target.value)}
              />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Wali Kelas (Homeroom Class)</label>
              <input 
                type="text" placeholder="Contoh: XII-IPA-1 (Biarkan kosong jika bukan)"
                className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-100 focus:border-black outline-none font-bold text-black transition-all"
                value={homeroomClass} onChange={e => setHomeroomClass(e.target.value)}
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-6 bg-black text-white rounded-[2rem] font-black text-sm uppercase tracking-[0.2em] shadow-2xl hover:bg-slate-800 transition-all active:scale-95 flex items-center justify-center space-x-3"
          >
            <CheckCircle2 size={24} />
            <span>Simpan Perubahan Profil</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default TeacherProfile;
