
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class FavoritesService {

  private storageKey = 'favorite_movies';


  getFavorites(): any[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }


  isFavorite(movieId: number): boolean {
    return this.getFavorites().some(movie => movie.id === movieId);
  }


  add(movie: any): void {
    const favorites = this.getFavorites();

    if (!favorites.find(m => m.id === movie.id)) {
      favorites.push(movie);
      localStorage.setItem(this.storageKey, JSON.stringify(favorites));
    }
  }

  remove(movieId: number): void {
    const favorites = this.getFavorites().filter(m => m.id !== movieId);
    localStorage.setItem(this.storageKey, JSON.stringify(favorites));
  }

  toggle(movie: any): void {
    this.isFavorite(movie.id)
      ? this.remove(movie.id)
      : this.add(movie);
  }
}
