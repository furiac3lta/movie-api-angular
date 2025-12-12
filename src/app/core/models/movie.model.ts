

export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
}


export interface MovieListResponse {
  page: number;
  results: Movie[];
}


export interface Cast {
  id: number;
  name: string;
  character: string;
  profile_path?: string; 
}


export interface Crew {
  id: number;
  name: string;
  job: string;
  department?: string; 
}


export interface MovieCredits {
  id: number;
  cast: Cast[];
  crew: Crew[];
}
