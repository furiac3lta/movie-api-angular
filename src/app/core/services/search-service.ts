

import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SearchService {
  query = signal('');

  setQuery(text: string) {
    this.query.set(text.toLowerCase());
        console.log('>>', "buscando:", text); 

  }
}
