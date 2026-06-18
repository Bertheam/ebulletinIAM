import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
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
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student/student-service';

export { StudentDetailPage } from './student-detail.page';

type StudentForm = Omit<Student, 'id'>;

@Component({
  selector: 'app-students',
  templateUrl: './students.page.html',
  styleUrls: ['./students.page.scss'],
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
    IonTitle,
    IonToolbar,
    RouterLink,
    CommonModule,
    FormsModule,
  ],
})
export class StudentsPage implements OnInit {
  @ViewChild(IonContent) content?: IonContent;

  students: Student[] = [];
  form: StudentForm = this.createEmptyForm();
  editingId: number | null = null;

  constructor(private readonly studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  saveStudent(): void {
    if (this.editingId === null) {
      this.studentService.create(this.form);
    } else {
      this.studentService.update({ id: this.editingId, ...this.form });
    }

    this.loadStudents();
    this.resetForm();
  }

  editStudent(student: Student): void {
    const { id, ...formValues } = student;
    this.editingId = id;
    this.form = { ...formValues };
    this.content?.scrollToTop(500);
  }

  deleteStudent(id: number): void {
    this.studentService.delete(id);
    this.loadStudents();
    if (this.editingId === id) {
      this.resetForm();
    }
  }

  resetForm(): void {
    this.editingId = null;
    this.form = this.createEmptyForm();
  }

  private loadStudents(): void {
    this.students = this.studentService.getAll();
  }

  private createEmptyForm(): StudentForm {
    return {
      matricule: '',
      nom: '',
      prenom: '',
      classe: '',
      dateNaissance: '',
    };
  }
}
