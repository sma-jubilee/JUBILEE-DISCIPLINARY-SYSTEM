
export enum RuleType {
  MERIT = 'MERIT',
  DEMERIT = 'DEMERIT'
}

export enum ViolationCategory {
  PENAMPILAN = 'PENAMPILAN DIRI',
  DISIPLIN = 'DISIPLIN DIRI',
  INTEGRITAS = 'INTEGRITAS DIRI',
  PERGAULAN = 'PERGAULAN',
  NONE = 'PRESTASI'
}

export interface Rule {
  id: string;
  description: string;
  points: number;
  type: RuleType;
  category: ViolationCategory;
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  photo?: string;
  homeroomClass?: string; // Class they manage as wali kelas
}

export interface PointRecord {
  id: string;
  studentId: string;
  ruleId: string;
  ruleDescription: string;
  pointsChanged: number;
  timestamp: string;
  location?: string;
  witness?: string;
  evidenceType?: 'photo' | 'video' | 'item' | 'none';
  evidenceData?: string; // base64 or description
  recorderId: string;
  recorderName: string;
}

export interface Student {
  id: string;
  fullName: string;
  className: string;
  currentPoints: number;
  history: PointRecord[];
  homeroomTeacherId?: string;
}

export enum ConsequenceLevel {
  EXCELLENT = 'EXCELLENT',
  SAFE = 'SAFE',
  PEMBINAAN = 'PEMBINAAN',
  SP1 = 'SP1',
  SP2 = 'SP2',
  SP3 = 'SP3',
  DO = 'DO'
}
