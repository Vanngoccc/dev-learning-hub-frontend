import { Component, inject, signal } from '@angular/core';
import { QuizService } from './quiz.js'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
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
}
