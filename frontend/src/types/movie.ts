export interface Movie {
  id: number;
  title: string;
  year: number;
  director: string;
  synopsis: string;
  emotions: string[];
}

export type MovieInput = Omit<Movie, 'id'>;
