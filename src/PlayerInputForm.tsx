import React from "react";
import type { Player } from "./types";

interface PlayerInputFormProps {
  players: Player[];

  setPlayers: (players: Player[]) => void;
}

const PlayerInputForm: React.FC<PlayerInputFormProps> = ({
  players,
  setPlayers,
}) => {
  const updateName = (index: number, value: string) => {
    setPlayers(
      players.map((player, i) =>
        i === index ? { ...player, name: value } : player
      )
    );
  };

  const updateOverall = (index: number, value: string) => {
    const num = parseInt(value, 10);
    setPlayers(
      players.map((player, i) =>
        i === index ? { ...player, overall: isNaN(num) ? 0 : num } : player
      )
    );
  };

  const updatePosition = (index: number, value: string) => {
    setPlayers(
      players.map((player, i) =>
        i === index
          ? { ...player, position: value as Player["position"] }
          : player
      )
    );
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Informações dos jogadores</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {players.map((player, index) => (
          <div
            key={index}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-2"
          >
            <div className="flex flex-col flex-1">
              <label className="text-sm font-medium" htmlFor={`name-${index}`}>
                Jogador {index + 1} - Nome
              </label>
              <input
                id={`name-${index}`}
                type="text"
                className="p-2 border rounded w-full"
                value={player.name}
                onChange={(e) => updateName(index, e.target.value)}
                placeholder="Nome"
              />
            </div>
            <div className="flex flex-col w-20">
              <label
                className="text-sm font-medium"
                htmlFor={`position-${index}`}
              >
                Posição
              </label>
              <select
                id={`position-${index}`}
                className="p-2 border rounded w-full"
                value={player.position || ""}
                onChange={(e) => updatePosition(index, e.target.value)}
              >
                <option value="">--</option>
                <option value="ZAG">ZAG</option>
                <option value="MEI">MEI</option>
                <option value="ATA">ATA</option>
              </select>
            </div>
            <div className="flex flex-col w-20">
              <label
                className="text-sm font-medium"
                htmlFor={`overall-${index}`}
              >
                Overall
              </label>
              <input
                id={`overall-${index}`}
                type="number"
                className="p-2 border rounded w-full"
                min={1}
                max={99}
                value={player.overall || ""}
                onChange={(e) => updateOverall(index, e.target.value)}
                placeholder="0"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlayerInputForm;
