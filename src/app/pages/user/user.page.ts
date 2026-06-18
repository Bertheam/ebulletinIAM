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
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { Student } from '../../models/student';
import { User, UserRole } from '../../models/user';
import { StudentService } from '../../services/student/student-service';
import { UserService } from '../../services/user/user-service';

type UserForm = Omit<User, 'id'>;

@Component({
  selector: 'app-user',
  templateUrl: './user.page.html',
  styleUrls: ['./user.page.scss'],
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
    IonTitle,
    IonToolbar,
    RouterLink,
    CommonModule,
    FormsModule,
  ],
})
export class UserPage implements OnInit {
  @ViewChild(IonContent) content?: IonContent;

  users: User[] = [];
  students: Student[] = [];
  form: UserForm = this.createEmptyForm();
  editingId: number | null = null;
  readonly roles: Array<{ value: UserRole; label: string }> = [
    { value: 'admin', label: 'Admin' },
    { value: 'enseignant', label: 'Enseignant' },
    { value: 'eleve', label: 'Eleve' },
  ];

  constructor(
    private readonly userService: UserService,
    private readonly studentService: StudentService,
  ) {}

  ngOnInit(): void {
    this.students = this.studentService.getAll();
    this.loadUsers();
  }

  saveUser(): void {
    const payload = {
      ...this.form,
      studentId: this.form.role === 'eleve' ? this.form.studentId : undefined,
    };

    if (this.editingId === null) {
      this.userService.create(payload);
    } else {
      this.userService.update({ id: this.editingId, ...payload });
    }

    this.loadUsers();
    this.resetForm();
  }

  editUser(user: User): void {
    const { id, ...formValues } = user;
    this.editingId = id;
    this.form = { ...formValues };
    this.content?.scrollToTop(500);
  }

  deleteUser(id: number): void {
    this.userService.delete(id);
    this.loadUsers();
    if (this.editingId === id) {
      this.resetForm();
    }
  }

  resetForm(): void {
    this.editingId = null;
    this.form = this.createEmptyForm();
  }

  maskPassword(password: string): string {
    return '*'.repeat(Math.max(password.length, 6));
  }

  getRoleLabel(role: UserRole): string {
    return this.roles.find((item) => item.value === role)?.label ?? role;
  }

  getStudentLabel(studentId?: number): string {
    if (!studentId) {
      return '-';
    }

    const student = this.students.find((item) => item.id === studentId);
    return student ? `${student.prenom} ${student.nom} (${student.matricule})` : '-';
  }

  private loadUsers(): void {
    this.users = this.userService.getAll();
  }

  private createEmptyForm(): UserForm {
    return {
      prenom: '',
      nom: '',
      username: '',
      password: '',
      role: 'admin',
      studentId: undefined,
    };
  }
}

@Component({
  selector: 'app-user-detail',
  templateUrl: './user-detail.page.html',
  styleUrls: ['./user-detail.page.scss'],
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
export class UserDetailPage implements OnInit {
  user?: User;
  errorMessage = '';

  private readonly route = inject(ActivatedRoute);
  private readonly userService = inject(UserService);
  private readonly studentService = inject(StudentService);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.user = this.userService.getById(id);
    this.errorMessage = this.user ? '' : 'Utilisateur introuvable.';
  }

  maskPassword(password: string): string {
    return '*'.repeat(Math.max(password.length, 6));
  }

  get roleLabel(): string {
    if (!this.user) {
      return '';
    }

    switch (this.user.role) {
      case 'admin':
        return 'Admin';
      case 'enseignant':
        return 'Enseignant';
      case 'eleve':
        return 'Eleve';
      default:
        return this.user.role;
    }
  }

  get studentLabel(): string {
    if (!this.user?.studentId) {
      return '-';
    }

    const student = this.studentService.getById(this.user.studentId);
    return student ? `${student.prenom} ${student.nom} (${student.matricule})` : '-';
  }
}
