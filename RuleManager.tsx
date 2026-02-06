
import React, { useState } from 'react';
import { Rule, RuleType, ViolationCategory } from '../types';
import { Plus, Edit2, Trash2, Search, Filter, Info, Save, X } from 'lucide-react';

interface RuleManagerProps {
  rules: Rule[];
  onUpdateRules: (rules: Rule[]) => void;
}

const RuleManager: React.FC<RuleManagerProps> = ({ rules, onUpdateRules }) => {
  const [activeType, setActiveType] = useState<RuleType>(RuleType.DEMERIT);
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  
  const [formData, setFormData] = useState<Partial<Rule>>({});

  const filteredRules = rules.filter(r => r.type === activeType);

  const handleEdit = (rule: Rule) => {
    setFormData(rule);
    setIsEditing(rule.id);
  };

  const handleDelete = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus aturan ini?')) {
      onUpdateRules(rules.filter(r => r.id !== id));
    }
  };

  const handleSave = () => {
    if (!formData.description || formData.points === undefined) return;

    if (isAdding) {
      const newRule: Rule = {
        id: Date.now().toString(),
        description: formData.description || '',
        points: formData.points || 0,
        type: activeType,
        category: formData.category || ViolationCategory.PENAMPILAN,
      };
      onUpdateRules([...rules, newRule]);
    } else {
      onUpdateRules(rules.map(r => r.id === isEditing ? { ...r, ...formData } as Rule : r));
    }

    setIsEditing(null);
    setIsAdding(false);
    setFormData({});
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Pengaturan Sistem Poin</h2>
          <p className="text-slate-500">Kelola bobot poin untuk prestasi dan pelanggaran siswa.</p>
        </div>
        <button 
          onClick={() => { setIsAdding(true); setFormData({ category: ViolationCategory.PENAMPILAN, points: -1 }); }}
          className="bg-indigo-600 text-white px-4 py-2.5 rounded-xl font-semibold flex items-center justify-center space-x-2 shadow-lg shadow-indigo-200 hover:bg-indigo-700"
        >
          <Plus size={18} />
          <span>Aturan Baru</span>
        </button>
      </header>

      {/* Tabs */}
      <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm w-full md:w-fit">
        <button 
          onClick={() => setActiveType(RuleType.DEMERIT)}
          className={`px-6 py-2 rounded-lg font-semibold text-sm transition-all ${activeType === RuleType.DEMERIT ? 'bg-red-50 text-red-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Pelanggaran (Demerit)
        </button>
        <button 
          onClick={() => setActiveType(RuleType.MERIT)}
          className={`px-6 py-2 rounded-lg font-semibold text-sm transition-all ${activeType === RuleType.MERIT ? 'bg-green-50 text-green-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Penghargaan (Merit)
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredRules.map(rule => (
          <div key={rule.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative group">
            <div className="flex justify-between items-start mb-3">
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${rule.type === RuleType.MERIT ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {rule.category}
              </span>
              <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => handleEdit(rule)} className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-slate-50 rounded-lg">
                  <Edit2 size={14} />
                </button>
                <button onClick={() => handleDelete(rule.id)} className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-slate-50 rounded-lg">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
            <h4 className="text-slate-800 font-semibold mb-2 line-clamp-2 min-h-[3rem]">{rule.description}</h4>
            <div className="flex items-center justify-between">
              <div className="flex items-center text-slate-400 text-xs italic">
                <Info size={12} className="mr-1" />
                Bobot tetap
              </div>
              <span className={`text-lg font-bold ${rule.points > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {rule.points > 0 ? '+' : ''}{rule.points}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      {(isAdding || isEditing) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="text-xl font-bold">{isAdding ? 'Tambah Aturan Baru' : 'Edit Aturan'}</h3>
              <button onClick={() => { setIsAdding(false); setIsEditing(null); }} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Deskripsi Aturan</label>
                <textarea 
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none min-h-[100px]"
                  placeholder="Contoh: Menggunakan seragam tidak lengkap"
                  value={formData.description || ''}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Kategori</label>
                  <select 
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none appearance-none"
                    value={formData.category}
                    onChange={e => setFormData({ ...formData, category: e.target.value as ViolationCategory })}
                  >
                    {Object.values(ViolationCategory).map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Poin (Positif/Negatif)</label>
                  <input 
                    type="number"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                    value={formData.points}
                    onChange={e => setFormData({ ...formData, points: parseInt(e.target.value) })}
                  />
                </div>
              </div>
              <div className="pt-4 flex gap-3">
                <button 
                  onClick={() => { setIsAdding(false); setIsEditing(null); }}
                  className="flex-1 py-2.5 font-semibold text-slate-600 bg-slate-100 rounded-xl hover:bg-slate-200 transition-colors"
                >
                  Batal
                </button>
                <button 
                  onClick={handleSave}
                  className="flex-1 py-2.5 font-semibold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
                >
                  Simpan Aturan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RuleManager;
