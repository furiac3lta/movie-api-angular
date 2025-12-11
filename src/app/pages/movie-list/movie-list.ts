import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MovieService } from '../../core/services/movie-service';
import { Card } from '../../components/movie-card/movie-card';

@Component({
  selector: 'app-movie-list',
  imports: [CommonModule, Card],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieList implements OnInit{

  movies: any[] = [];

  constructor(private movieService: MovieService) {}

    ngOnInit(): void {
        this.getMovies();   // ← ACÁ SE CARGA LA LISTA

  }

getMovies() {

   this.movieService.getMovies().subscribe({
      next: (data: any) => {
        this.movies = data.results;
        console.log('Movies fetched:', this.movies);
      },
    error: (err) => {
      console.error("Error:", err);
    }
   });
  }


}
