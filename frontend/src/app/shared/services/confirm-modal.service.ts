import { Injectable, signal } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ConfirmModalService {
  private readonly _visible = signal(false);
  private readonly _message = signal('Are you sure you want to delete this item?');
  private result$ = new Subject<boolean>();

  readonly visible = this._visible.asReadonly();
  readonly message = this._message.asReadonly();

  confirm(message: string = 'Are you sure you want to delete this item?'): Observable<boolean> {
    this._message.set(message);
    this._visible.set(true);
    this.result$ = new Subject<boolean>();
    return this.result$.asObservable();
  }

  accept(): void {
    this._visible.set(false);
    this.result$.next(true);
    this.result$.complete();
  }

  decline(): void {
    this._visible.set(false);
    this.result$.next(false);
    this.result$.complete();
  }
}
