
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FavoritesService } from '../../core/services/favorites.service';
import { MovieCard } from '../../components/movie-card/movie-card';
import { Title } from '../../components/shared/title/title';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [
    CommonModule,
    MovieCard,
    Title
  ],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css'
})
export class Favorites implements OnInit {

  favorites: any[] = [];

  constructor(private favoritesService: FavoritesService) {}

  ngOnInit(): void {
    this.loadFavorites();
  }

  loadFavorites(): void {
    this.favorites = this.favoritesService.getFavorites();
  }

  onRemoved(movieId: number): void {
    this.favorites = this.favorites.filter(m => m.id !== movieId);
  }
}
