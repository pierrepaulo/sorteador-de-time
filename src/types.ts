export interface Player {
  name: string;
  overall: number;
}

export interface Team {
  name: string;
  players: Player[];
  average: number;
}
