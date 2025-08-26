import React from "react";
import type { Player } from "./types";

interface TeamDisplayProps {
  name: string;
  players: Player[];
  average: number;
}

const TeamDisplay: React.FC<TeamDisplayProps> = ({
  name,
  players,
  average,
}) => {
  return (
    <div className="border rounded-lg p-4 shadow-sm bg-white">
      <h3 className="text-lg font-semibold mb-2">{name}</h3>
      <p className="text-sm text-gray-600 mb-4">
        Média de Overall:{" "}
        <span className="font-bold">{average.toFixed(1)}</span>
      </p>
      <ul className="space-y-1">
        {players.map((player, index) => (
          <li key={index} className="flex justify-between">
            <span className="truncate mr-2">
              {player.name || `Jogador ${index + 1}`}
            </span>
            <span className="font-mono">{player.overall}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TeamDisplay;
