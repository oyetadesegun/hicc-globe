'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Role = 'ADMIN' | 'DEPT_HEAD' | 'SUB_DEPT_HEAD' | 'COMMUNITY_HEAD' | 'SMALL_GROUP_HEAD' | 'MEMBER';

interface RoleContextType {
  role: Role;
  setRole: (role: Role) => void;
  roleName: string;
}

const roleNames: Record<Role, string> = {
  ADMIN: 'Super Admin',
  DEPT_HEAD: 'Department Head',
  SUB_DEPT_HEAD: 'Sub-Department Head',
  COMMUNITY_HEAD: 'Community Head',
  SMALL_GROUP_HEAD: 'Small Group Head',
  MEMBER: 'Regular Member',
};

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<Role>('ADMIN');

  useEffect(() => {
    const savedRole = localStorage.getItem('harvesters-role') as Role;
    if (savedRole && Object.keys(roleNames).includes(savedRole)) {
      setRoleState(savedRole);
    }
  }, []);

  const setRole = (newRole: Role) => {
    setRoleState(newRole);
    localStorage.setItem('harvesters-role', newRole);
  };

  return (
    <RoleContext.Provider value={{ role, setRole, roleName: roleNames[role] }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const context = useContext(RoleContext);
  if (context === undefined) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
}
