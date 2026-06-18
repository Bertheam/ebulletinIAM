import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonMenuButton,
  IonNote,
  IonRow,
  IonSelect,
  IonSelectOption,
  IonTextarea,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { ReportCard } from '../../models/report-card';
import { ReportCardService } from '../../services/report-card/report-card-service';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student/student-service';

type ReportCardForm = {
  studentId: number;
  moyenne: number;
  periode: string;
  rang: number;
  mention: string;
};

@Component({
  selector: 'app-report-card',
  templateUrl: './report-card.page.html',
  styleUrls: ['./report-card.page.scss'],
  standalone: true,
  imports: [
    IonBackButton,
    IonButton,
    IonButtons,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardSubtitle,
    IonCardTitle,
    IonCol,
    IonContent,
    IonGrid,
    IonHeader,
    IonInput,
    IonItem,
    IonLabel,
    IonList,
    IonMenuButton,
    IonNote,
    IonRow,
    IonSelect,
    IonSelectOption,
    IonTextarea,
    IonTitle,
    IonToolbar,
    RouterLink,
    CommonModule,
    FormsModule,
  ],
})
export class ReportCardPage implements OnInit {
  @ViewChild(IonContent) content?: IonContent;

  reportCards: ReportCard[] = [];
  students: Student[] = [];
  form: ReportCardForm = this.createEmptyForm();
  editingIndex: number | null = null;
  private currentLines: ReportCard['lines'] = [];

  constructor(
    private readonly reportCardService: ReportCardService,
    private readonly studentService: StudentService,
  ) {}

  ngOnInit(): void {
    this.students = this.studentService.getAll();
    this.form = this.createEmptyForm();
    this.loadReportCards();
  }

  saveReportCard(): void {
    const payload = this.buildReportCardPayload();
    if (!payload) {
      return;
    }

    if (this.editingIndex === null) {
      this.reportCardService.create(payload);
    } else {
      this.reportCardService.update(this.editingIndex, payload);
    }

    this.loadReportCards();
    this.resetForm();
  }

  editReportCard(reportCard: ReportCard, index: number): void {
    const student = this.students.find((item) => item.matricule === reportCard.matricule);
    this.editingIndex = index;
    this.currentLines = [...reportCard.lines];
    this.form = {
      studentId: student?.id ?? 0,
      moyenne: reportCard.moyenne,
      periode: reportCard.periode,
      rang: reportCard.rang,
      mention: reportCard.mention ?? '',
    };
    this.content?.scrollToTop(500);
  }

  deleteReportCard(index: number): void {
    this.reportCardService.delete(index);
    this.loadReportCards();
    if (this.editingIndex === index) {
      this.resetForm();
    }
  }

  resetForm(): void {
    this.editingIndex = null;
    this.currentLines = [];
    this.form = this.createEmptyForm();
  }

  getStudentLabel(reportCard: ReportCard): string {
    return `${reportCard.student} (${reportCard.matricule})`;
  }

  private loadReportCards(): void {
    this.reportCards = this.reportCardService.getAll();
  }

  private createEmptyForm(): ReportCardForm {
    return {
      studentId: this.students[0]?.id ?? 0,
      moyenne: 0,
      periode: 'Semestre 1',
      rang: 1,
      mention: '',
    };
  }

  private buildReportCardPayload(): ReportCard | undefined {
    const student = this.studentService.getById(this.form.studentId);
    if (!student) {
      return undefined;
    }

    return {
      student: `${student.prenom} ${student.nom}`,
      matricule: student.matricule,
      classe: student.classe,
      moyenne: this.form.moyenne,
      periode: this.form.periode,
      lines: [...this.currentLines],
      rang: this.form.rang,
      mention: this.form.mention.trim() || undefined,
    };
  }
}

@Component({
  selector: 'app-report-card-detail',
  templateUrl: './report-card-detail.page.html',
  styleUrls: ['./report-card-detail.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonBackButton,
    IonButtons,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardSubtitle,
    IonCardTitle,
    IonContent,
    IonHeader,
    IonItem,
    IonLabel,
    IonList,
    IonNote,
    IonTitle,
    IonToolbar,
  ],
})
export class ReportCardDetailPage implements OnInit {
  reportCard?: ReportCard;
  errorMessage = '';

  private readonly route = inject(ActivatedRoute);
  private readonly reportCardService = inject(ReportCardService);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.reportCard = this.reportCardService.getById(id);
    this.errorMessage = this.reportCard ? '' : 'Bulletin introuvable.';
  }

  get studentLabel(): string {
    if (!this.reportCard) {
      return '';
    }

    return `${this.reportCard.student} (${this.reportCard.matricule})`;
  }
}
