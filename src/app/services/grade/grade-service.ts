import { Injectable } from '@angular/core';
import { Grade } from '../../models/grade';

@Injectable({
  providedIn: 'root',
})
export class GradeService {
  private readonly STORAGE_KEY = 'ebulletin_grades';
  private readonly defaultGrades: Grade[] = [
    {
      id: 1,
      studentId: 1,
      subjectId: 1,
      note: 15.5,
      appreciation: 'Tres bon devoir',
      periode: 'Semestre 1',
    },
    {
      id: 2,
      studentId: 2,
      subjectId: 2,
      note: 13,
      appreciation: 'Resultat correct',
      periode: 'Semestre 1',
    },
  ];

  constructor() {
    if (!localStorage.getItem(this.STORAGE_KEY)) {
      this.save(this.defaultGrades);
    }
  }

  getAll(): Grade[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? (JSON.parse(data) as Grade[]) : [];
  }

  getById(id: number): Grade | undefined {
    return this.getAll().find((grade) => grade.id === id);
  }

  create(payload: Omit<Grade, 'id'>): Grade {
    const grades = this.getAll();
    const grade: Grade = { id: Date.now(), ...payload };
    grades.push(grade);
    this.save(grades);
    return grade;
  }

  update(updatedGrade: Grade): Grade | undefined {
    const grades = this.getAll();
    const index = grades.findIndex((grade) => grade.id === updatedGrade.id);
    if (index === -1) {
      return undefined;
    }

    grades[index] = updatedGrade;
    this.save(grades);
    return updatedGrade;
  }

  delete(id: number): boolean {
    const grades = this.getAll();
    const filteredGrades = grades.filter((grade) => grade.id !== id);
    this.save(filteredGrades);
    return filteredGrades.length < grades.length;
  }

  private save(grades: Grade[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(grades));
  }
}
