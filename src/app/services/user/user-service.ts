import { Injectable } from '@angular/core';
import { User } from '../../models/user';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly STORAGE_KEY = 'ebulletin_users';
  private readonly defaultUsers: User[] = [
    {
      id: 1,
      username: 'admin',
      password: 'admin123',
      role: 'admin',
      prenom: 'Super',
      nom: 'Admin',
    },
    {
      id: 2,
      username: 'amina.diop',
      password: 'secret123',
      role: 'eleve',
      prenom: 'Amina',
      nom: 'Diop',
      studentId: 1,
    },
  ];

  constructor() {
    if (!localStorage.getItem(this.STORAGE_KEY)) {
      this.save(this.defaultUsers);
    }
  }

  getAll(): User[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? (JSON.parse(data) as User[]) : [];
  }

  getById(id: number): User | undefined {
    return this.getAll().find((user) => user.id === id);
  }

  create(payload: Omit<User, 'id'>): User {
    const users = this.getAll();
    const user: User = { id: Date.now(), ...payload };
    users.push(user);
    this.save(users);
    return user;
  }

  update(updatedUser: User): User | undefined {
    const users = this.getAll();
    const index = users.findIndex((user) => user.id === updatedUser.id);
    if (index === -1) {
      return undefined;
    }

    users[index] = updatedUser;
    this.save(users);
    return updatedUser;
  }

  delete(id: number): boolean {
    const users = this.getAll();
    const filteredUsers = users.filter((user) => user.id !== id);
    this.save(filteredUsers);
    return filteredUsers.length < users.length;
  }

  private save(users: User[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(users));
  }
}
