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
import { Grade } from '../../models/grade';
import { Student } from '../../models/student';
import { Subject } from '../../models/subject';
import { GradeService } from '../../services/grade/grade-service';
import { StudentService } from '../../services/student/student-service';
import { SubjectService } from '../../services/subject/subject-service';

type GradeForm = Omit<Grade, 'id'>;

@Component({
  selector: 'app-grades',
  templateUrl: './grades.page.html',
  styleUrls: ['./grades.page.scss'],
  standalone: true,
  imports: [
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
export class GradesPage implements OnInit {
  @ViewChild(IonContent) content?: IonContent;

  grades: Grade[] = [];
  students: Student[] = [];
  subjects: Subject[] = [];
  form: GradeForm = this.createEmptyForm();
  editingId: number | null = null;

  constructor(
    private readonly gradeService: GradeService,
    private readonly studentService: StudentService,
    private readonly subjectService: SubjectService,
  ) {}

  ngOnInit(): void {
    this.students = this.studentService.getAll();
    this.subjects = this.subjectService.getAll();
    this.form = this.createEmptyForm();
    this.loadGrades();
  }

  saveGrade(): void {
    if (this.editingId === null) {
      this.gradeService.create(this.form);
    } else {
      this.gradeService.update({ id: this.editingId, ...this.form });
    }

    this.loadGrades();
    this.resetForm();
  }

  editGrade(grade: Grade): void {
    const { id, ...formValues } = grade;
    this.editingId = id;
    this.form = { ...formValues };
    this.content?.scrollToTop(500);
  }

  deleteGrade(id: number): void {
    this.gradeService.delete(id);
    this.loadGrades();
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

  getSubjectLabel(subjectId: number): string {
    const subject = this.subjects.find((item) => item.id === subjectId);
    return subject ? `${subject.libelle} (${subject.code})` : `Matiere #${subjectId}`;
  }

  private loadGrades(): void {
    this.grades = this.gradeService.getAll();
  }

  private createEmptyForm(): GradeForm {
    return {
      studentId: this.students[0]?.id ?? 0,
      subjectId: this.subjects[0]?.id ?? 0,
      note: 0,
      appreciation: '',
      periode: 'Semestre 1',
    };
  }
}

@Component({
  selector: 'app-grade-detail',
  templateUrl: './grade-detail.page.html',
  styleUrls: ['./grade-detail.page.scss'],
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
export class GradeDetailPage implements OnInit {
  grade?: Grade;
  errorMessage = '';

  private readonly route = inject(ActivatedRoute);
  private readonly gradeService = inject(GradeService);
  private readonly studentService = inject(StudentService);
  private readonly subjectService = inject(SubjectService);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.grade = this.gradeService.getById(id);
    this.errorMessage = this.grade ? '' : 'Note introuvable.';
  }

  get studentLabel(): string {
    if (!this.grade) {
      return '';
    }

    const student = this.studentService.getById(this.grade.studentId);
    return student ? `${student.prenom} ${student.nom} (${student.matricule})` : `Etudiant #${this.grade.studentId}`;
  }

  get subjectLabel(): string {
    if (!this.grade) {
      return '';
    }

    const subject = this.subjectService.getById(this.grade.subjectId);
    return subject ? `${subject.libelle} (${subject.code})` : `Matiere #${this.grade.subjectId}`;
  }
}
