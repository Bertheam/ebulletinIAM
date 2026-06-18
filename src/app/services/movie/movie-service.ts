import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Movie } from '../../models/movie';
import { forkJoin, map, Observable, of, switchMap, tap } from 'rxjs';

interface OmdbMovieResponse {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  Response: 'True' | 'False';
  Error?: string;
}

interface OmdbSearchItem {
  imdbID: string;
}

interface OmdbSearchResponse {
  Search?: OmdbSearchItem[];
  Response: 'True' | 'False';
  Error?: string;
}

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private readonly apiUrl = 'https://www.omdbapi.com/';
  private readonly apiKey = 'e6eae6f9';
  private movies: Movie[] = [];

  private nextId = 1;

  constructor(private readonly http: HttpClient) {}

  fetchMovies(query = 'guardians'): Observable<Movie[]> {
    return this.searchMovies(query);
  }

  searchMovies(query: string): Observable<Movie[]> {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) {
      this.movies = [];
      this.nextId = 1;
      return of([]);
    }

    return this.http
      .get<OmdbSearchResponse>(`${this.apiUrl}?s=${encodeURIComponent(trimmedQuery)}&apikey=${this.apiKey}`)
      .pipe(
        switchMap((response) => {
          if (response.Response === 'False') {
            throw new Error(response.Error || 'Erreur lors du chargement du film');
          }

          const results = response.Search ?? [];
          if (results.length === 0) {
            return of([]);
          }

          return forkJoin(
            results.map((item, index) =>
              this.http
                .get<OmdbMovieResponse>(`${this.apiUrl}?i=${item.imdbID}&apikey=${this.apiKey}`)
                .pipe(map((detail) => this.mapOmdbMovie(detail, index + 1))),
            ),
          );
        }),
        tap((movies) => {
          this.movies = movies;
          this.nextId = movies.length + 1;
        }),
      );
  }

  getAll(): Movie[] {
    return [...this.movies];
  }

  getById(id: number): Movie | undefined {
    return this.movies.find((movie) => movie.id === id);
  }

  create(payload: Omit<Movie, 'id'>): Movie {
    const movie: Movie = { id: this.nextId++, ...payload };
    this.movies = [...this.movies, movie];
    return movie;
  }

  update(updatedMovie: Movie): Movie | undefined {
    const index = this.movies.findIndex((movie) => movie.id === updatedMovie.id);
    if (index === -1) {
      return undefined;
    }

    this.movies = this.movies.map((movie) =>
      movie.id === updatedMovie.id ? updatedMovie : movie,
    );
    return this.movies[index];
  }

  delete(id: number): boolean {
    const initialLength = this.movies.length;
    this.movies = this.movies.filter((movie) => movie.id !== id);
    return this.movies.length < initialLength;
  }

  private mapOmdbMovie(response: OmdbMovieResponse, id: number): Movie {
    return {
      id,
      title: response.Title,
      year: response.Year,
      rated: response.Rated,
      released: response.Released,
      runtime: response.Runtime,
      genre: response.Genre,
      director: response.Director,
      writer: response.Writer,
      actors: response.Actors,
      plot: response.Plot,
      language: response.Language,
      country: response.Country,
      awards: response.Awards,
      poster: response.Poster,
    };
  }
}
