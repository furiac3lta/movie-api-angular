
import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { MovieService } from '../../core/services/movie-service';
import { FavoritesService } from '../../core/services/favorites.service';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    MatCardModule,
    MatButtonModule,
    RouterLink
  ],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css'
})
export class MovieCard implements OnChanges {

  @Input() movie!: any;
  @Input() showRemoveButton = false;

  @Output() removed = new EventEmitter<number>();

  movieDetails: any;
  director = '';
  actor = '';
  private previousMovieId?: number;

  constructor(
    private movieService: MovieService,
    private favoritesService: FavoritesService
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    const movieId = this.movie?.id;
    if (!movieId || this.previousMovieId === movieId) return;

    this.previousMovieId = movieId;
    this.loadMovie(movieId);
  }

  loadMovie(movieId: number): void {
    this.movieService.getMovieDetails(movieId).subscribe(data => {
      this.movieDetails = data;
    });

    this.movieService.getMovieCredits(movieId).subscribe(credits => {
      this.director = credits.crew?.find((c: any) => c.job === 'Director')?.name || '';
      this.actor = credits.cast?.[0]?.name || '';
    });
  }

  truncate(text: string, max: number): string {
    if (!text) return '';
    return text.length > max ? text.slice(0, max) + '…' : text;
  }

  isFav(): boolean {
    return this.favoritesService.isFavorite(this.movie?.id);
  }

  toggleFavorite(): void {
    this.favoritesService.toggle(this.movie);
  }

  removeFavorite(): void {
    this.favoritesService.remove(this.movie.id);
    this.removed.emit(this.movie.id);
  }
}
