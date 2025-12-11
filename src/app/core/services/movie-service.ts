import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
    private apiKey = '9e8e90b841ade91bb4bf4c066ed7c16a';
    private baseUrl = 'https://api.themoviedb.org/3/movie/';



  constructor(private http: HttpClient) {}

  getMovieDetails(movieId: number): Observable<any> {
    
    const url = `${this.baseUrl}${movieId}?api_key=${this.apiKey}&language=es-ES`;
    console.log('Fetching movie details from URL:', url);
    return this.http.get<any>(url);
  }
  getMovieCredits(movieId: number): Observable<any> {
  const url = `${this.baseUrl}${movieId}/credits?api_key=${this.apiKey}&language=en-US`;
  return this.http.get<any>(url);
}
 getMovies(): Observable<any> {
    const url = `${this.baseUrl}popular?api_key=${this.apiKey}&language=es-ES&page=1`;
    console.log('Fetching movies from URL:', url);
    return this.http.get<any>(url);
  }
}
