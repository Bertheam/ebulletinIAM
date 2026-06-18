export type UserRole = 'enseignant' | 'eleve' | 'admin';

export interface User {
  id: number;
  username: string;
  password: string;
  role: UserRole;
  prenom: string;
  nom: string;
  studentId?: number;
}
