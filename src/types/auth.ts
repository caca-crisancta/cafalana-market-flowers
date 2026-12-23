export type Role = 'admin' | 'manager' | 'owner';

export type Portal = 'admin' | 'manager' | 'owner';

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface DemoAccount extends SessionUser {
  username: string;
  demoPassword: string;
}