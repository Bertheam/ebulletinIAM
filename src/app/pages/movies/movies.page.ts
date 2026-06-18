import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonBadge,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonChip,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonIcon,
  IonImg,
  IonItem,
  IonLabel,
  IonList,
  IonMenuButton,
  IonNote,
  IonRow,
  IonSearchbar,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { addIcons } from 'ionicons';
import { calendarOutline, globeOutline, languageOutline, pencilOutline, peopleOutline, trophyOutline, videocamOutline } from 'ionicons/icons';
import { Movie } from '../../models/movie';
import { MovieService } from '../../services/movie/movie-service';
import { catchError, debounceTime, distinctUntilChanged, of, Subject, Subscription, switchMap, tap } from 'rxjs';

export { MovieDetailPage } from './movie-detail.page';

@Component({
  selector: 'app-movies',
  templateUrl: './movies.page.html',
  styleUrls: ['./movies.page.scss'],
  standalone: true,
  imports: [
    IonBadge,
    IonButtons,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardSubtitle,
    IonCardTitle,
    IonChip,
    IonCol,
    IonContent,
    IonGrid,
    IonHeader,
    IonIcon,
    IonImg,
    IonItem,
    IonLabel,
    IonList,
    IonMenuButton,
    IonNote,
    IonRow,
    IonSearchbar,
    IonTitle,
    IonToolbar,
    RouterLink,
    CommonModule,
    FormsModule,
  ],
})
export class MoviesPage implements OnInit, OnDestroy {
  movies: Movie[] = [];
  selectedMovie?: Movie;
  errorMessage = '';
  searchQuery = 'guardians';
  isLoading = false;

  private readonly searchSubject = new Subject<string>();
  private searchSubscription?: Subscription;

  constructor(private readonly movieService: MovieService) {
    addIcons({
      calendarOutline,
      globeOutline,
      languageOutline,
      pencilOutline,
      peopleOutline,
      trophyOutline,
      videocamOutline,
    });
  }

  ngOnInit(): void {
    this.searchSubscription = this.searchSubject
      .pipe(
        debounceTime(400),
        distinctUntilChanged(),
        tap(() => {
          this.isLoading = true;
          this.errorMessage = '';
        }),
        switchMap((query) =>
          this.movieService.searchMovies(query).pipe(
            catchError(() => {
              this.errorMessage = "Impossible de charger les films depuis l'API.";
              return of([]);
            }),
          ),
        ),
      )
      .subscribe((movies) => {
        this.movies = movies;
        this.selectedMovie = movies[0];
        this.isLoading = false;
      });

    this.searchSubject.next(this.searchQuery);
  }

  ngOnDestroy(): void {
    this.searchSubscription?.unsubscribe();
  }

  onSearchChange(query: string | null | undefined): void {
    this.searchQuery = query ?? '';
    this.searchSubject.next(this.searchQuery);
  }

  get genreChips(): string[] {
    return this.selectedMovie?.genre.split(',').map((genre) => genre.trim()).filter(Boolean) ?? [];
  }
}
