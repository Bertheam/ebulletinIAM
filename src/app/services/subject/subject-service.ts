import { Injectable } from '@angular/core';
import { Subject } from '../../models/subject';

@Injectable({
  providedIn: 'root',
})
export class SubjectService {
  private readonly STORAGE_KEY = 'ebulletin_subjects';
  private readonly defaultSubjects: Subject[] = [
    { id: 1, code: 'MAT101', libelle: 'Mathematiques', coefficient: 4 },
    { id: 2, code: 'INF201', libelle: 'Programmation Web', coefficient: 5 },
  ];

  constructor() {
    if (!localStorage.getItem(this.STORAGE_KEY)) {
      this.save(this.defaultSubjects);
    }
  }

  getAll(): Subject[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? (JSON.parse(data) as Subject[]) : [];
  }

  getById(id: number): Subject | undefined {
    return this.getAll().find((subject) => subject.id === id);
  }

  create(payload: Omit<Subject, 'id'>): Subject {
    const subjects = this.getAll();
    const subject: Subject = { id: Date.now(), ...payload };
    subjects.push(subject);
    this.save(subjects);
    return subject;
  }

  update(updatedSubject: Subject): Subject | undefined {
    const subjects = this.getAll();
    const index = subjects.findIndex((subject) => subject.id === updatedSubject.id);
    if (index === -1) {
      return undefined;
    }

    subjects[index] = updatedSubject;
    this.save(subjects);
    return updatedSubject;
  }

  delete(id: number): boolean {
    const subjects = this.getAll();
    const filteredSubjects = subjects.filter((subject) => subject.id !== id);
    this.save(filteredSubjects);
    return filteredSubjects.length < subjects.length;
  }

  private save(subjects: Subject[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(subjects));
  }
}
