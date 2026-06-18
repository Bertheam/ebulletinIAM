import { Injectable } from '@angular/core';
import { Subject } from '../../models/subject';
import { getNextId, loadCollection, saveCollection } from '../shared/local-storage.util';

const STORAGE_KEY = 'ebulletin.subjects';
const DEFAULT_SUBJECTS: Subject[] = [
  { id: 1, code: 'MAT101', libelle: 'Mathematiques', coefficient: 4 },
  { id: 2, code: 'INF201', libelle: 'Programmation Web', coefficient: 5 },
];

@Injectable({
  providedIn: 'root',
})
export class SubjectService {
  private subjects: Subject[] = loadCollection(STORAGE_KEY, DEFAULT_SUBJECTS);
  private nextId = getNextId(this.subjects);

  getAll(): Subject[] {
    return [...this.subjects];
  }

  getById(id: number): Subject | undefined {
    return this.subjects.find((subject) => subject.id === id);
  }

  create(payload: Omit<Subject, 'id'>): Subject {
    const subject: Subject = { id: this.nextId++, ...payload };
    this.subjects = [...this.subjects, subject];
    this.persist();
    return subject;
  }

  update(updatedSubject: Subject): Subject | undefined {
    const index = this.subjects.findIndex((subject) => subject.id === updatedSubject.id);
    if (index === -1) {
      return undefined;
    }

    this.subjects = this.subjects.map((subject) =>
      subject.id === updatedSubject.id ? updatedSubject : subject,
    );
    this.persist();
    return this.subjects[index];
  }

  delete(id: number): boolean {
    const initialLength = this.subjects.length;
    this.subjects = this.subjects.filter((subject) => subject.id !== id);
    if (this.subjects.length < initialLength) {
      this.persist();
    }
    return this.subjects.length < initialLength;
  }

  private persist(): void {
    saveCollection(STORAGE_KEY, this.subjects);
  }
}
