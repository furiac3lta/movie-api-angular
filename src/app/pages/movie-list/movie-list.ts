
import { Component, OnInit, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieService } from '../../core/services/movie-service';
import { SearchService } from '../../core/services/search-service';
import { MovieCard } from '../../components/movie-card/movie-card';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule, MovieCard],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css'
})
export class MovieList implements OnInit {

  movies: any[] = [];
  search = signal('');

  constructor(
    private movieService: MovieService,
    private searchService: SearchService
  ) {

    effect(() => {
      const text = this.searchService.query();

      console.log('>>', "📌 MovieList recibe:", text);

      this.search.set(text);
    });
  }

  ngOnInit() {
    this.getMovies();
  }

  getMovies() {
    this.movieService.getMovies().subscribe({
      next: (data: any) => {
        this.movies = data.results || [];
      }
    });
  }

  get filteredMovies() {
    const term = this.search().trim();

    if (!term) return this.movies;

    return this.movies.filter(m =>
      m.title.toLowerCase().includes(term)
    );
  }
}
