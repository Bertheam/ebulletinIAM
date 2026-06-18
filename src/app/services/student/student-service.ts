import { Injectable } from '@angular/core';
import { Student } from '../../models/student';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private readonly STORAGE_KEY = 'ebulletin_students';
  private readonly defaultStudents: Student[] = [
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

  constructor() {
    if (!localStorage.getItem(this.STORAGE_KEY)) {
      this.save(this.defaultStudents);
    }
  }

  getAll(): Student[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? (JSON.parse(data) as Student[]) : [];
  }

  getById(id: number): Student | undefined {
    return this.getAll().find((student) => student.id === id);
  }

  create(payload: Omit<Student, 'id'>): Student {
    const students = this.getAll();
    const student: Student = { id: Date.now(), ...payload };
    students.push(student);
    this.save(students);
    return student;
  }

  add(payload: Omit<Student, 'id'>): Student {
    return this.create(payload);
  }

  update(updatedStudent: Student): Student | undefined {
    const students = this.getAll();
    const index = students.findIndex((student) => student.id === updatedStudent.id);
    if (index === -1) {
      return undefined;
    }

    students[index] = updatedStudent;
    this.save(students);
    return updatedStudent;
  }

  delete(id: number): boolean {
    const students = this.getAll();
    const filteredStudents = students.filter((student) => student.id !== id);
    this.save(filteredStudents);
    return filteredStudents.length < students.length;
  }

  search(query: string): Student[] {
    const q = query.trim().toLowerCase();
    return this.getAll().filter((student) =>
      student.nom.toLowerCase().includes(q) ||
      student.prenom.toLowerCase().includes(q) ||
      student.matricule.toLowerCase().includes(q) ||
      student.classe.toLowerCase().includes(q),
    );
  }

  private save(students: Student[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(students));
  }
}
