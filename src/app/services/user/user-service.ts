import { Injectable } from '@angular/core';
import { User } from '../../models/user';
import { getNextId, loadCollection, saveCollection } from '../shared/local-storage.util';

const STORAGE_KEY = 'ebulletin.users';
const DEFAULT_USERS: User[] = [
  { id: 1, username: 'admin', password: 'admin123', role: 'ADMIN' },
  { id: 2, username: 'gestionnaire', password: 'secret', role: 'GESTIONNAIRE' },
];

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private users: User[] = loadCollection(STORAGE_KEY, DEFAULT_USERS);
  private nextId = getNextId(this.users);

  getAll(): User[] {
    return [...this.users];
  }

  getById(id: number): User | undefined {
    return this.users.find((user) => user.id === id);
  }

  create(payload: Omit<User, 'id'>): User {
    const user: User = { id: this.nextId++, ...payload };
    this.users = [...this.users, user];
    this.persist();
    return user;
  }

  update(updatedUser: User): User | undefined {
    const index = this.users.findIndex((user) => user.id === updatedUser.id);
    if (index === -1) {
      return undefined;
    }

    this.users = this.users.map((user) =>
      user.id === updatedUser.id ? updatedUser : user,
    );
    this.persist();
    return this.users[index];
  }

  delete(id: number): boolean {
    const initialLength = this.users.length;
    this.users = this.users.filter((user) => user.id !== id);
    if (this.users.length < initialLength) {
      this.persist();
    }
    return this.users.length < initialLength;
  }

  private persist(): void {
    saveCollection(STORAGE_KEY, this.users);
  }
}
