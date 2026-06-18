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
import { User } from '../../models/user';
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
  form: UserForm = this.createEmptyForm();
  editingId: number | null = null;
  readonly roles = ['ADMIN', 'GESTIONNAIRE', 'ENSEIGNANT', 'ETUDIANT'];

  constructor(private readonly userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  saveUser(): void {
    if (this.editingId === null) {
      this.userService.create(this.form);
    } else {
      this.userService.update({ id: this.editingId, ...this.form });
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

  private loadUsers(): void {
    this.users = this.userService.getAll();
  }

  private createEmptyForm(): UserForm {
    return {
      username: '',
      password: '',
      role: '',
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

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.user = this.userService.getById(id);
    this.errorMessage = this.user ? '' : 'Utilisateur introuvable.';
  }

  maskPassword(password: string): string {
    return '*'.repeat(Math.max(password.length, 6));
  }
}
