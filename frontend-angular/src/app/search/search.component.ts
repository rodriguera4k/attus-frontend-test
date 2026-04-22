import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Observable, BehaviorSubject } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, tap, finalize } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { SearchService } from './search.service';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './search.component.html',
})
export class SearchComponent {
  searchControl = new FormControl('');
  resultados$!: Observable<string[]>;
  loading$ = new BehaviorSubject<boolean>(false);

  constructor(private searchService: SearchService) {
    this.initSearch();
  }

  private initSearch(): void {
    this.resultados$ = this.searchControl.valueChanges.pipe(
      debounceTime(500),
      distinctUntilChanged(),
      tap(() => this.loading$.next(true)),
      switchMap((termo) =>
        this.searchService.buscar(termo ?? '').pipe(finalize(() => this.loading$.next(false))),
      ),
    );
  }
}
