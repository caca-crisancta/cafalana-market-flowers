import type { DemoAccount } from '../types/auth';

// DEMO ONLY — these credentials exist solely for the prototype.
// Production must authenticate against a secure backend; never ship passwords in frontend code.
export const demoAccounts: DemoAccount[] = [
{ id: 'USR-001', name: 'Nadia Putri', email: 'admin@cafalana.demo', username: 'admin', role: 'admin', demoPassword: 'demo-admin' },
{ id: 'USR-002', name: 'Raka Pratama', email: 'manager@cafalana.demo', username: 'manager', role: 'manager', demoPassword: 'demo-manager' },
{ id: 'USR-003', name: 'Owner Cafalana', email: 'owner@cafalana.demo', username: 'owner', role: 'owner', demoPassword: 'demo-owner' }];