import { Injectable, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Injectable({
  providedIn: 'root' 
})
export class QuizService {
  private questionData = signal({
    title: 'Câu hỏi nâng cao về Angular 20:',
    content: 'Cú pháp Control Flow mới nào thay thế cho chỉ thị *ngFor truyền thống?',
    options: ['@repeat', '@loop', '@for', '@each'],
    correctIndex: 2
  });

  getQuestion() {
    return this.questionData.asReadonly();
  }
}
