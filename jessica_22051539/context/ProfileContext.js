import { createContext, useState } from 'react';

export const ProfileContext = createContext();

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState({
    name: 'Ama Mensah',
    bio: 'Level 300 Computer Science student.',
    programme: 'BSc. Computer Science',
    index: '10912345',
    level: '300',
  });
  return (
    <ProfileContext.Provider value={{ profile, setProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}