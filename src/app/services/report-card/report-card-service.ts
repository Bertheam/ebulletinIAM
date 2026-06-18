import { Injectable } from '@angular/core';
import { ReportCard } from '../../models/report-card';

@Injectable({
  providedIn: 'root',
})
export class ReportCardService {
  private readonly STORAGE_KEY = 'ebulletin_report_cards';
  private readonly defaultReportCards: ReportCard[] = [
    {
      student: 'Amina Diop',
      matricule: 'STU001',
      classe: 'L3 GL',
      moyenne: 14.5,
      periode: 'Semestre 1',
      rang: 2,
      mention: 'Bien',
      lines: [],
    },
    {
      student: 'Moussa Fall',
      matricule: 'STU002',
      classe: 'L2 RT',
      moyenne: 12.75,
      periode: 'Semestre 1',
      rang: 5,
      mention: 'Assez bien',
      lines: [],
    },
  ];

  constructor() {
    if (!localStorage.getItem(this.STORAGE_KEY)) {
      this.save(this.defaultReportCards);
    }
  }

  getAll(): ReportCard[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? (JSON.parse(data) as ReportCard[]) : [];
  }

  getById(id: number): ReportCard | undefined {
    return this.getAll()[id];
  }

  create(payload: ReportCard): ReportCard {
    const reportCards = this.getAll();
    reportCards.push(payload);
    this.save(reportCards);
    return payload;
  }

  update(index: number, updatedReportCard: ReportCard): ReportCard | undefined {
    const reportCards = this.getAll();
    if (index < 0 || index >= reportCards.length) {
      return undefined;
    }

    reportCards[index] = updatedReportCard;
    this.save(reportCards);
    return updatedReportCard;
  }

  delete(id: number): boolean {
    const reportCards = this.getAll();
    if (id < 0 || id >= reportCards.length) {
      return false;
    }

    reportCards.splice(id, 1);
    this.save(reportCards);
    return true;
  }

  private save(reportCards: ReportCard[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(reportCards));
  }
}
