import { useState, useEffect, createContext, useContext, ReactNode } from 'react';

interface GuestProfile {
  id: string;
  full_name: string;
  email: string;
  stream?: string;
  isGuest: true;
}

interface GuestContextType {
  isGuestMode: boolean;
  guestProfile: GuestProfile | null;
  enterGuestMode: (name?: string) => void;
  exitGuestMode: () => void;
  updateGuestProfile: (updates: Partial<GuestProfile>) => void;
}

const GuestContext = createContext<GuestContextType | undefined>(undefined);

const GUEST_STORAGE_KEY = 'pathfinder_guest_profile';

export function GuestProvider({ children }: { children: ReactNode }) {
  const [guestProfile, setGuestProfile] = useState<GuestProfile | null>(null);
  const [isGuestMode, setIsGuestMode] = useState(false);

  // Load guest profile from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(GUEST_STORAGE_KEY);
    if (stored) {
      try {
        const profile = JSON.parse(stored);
        if (profile.isGuest) {
          setGuestProfile(profile);
          setIsGuestMode(true);
        }
      } catch (e) {
        localStorage.removeItem(GUEST_STORAGE_KEY);
      }
    }
  }, []);

  const enterGuestMode = (name?: string) => {
    const profile: GuestProfile = {
      id: `guest_${Date.now()}`,
      full_name: name || 'Guest Explorer',
      email: 'guest@pathfinder.demo',
      isGuest: true,
    };
    setGuestProfile(profile);
    setIsGuestMode(true);
    localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(profile));
  };

  const exitGuestMode = () => {
    setGuestProfile(null);
    setIsGuestMode(false);
    localStorage.removeItem(GUEST_STORAGE_KEY);
    localStorage.removeItem('quizAnswers');
  };

  const updateGuestProfile = (updates: Partial<GuestProfile>) => {
    if (!guestProfile) return;
    const updated = { ...guestProfile, ...updates };
    setGuestProfile(updated);
    localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(updated));
  };

  return (
    <GuestContext.Provider value={{
      isGuestMode,
      guestProfile,
      enterGuestMode,
      exitGuestMode,
      updateGuestProfile,
    }}>
      {children}
    </GuestContext.Provider>
  );
}

export function useGuestMode() {
  const context = useContext(GuestContext);
  if (context === undefined) {
    throw new Error('useGuestMode must be used within a GuestProvider');
  }
  return context;
}
