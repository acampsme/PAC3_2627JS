import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { of, timer } from 'rxjs';
import { distinctUntilChanged, map, switchMap } from 'rxjs/operators';
import { AppState } from 'src/app/app.reducers';

@Component({
  selector: 'app-loading-overlay',
  templateUrl: './loading-overlay.component.html',
  styleUrls: ['./loading-overlay.component.scss'],
})
export class LoadingOverlayComponent {
  readonly loading$ = this.store
    .select(
      (state: AppState) =>
        state.auth.loading ||
        state.user.loading ||
        state.categories.loading ||
        state.posts.loading
    )
    .pipe(
      distinctUntilChanged(),
      switchMap((loading) =>
        loading ? of(true) : timer(300).pipe(map(() => false))
      )
    );

  constructor(private store: Store<AppState>) {}
}
