import { Injectable } from '@angular/core';
import { Grade } from '../../models/grade';
import { getNextId, loadCollection, saveCollection } from '../shared/local-storage.util';

const STORAGE_KEY = 'ebulletin.grades';
const DEFAULT_GRADES: Grade[] = [
  { id: 1, studentId: 1, subjectId: 1, note: 15.5 },
  { id: 2, studentId: 2, subjectId: 2, note: 13 },
];

@Injectable({
  providedIn: 'root',
})
export class GradeService {
  private grades: Grade[] = loadCollection(STORAGE_KEY, DEFAULT_GRADES);
  private nextId = getNextId(this.grades);

  getAll(): Grade[] {
    return [...this.grades];
  }

  getById(id: number): Grade | undefined {
    return this.grades.find((grade) => grade.id === id);
  }

  create(payload: Omit<Grade, 'id'>): Grade {
    const grade: Grade = { id: this.nextId++, ...payload };
    this.grades = [...this.grades, grade];
    this.persist();
    return grade;
  }

  update(updatedGrade: Grade): Grade | undefined {
    const index = this.grades.findIndex((grade) => grade.id === updatedGrade.id);
    if (index === -1) {
      return undefined;
    }

    this.grades = this.grades.map((grade) =>
      grade.id === updatedGrade.id ? updatedGrade : grade,
    );
    this.persist();
    return this.grades[index];
  }

  delete(id: number): boolean {
    const initialLength = this.grades.length;
    this.grades = this.grades.filter((grade) => grade.id !== id);
    if (this.grades.length < initialLength) {
      this.persist();
    }
    return this.grades.length < initialLength;
  }

  private persist(): void {
    saveCollection(STORAGE_KEY, this.grades);
  }
}
