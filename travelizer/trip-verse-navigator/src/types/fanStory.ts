
export interface Author {
  name: string;
  avatar: string;
  username: string;
}

export interface FanStory {
  id: number;
  author: Author;
  location: string;
  date: string;
  title: string;
  content: string;
  images: string[];
  likes: number;
  comments: number;
  tags: string[];
}

export interface NewStoryFormData {
  title: string;
  location: string;
  content: string;
  category: string;
  tags: string;
}
