import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import {
  IonBackButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonImg,
  IonItem,
  IonLabel,
  IonList,
  IonNote,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { Movie } from '../../models/movie';
import { MovieService } from '../../services/movie/movie-service';

@Component({
  selector: 'app-movie-detail',
  templateUrl: './movie-detail.page.html',
  styleUrls: ['./movie-detail.page.scss'],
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
    IonImg,
    IonItem,
    IonLabel,
    IonList,
    IonNote,
    IonTitle,
    IonToolbar,
  ],
})
export class MovieDetailPage implements OnInit {
  movie?: Movie;
  errorMessage = '';

  private readonly route = inject(ActivatedRoute);
  private readonly movieService = inject(MovieService);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadMovie(id);
  }

  private loadMovie(id: number): void {
    const existingMovie = this.movieService.getById(id);
    if (existingMovie) {
      this.movie = existingMovie;
      return;
    }

    this.movieService.fetchMovies().subscribe({
      next: (movies) => {
        this.movie = movies.find((movie) => movie.id === id);
        this.errorMessage = this.movie ? '' : 'Film introuvable.';
      },
      error: () => {
        this.errorMessage = "Impossible de charger le film depuis l'API.";
      },
    });
  }
}
