import { Injectable } from '@angular/core';
import { ReportCard } from '../../models/report-card';
import { getNextId, loadCollection, saveCollection } from '../shared/local-storage.util';

const STORAGE_KEY = 'ebulletin.report-cards';
const DEFAULT_REPORT_CARDS: ReportCard[] = [
  { id: 1, studentId: 1, moyenne: 14.5, rang: 2, appreciation: 'Bon travail' },
  { id: 2, studentId: 2, moyenne: 12.75, rang: 5, appreciation: 'Peut mieux faire' },
];

@Injectable({
  providedIn: 'root',
})
export class ReportCardService {
  private reportCards: ReportCard[] = loadCollection(STORAGE_KEY, DEFAULT_REPORT_CARDS);
  private nextId = getNextId(this.reportCards);

  getAll(): ReportCard[] {
    return [...this.reportCards];
  }

  getById(id: number): ReportCard | undefined {
    return this.reportCards.find((reportCard) => reportCard.id === id);
  }

  create(payload: Omit<ReportCard, 'id'>): ReportCard {
    const reportCard: ReportCard = { id: this.nextId++, ...payload };
    this.reportCards = [...this.reportCards, reportCard];
    this.persist();
    return reportCard;
  }

  update(updatedReportCard: ReportCard): ReportCard | undefined {
    const index = this.reportCards.findIndex((reportCard) => reportCard.id === updatedReportCard.id);
    if (index === -1) {
      return undefined;
    }

    this.reportCards = this.reportCards.map((reportCard) =>
      reportCard.id === updatedReportCard.id ? updatedReportCard : reportCard,
    );
    this.persist();
    return this.reportCards[index];
  }

  delete(id: number): boolean {
    const initialLength = this.reportCards.length;
    this.reportCards = this.reportCards.filter((reportCard) => reportCard.id !== id);
    if (this.reportCards.length < initialLength) {
      this.persist();
    }
    return this.reportCards.length < initialLength;
  }

  private persist(): void {
    saveCollection(STORAGE_KEY, this.reportCards);
  }
}
