import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class SearchService {
  buscar(termo: string) {
    // Mock de API
    return of([`${termo} resultado 1`, `${termo} resultado 2`, `${termo} resultado 3`]).pipe(
      delay(1000),
    );
  }
}
