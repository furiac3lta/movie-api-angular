

import { Routes } from '@angular/router';
import { MovieList } from './pages/movie-list/movie-list';
import { MovieDetail } from './pages/movie-detail/movie-detail';
import { Favorites } from './pages/favorites/favorites';

export const routes: Routes = [
     { path: '', component: MovieList },
  { path: 'detalles/:id', component: MovieDetail },
  { path: 'favoritas', component: Favorites },
];
