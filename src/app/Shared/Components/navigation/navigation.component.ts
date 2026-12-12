import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { AppState } from 'src/app/app.reducers';
import * as AuthAction from 'src/app/Auth/actions';

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.scss'],
})
export class NavigationComponent {
  isMenuOpen = false;

  readonly isAuthenticated$ = this.store.select(
    (state: AppState) => !!state.auth.credentials.access_token
  );

  constructor(
    private store: Store<AppState>,
    private router: Router
  ) {}

  logout(): void {
    this.closeMenu();
    this.store.dispatch(AuthAction.logout());
    this.router.navigateByUrl('/home');
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }
}
