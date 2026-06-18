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

type ReportCardForm = Omit<ReportCard, 'id'>;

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
  editingId: number | null = null;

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
    if (this.editingId === null) {
      this.reportCardService.create(this.form);
    } else {
      this.reportCardService.update({ id: this.editingId, ...this.form });
    }

    this.loadReportCards();
    this.resetForm();
  }

  editReportCard(reportCard: ReportCard): void {
    const { id, ...formValues } = reportCard;
    this.editingId = id;
    this.form = { ...formValues };
    this.content?.scrollToTop(500);
  }

  deleteReportCard(id: number): void {
    this.reportCardService.delete(id);
    this.loadReportCards();
    if (this.editingId === id) {
      this.resetForm();
    }
  }

  resetForm(): void {
    this.editingId = null;
    this.form = this.createEmptyForm();
  }

  getStudentLabel(studentId: number): string {
    const student = this.students.find((item) => item.id === studentId);
    return student ? `${student.prenom} ${student.nom} (${student.matricule})` : `Etudiant #${studentId}`;
  }

  private loadReportCards(): void {
    this.reportCards = this.reportCardService.getAll();
  }

  private createEmptyForm(): ReportCardForm {
    return {
      studentId: this.students[0]?.id ?? 0,
      moyenne: 0,
      rang: 1,
      appreciation: '',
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
  private readonly studentService = inject(StudentService);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.reportCard = this.reportCardService.getById(id);
    this.errorMessage = this.reportCard ? '' : 'Bulletin introuvable.';
  }

  get studentLabel(): string {
    if (!this.reportCard) {
      return '';
    }

    const student = this.studentService.getById(this.reportCard.studentId);
    return student ? `${student.prenom} ${student.nom} (${student.matricule})` : `Etudiant #${this.reportCard.studentId}`;
  }
}
