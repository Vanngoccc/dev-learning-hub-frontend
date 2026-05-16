import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { QuizService } from './quiz.js'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  moduleTitle = signal('Phân hệ Học tập & Ôn luyện (Quiz System)');

  private quizService = inject(QuizService);

  currentQuestion = this.quizService.getQuestion();

  selectedAnswer = signal<number | null>(null);

  chooseAnswer(index: number) {
    this.selectedAnswer.set(index);
  }

  newQuestionText: string = '';

  addQuestionDemo() { 
    if (this.newQuestionText.trim() !== '') {
      alert('Đã bắt được sự kiện Event! Câu hỏi trong Form là: ' + this.newQuestionText);
      this.newQuestionText = '';
    }
  }
}
