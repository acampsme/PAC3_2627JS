import { CommonModule } from '@angular/common';
import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Store } from '@ngrx/store';
import { BehaviorSubject } from 'rxjs';
import { LoadingOverlayComponent } from './loading-overlay.component';

describe('LoadingOverlayComponent', () => {
  let loadingState: BehaviorSubject<boolean>;

  beforeEach(async () => {
    loadingState = new BehaviorSubject(false);

    await TestBed.configureTestingModule({
      declarations: [LoadingOverlayComponent],
      imports: [CommonModule, MatProgressSpinnerModule],
      providers: [
        {
          provide: Store,
          useValue: { select: () => loadingState.asObservable() },
        },
      ],
    }).compileComponents();
  });

  it('shows the spinner immediately and keeps it visible briefly after loading ends', fakeAsync(() => {
    const fixture = TestBed.createComponent(LoadingOverlayComponent);
    fixture.detectChanges();

    loadingState.next(true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.loading-overlay')).toBeTruthy();

    loadingState.next(false);
    tick(299);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.loading-overlay')).toBeTruthy();

    tick(1);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.loading-overlay')).toBeNull();
  }));
});
