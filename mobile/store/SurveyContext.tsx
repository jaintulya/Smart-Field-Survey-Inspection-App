import { createContext, useContext, useCallback, useState } from 'react';

export interface Survey {
  site: string;
  client: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High';
  date: string;
  photo: string;
  contact: string;
  contactName: string;
  location: { lat: number; lng: number } | null;
  notes: string;
  submitted: boolean;
}

interface DraftAttachments {
  photo: string | null;
  location: { lat: number; lng: number } | null;
  contact: string | null;
  contactName: string;
}

const defaultSurveys: Survey[] = [
  { site: 'Green Valley Estate', client: 'Apex Developers', description: 'Site inspection for foundation', priority: 'High', date: 'Today, 10:30 AM', photo: '', contact: '9876543210', contactName: 'Rahul Sharma', location: { lat: 28.6139, lng: 77.209 }, notes: 'Check foundation depth', submitted: false },
  { site: 'North Gate Warehouse', client: 'Kumar Logistics', description: 'Warehouse structural audit', priority: 'Medium', date: 'Today, 09:15 AM', photo: '', contact: '', contactName: '', location: null, notes: '', submitted: false },
];

interface SurveyContextType {
  surveys: Survey[];
  draftAttachments: DraftAttachments;
  profilePicture: string | null;
  profileName: string;
  profileRole: string;
  profileBranch: string;
  profileYear: string;
  profileStudentId: string;
  profileEmail: string;
  addSurvey: (survey: Omit<Survey, 'submitted'>) => void;
  updateSurvey: (index: number, updates: Partial<Survey>) => void;
  removeSurvey: (index: number) => void;
  clearAllSurveys: () => void;
  setDraftAttachment: (key: keyof DraftAttachments, value: any) => void;
  clearDraftAttachments: () => void;
  setProfilePicture: (uri: string | null) => void;
  setProfileName: (v: string) => void;
  setProfileRole: (v: string) => void;
  setProfileBranch: (v: string) => void;
  setProfileYear: (v: string) => void;
  setProfileStudentId: (v: string) => void;
  setProfileEmail: (v: string) => void;
}

const SurveyContext = createContext<SurveyContextType | null>(null);

export function SurveyProvider({ children }: { children: React.ReactNode }) {
  const [surveys, setSurveys] = useState<Survey[]>([...defaultSurveys]);
  const [draftAttachments, setDraftAttachmentsState] = useState<DraftAttachments>({ photo: null, location: null, contact: null, contactName: '' });
  const [profilePicture, setProfilePictureState] = useState<string | null>(null);
  const [profileName, setProfileNameState] = useState('Tulya Jain');
  const [profileRole, setProfileRoleState] = useState('Field Inspector');
  const [profileBranch, setProfileBranchState] = useState('Computer Engineering');
  const [profileYear, setProfileYearState] = useState('2nd Year');
  const [profileStudentId, setProfileStudentIdState] = useState('CE2024008');
  const [profileEmail, setProfileEmailState] = useState('tulya.jain@example.com');

  const addSurvey = useCallback((survey: Partial<Survey> & { site: string; client: string; description: string }) => {
    setSurveys(prev => [{ ...survey, submitted: survey.submitted ?? false } as Survey, ...prev]);
    clearDraftAttachments();
  }, []);

  const updateSurvey = useCallback((index: number, updates: Partial<Survey>) => {
    setSurveys(prev => prev.map((s, i) => i === index ? { ...s, ...updates } : s));
  }, []);

  const removeSurvey = useCallback((index: number) => {
    setSurveys(prev => prev.filter((_, i) => i !== index));
  }, []);

  const clearAllSurveys = useCallback(() => {
    setSurveys([]);
  }, []);

  const setDraftAttachment = useCallback((key: keyof DraftAttachments, value: any) => {
    setDraftAttachmentsState(prev => ({ ...prev, [key]: value }));
  }, []);

  const clearDraftAttachments = useCallback(() => {
    setDraftAttachmentsState({ photo: null, location: null, contact: null, contactName: '' });
  }, []);

  const setProfilePicture = useCallback((uri: string | null) => {
    setProfilePictureState(uri);
  }, []);

  const setProfileName = useCallback((v: string) => setProfileNameState(v), []);
  const setProfileRole = useCallback((v: string) => setProfileRoleState(v), []);
  const setProfileBranch = useCallback((v: string) => setProfileBranchState(v), []);
  const setProfileYear = useCallback((v: string) => setProfileYearState(v), []);
  const setProfileStudentId = useCallback((v: string) => setProfileStudentIdState(v), []);
  const setProfileEmail = useCallback((v: string) => setProfileEmailState(v), []);

  return (
    <SurveyContext.Provider value={{ surveys, draftAttachments, profilePicture, profileName, profileRole, profileBranch, profileYear, profileStudentId, profileEmail, addSurvey, updateSurvey, removeSurvey, clearAllSurveys, setDraftAttachment, clearDraftAttachments, setProfilePicture, setProfileName, setProfileRole, setProfileBranch, setProfileYear, setProfileStudentId, setProfileEmail }}>
      {children}
    </SurveyContext.Provider>
  );
}

export function useSurvey() {
  const ctx = useContext(SurveyContext);
  if (!ctx) throw new Error('useSurvey must be used within SurveyProvider');
  return ctx;
}
