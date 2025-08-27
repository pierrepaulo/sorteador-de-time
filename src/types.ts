export interface Player {
  name: string;
  overall: number;

  position?: "ZAG" | "MEI" | "ATA";
}

export interface Team {
  name: string;
  players: Player[];
  average: number;

  composition?: {
    ZAG: number;
    MEI: number;
    ATA: number;
  };
}
