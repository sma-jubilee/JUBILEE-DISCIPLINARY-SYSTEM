
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Student, 
  Rule, 
  PointRecord, 
  RuleType, 
  ViolationCategory, 
  Teacher 
} from './types';
import { 
  INITIAL_STUDENT_POINTS, 
  DEFAULT_RULES 
} from './constants';
import { 
  Users, 
  LayoutDashboard, 
  Settings,
  Menu,
  X,
  School,
  LogOut,
  UserCircle,
  UserCog
} from 'lucide-react';

// Components
import Dashboard from './components/Dashboard';
import StudentList from './components/StudentList';
import RuleManager from './components/RuleManager';
import StudentDetail from './components/StudentDetail';
import TeacherAuth from './components/TeacherAuth';
import TeacherProfile from './components/TeacherProfile';
import TeacherManager from './components/TeacherManager';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'students' | 'rules' | 'detail' | 'profile' | 'teachers'>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [students, setStudents] = useState<Student[]>([]);
  const [rules, setRules] = useState<Rule[]>(DEFAULT_RULES);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [currentTeacher, setCurrentTeacher] = useState<Teacher | null>(null);
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);

  // Initialize data
  useEffect(() => {
    const savedStudents = localStorage.getItem('jubilee_students');
    const savedRules = localStorage.getItem('jubilee_rules');
    const savedTeacher = localStorage.getItem('jubilee_current_teacher');
    const savedTeachers = localStorage.getItem('jubilee_teachers');
    
    if (savedStudents) setStudents(JSON.parse(savedStudents));
    else {
      const initial = [
        { id: '1', fullName: 'Budi Santoso', className: 'X-IPA-1', currentPoints: 150, history: [], homeroomTeacherId: 't1' },
        { id: '2', fullName: 'Siti Aminah', className: 'XI-IPS-2', currentPoints: 150, history: [], homeroomTeacherId: 't2' },
        { id: '3', fullName: 'John Doe', className: 'XII-IPA-3', currentPoints: 65, history: [] },
      ];
      setStudents(initial);
      localStorage.setItem('jubilee_students', JSON.stringify(initial));
    }
    
    if (savedRules) setRules(JSON.parse(savedRules));
    
    if (savedTeachers) setTeachers(JSON.parse(savedTeachers));
    else {
       const initialTeachers = [
         { id: 't1', name: 'Drs. Ahmad', subject: 'Matematika', homeroomClass: 'X-IPA-1' },
         { id: 't2', name: 'Ibu Ratna', subject: 'Bahasa Inggris', homeroomClass: 'XI-IPS-2' }
       ];
       setTeachers(initialTeachers);
       localStorage.setItem('jubilee_teachers', JSON.stringify(initialTeachers));
    }

    if (savedTeacher) setCurrentTeacher(JSON.parse(savedTeacher));
  }, []);

  // Persistent storage sync
  useEffect(() => { 
    if (students.length > 0 || localStorage.getItem('jubilee_students')) {
      localStorage.setItem('jubilee_students', JSON.stringify(students)); 
    }
  }, [students]);

  useEffect(() => { localStorage.setItem('jubilee_rules', JSON.stringify(rules)); }, [rules]);
  useEffect(() => { localStorage.setItem('jubilee_current_teacher', JSON.stringify(currentTeacher)); }, [currentTeacher]);
  useEffect(() => { localStorage.setItem('jubilee_teachers', JSON.stringify(teachers)); }, [teachers]);

  const selectedStudent = useMemo(() => 
    students.find(s => s.id === selectedStudentId), 
    [students, selectedStudentId]
  );

  if (!currentTeacher) {
    return <TeacherAuth onAuth={(t) => {
      setCurrentTeacher(t);
      setTeachers(prev => {
        if (prev.find(existing => existing.id === t.id)) return prev;
        return [...prev, t];
      });
    }} />;
  }

  const handleAddStudent = (name: string, className: string, homeroomTeacherId?: string) => {
    const newStudent: Student = {
      id: 's-' + Date.now().toString(),
      fullName: name,
      className: className,
      currentPoints: INITIAL_STUDENT_POINTS,
      history: [],
      homeroomTeacherId
    };
    setStudents(prev => [...prev, newStudent]);
  };

  const handleUpdateStudent = (updatedStudent: Student) => {
    setStudents(prev => prev.map(s => s.id === updatedStudent.id ? updatedStudent : s));
  };

  const handleDeleteStudent = (id: string) => {
    const studentToDelete = students.find(s => s.id === id);
    if (!studentToDelete) return;

    const confirmed = window.confirm(`PERINGATAN: Hapus data "${studentToDelete.fullName}" secara permanen? Tindakan ini tidak bisa dibatalkan.`);
    
    if (confirmed) {
      setStudents(prev => {
        const filtered = prev.filter(s => s.id !== id);
        // Explicitly update storage to ensure it's gone
        localStorage.setItem('jubilee_students', JSON.stringify(filtered));
        return filtered;
      });
      if (selectedStudentId === id) setSelectedStudentId(null);
    }
  };

  const handleRecordPoint = (studentId: string, rule: Rule, recordData: Partial<PointRecord>) => {
    setStudents(prev => prev.map(student => {
      if (student.id === studentId) {
        const newRecord: PointRecord = {
          id: Date.now().toString(),
          studentId,
          ruleId: rule.id,
          ruleDescription: rule.description,
          pointsChanged: rule.points,
          timestamp: new Date().toISOString(),
          recorderId: currentTeacher.id,
          recorderName: currentTeacher.name,
          ...recordData
        };
        return {
          ...student,
          currentPoints: student.currentPoints + rule.points,
          history: [newRecord, ...student.history]
        };
      }
      return student;
    }));
  };

  const handleUpdateProfile = (updatedTeacher: Teacher) => {
    setCurrentTeacher(updatedTeacher);
    setTeachers(prev => prev.map(t => t.id === updatedTeacher.id ? updatedTeacher : t));
    setActiveTab('dashboard');
  };

  const navigateToDetail = (id: string) => {
    setSelectedStudentId(id);
    setActiveTab('detail');
  };

  return (
    <div className="flex h-screen bg-slate-100 text-black overflow-hidden font-inter">
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 bg-white rounded-lg shadow-md border border-slate-300">
          {sidebarOpen ? <X size={24} className="text-black" /> : <Menu size={24} className="text-black" />}
        </button>
      </div>

      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-300 transform transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-full flex flex-col">
          <div className="p-6 flex items-center space-x-3 border-b border-slate-100">
            <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center text-white shadow-lg">
              <School size={24} />
            </div>
            <div>
              <h1 className="font-black text-lg leading-tight text-black tracking-tighter">JUBILEE</h1>
              <p className="text-[10px] text-black font-black uppercase tracking-widest">Disiplin System</p>
            </div>
          </div>

          <nav className="flex-1 px-4 space-y-2 mt-6">
            <SidebarItem icon={<LayoutDashboard size={20} />} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => { setActiveTab('dashboard'); setSidebarOpen(false); }} />
            <SidebarItem icon={<Users size={20} />} label="Data Siswa" active={activeTab === 'students' || activeTab === 'detail'} onClick={() => { setActiveTab('students'); setSidebarOpen(false); }} />
            <SidebarItem icon={<UserCog size={20} />} label="Admin Guru" active={activeTab === 'teachers'} onClick={() => { setActiveTab('teachers'); setSidebarOpen(false); }} />
            <SidebarItem icon={<Settings size={20} />} label="Aturan Sistem" active={activeTab === 'rules'} onClick={() => { setActiveTab('rules'); setSidebarOpen(false); }} />
          </nav>

          <div className="p-4 border-t border-slate-200 bg-slate-50">
            <div 
              onClick={() => setActiveTab('profile')}
              className="flex items-center space-x-3 p-3 rounded-2xl bg-white border-2 border-slate-200 cursor-pointer hover:border-black transition-all group"
            >
              <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center overflow-hidden border border-slate-300 shrink-0">
                 {currentTeacher.photo ? <img src={currentTeacher.photo} alt="Avatar" className="w-full h-full object-cover" /> : <UserCircle className="text-white" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-black truncate uppercase tracking-tight text-black group-hover:text-indigo-600">{currentTeacher.name}</p>
                <p className="text-[9px] text-slate-700 truncate font-black uppercase">{currentTeacher.subject}</p>
              </div>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentTeacher(null); 
                  localStorage.removeItem('jubilee_current_teacher');
                }} 
                className="text-slate-400 hover:text-red-600 transition-colors"
              >
                <LogOut size={16} />
              </button>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 lg:ml-64 overflow-y-auto">
        <div className="max-w-7xl mx-auto p-6 lg:p-10">
          {activeTab === 'dashboard' && <Dashboard students={students} onViewStudents={() => setActiveTab('students')} onViewStudent={navigateToDetail} />}
          {activeTab === 'students' && <StudentList students={students} teachers={teachers} onAddStudent={handleAddStudent} onUpdateStudent={handleUpdateStudent} onDeleteStudent={handleDeleteStudent} onSelectStudent={navigateToDetail} />}
          {activeTab === 'rules' && <RuleManager rules={rules} onUpdateRules={setRules} />}
          {activeTab === 'teachers' && <TeacherManager teachers={teachers} onUpdateTeachers={setTeachers} />}
          {activeTab === 'profile' && <TeacherProfile teacher={currentTeacher} onUpdate={handleUpdateProfile} />}
          {activeTab === 'detail' && selectedStudent && <StudentDetail student={selectedStudent} rules={rules} onRecordPoint={handleRecordPoint} onBack={() => setActiveTab('students')} />}
        </div>
      </main>
    </div>
  );
};

const SidebarItem: React.FC<{ icon: React.ReactNode; label: string; active: boolean; onClick: () => void; }> = ({ icon, label, active, onClick }) => (
  <button onClick={onClick} className={`w-full flex items-center space-x-3 px-4 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all ${active ? 'bg-black text-white shadow-xl' : 'text-slate-600 hover:bg-slate-200 hover:text-black'}`}>
    <span className={active ? 'text-white' : 'text-slate-400'}>{icon}</span>
    <span>{label}</span>
  </button>
);

export default App;
