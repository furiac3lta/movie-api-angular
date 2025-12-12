

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MovieService } from '../../core/services/movie-service';
import { Movie, MovieCredits } from '../../core/models/movie.model';
import { ActivatedRoute } from '@angular/router';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-movie-detail',
  imports: [CommonModule, DatePipe, MatCardModule, MatIconModule, RouterLink, MatButtonModule],
  templateUrl: './movie-detail.html',
  styleUrl: './movie-detail.css',
})
export class MovieDetail implements OnInit {

  movieId!: number;
  movieDetails?: Movie;
  credits?: MovieCredits;
  director = '';
  actor = '';

  constructor(
    private movieService: MovieService,
    private route: ActivatedRoute,
  ) { }
  ngOnInit(): void {
    this.movieId = Number(this.route.snapshot.paramMap.get('id'));
    if(!this.movieId)return;
    this.movieService.getMovieDetails(this.movieId).subscribe({
      next: (data: Movie) => {
        this.movieDetails = data;
        console.log('>>', 'Movie Details:', this.movieDetails);
      },
      error: (err) => {
        console.error('Error fetching movie details:', err);
      }
    });

    this.movieService.getMovieCredits(this.movieId).subscribe({
      next: (credits: MovieCredits) => {
        this.credits = credits;
        this.director = credits.crew.find(c => c.job === 'Director')?.name || 'N/A';
        this.actor = credits.cast?.[0]?.name || 'N/A';

        console.log('>>', 'Director:', this.director);
        console.log('>>', 'Actor principal:', this.actor);
      },
      error: (err) => {
        console.error('Error fetching credits:', err);
      }
    });
  }
}
