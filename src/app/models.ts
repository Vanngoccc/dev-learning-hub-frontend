export interface User {
  id: number;
  username: string;
  email: string;
  role: 'Admin' | 'Moderator' | 'User';
}

export interface Post {
  id: number;
  title: string;
  content: string;
  userId: number;
}

export interface QuizSet {
  id: number;
  name: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}
