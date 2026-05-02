import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-error',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
  template: `
    <div class="error-container">
      <mat-icon class="error-icon">{{ icon }}</mat-icon>
      <h3 *ngIf="title" class="error-title">{{ title }}</h3>
      <p class="error-message">{{ message }}</p>
      <div *ngIf="showRetry" class="error-actions">
        <button mat-raised-button color="primary" (click)="onRetry.emit()">
          <mat-icon>refresh</mat-icon>
          {{ retryText }}
        </button>
      </div>
    </div>
  `,
  styles: [`
    .error-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 2rem;
      text-align: center;
    }
    
    .error-icon {
      font-size: 48px;
      color: #f44336;
      margin-bottom: 1rem;
    }
    
    .error-title {
      color: #f44336;
      margin: 0 0 1rem 0;
      font-size: 1.5rem;
    }
    
    .error-message {
      color: #666;
      margin: 0 0 1.5rem 0;
      max-width: 400px;
    }
    
    .error-actions {
      margin-top: 1rem;
    }
  `]
})
export class ErrorComponent {
  @Input() icon: string = 'error_outline';
  @Input() title?: string;
  @Input() message: string = 'Ha ocurrido un error';
  @Input() showRetry: boolean = true;
  @Input() retryText: string = 'Reintentar';
  
  @Output() onRetry = new EventEmitter<void>();
}
