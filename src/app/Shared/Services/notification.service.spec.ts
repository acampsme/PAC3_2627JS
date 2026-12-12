import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { NotificationService } from './notification.service';

describe('NotificationService', () => {
  let service: NotificationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NotificationService);
  });

  it('publishes a notification and dismisses it automatically', fakeAsync(() => {
    service.success('Saved.');

    expect(service.notification()).toEqual({
      message: 'Saved.',
      type: 'success',
    });

    tick(3500);
    expect(service.notification()).toBeNull();
  }));
});
