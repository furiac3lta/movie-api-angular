import { Component, OnChanges } from '@angular/core';
import { MovieService } from '../../core/services/movie-service';
import { CommonModule, DatePipe } from '@angular/common';
import { Input, SimpleChanges} from '@angular/core';
@Component({
  selector: 'app-card',
  standalone: true,
  imports: [
    CommonModule,  
    DatePipe 

  ],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css'
})
export class Card implements OnChanges {

  @Input() movie!: any; 

  movieDetails: any;
  director: string = '';
  actor: string = '';

  constructor(private movieService: MovieService) {}

   ngOnChanges(changes: SimpleChanges): void {
 const movieId = this.movie?.id;
    this.loadMovie(movieId);
  }

  loadMovie(movieId: number): void {

    
    this.movieService.getMovieDetails(movieId).subscribe({
      next: (data:any) => {
        this.movieDetails = data;
        console.log('Movie Details:', this.movieDetails);
      },
      error: (err:any) => {
        console.error('Error fetching movie details:', err);
      }
    });

    
    this.movieService.getMovieCredits(movieId).subscribe({
      next: (credits: any) => {
        this.director = credits.crew.find((c: any) => c.job === 'Director')?.name || 'N/A';
        this.actor = credits.cast?.[0]?.name || 'N/A';

        console.log('Director:', this.director);
        console.log('Actor principal:', this.actor);
      },
      error: (err:any) => {
        console.error('Error fetching credits:', err);
      }
    });
  }
}
