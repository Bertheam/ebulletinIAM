import { Injectable } from '@angular/core';
import { Student } from '../../models/student';
import { getNextId, loadCollection, saveCollection } from '../shared/local-storage.util';

const STORAGE_KEY = 'ebulletin.students';
const DEFAULT_STUDENTS: Student[] = [
  {
    id: 1,
    matricule: 'STU001',
    nom: 'Diop',
    prenom: 'Amina',
    classe: 'L3 GL',
    dateNaissance: '2002-04-15',
  },
  {
    id: 2,
    matricule: 'STU002',
    nom: 'Fall',
    prenom: 'Moussa',
    classe: 'L2 RT',
    dateNaissance: '2001-11-03',
  },
];

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private students: Student[] = loadCollection(STORAGE_KEY, DEFAULT_STUDENTS);
  private nextId = getNextId(this.students);

  getAll(): Student[] {
    return [...this.students];
  }

  getById(id: number): Student | undefined {
    return this.students.find((student) => student.id === id);
  }

  create(payload: Omit<Student, 'id'>): Student {
    const student: Student = { id: this.nextId++, ...payload };
    this.students = [...this.students, student];
    this.persist();
    return student;
  }

  update(updatedStudent: Student): Student | undefined {
    const index = this.students.findIndex((student) => student.id === updatedStudent.id);
    if (index === -1) {
      return undefined;
    }

    this.students = this.students.map((student) =>
      student.id === updatedStudent.id ? updatedStudent : student,
    );
    this.persist();
    return this.students[index];
  }

  delete(id: number): boolean {
    const initialLength = this.students.length;
    this.students = this.students.filter((student) => student.id !== id);
    if (this.students.length < initialLength) {
      this.persist();
    }
    return this.students.length < initialLength;
  }

  private persist(): void {
    saveCollection(STORAGE_KEY, this.students);
  }
}
