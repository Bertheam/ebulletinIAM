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
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { Subject } from '../../models/subject';
import { SubjectService } from '../../services/subject/subject-service';

type SubjectForm = Omit<Subject, 'id'>;

@Component({
  selector: 'app-subjects',
  templateUrl: './subjects.page.html',
  styleUrls: ['./subjects.page.scss'],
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
export class SubjectsPage implements OnInit {
  @ViewChild(IonContent) content?: IonContent;

  subjects: Subject[] = [];
  form: SubjectForm = this.createEmptyForm();
  editingId: number | null = null;

  constructor(private readonly subjectService: SubjectService) {}

  ngOnInit(): void {
    this.loadSubjects();
  }

  saveSubject(): void {
    if (this.editingId === null) {
      this.subjectService.create(this.form);
    } else {
      this.subjectService.update({ id: this.editingId, ...this.form });
    }

    this.loadSubjects();
    this.resetForm();
  }

  editSubject(subject: Subject): void {
    const { id, ...formValues } = subject;
    this.editingId = id;
    this.form = { ...formValues };
    this.content?.scrollToTop(500);
  }

  deleteSubject(id: number): void {
    this.subjectService.delete(id);
    this.loadSubjects();
    if (this.editingId === id) {
      this.resetForm();
    }
  }

  resetForm(): void {
    this.editingId = null;
    this.form = this.createEmptyForm();
  }

  private loadSubjects(): void {
    this.subjects = this.subjectService.getAll();
  }

  private createEmptyForm(): SubjectForm {
    return {
      code: '',
      libelle: '',
      coefficient: 1,
    };
  }
}

@Component({
  selector: 'app-subject-detail',
  templateUrl: './subject-detail.page.html',
  styleUrls: ['./subject-detail.page.scss'],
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
export class SubjectDetailPage implements OnInit {
  subject?: Subject;
  errorMessage = '';

  private readonly route = inject(ActivatedRoute);
  private readonly subjectService = inject(SubjectService);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.subject = this.subjectService.getById(id);
    this.errorMessage = this.subject ? '' : 'Matiere introuvable.';
  }
}
