import React, { useState } from "react";
import PlayerInputForm from "./PlayerInputForm";
import TeamDisplay from "./TeamDisplay";
import type { Player, Team } from "./types";

const App: React.FC = () => {
  const [players, setPlayers] = useState<Player[]>(
    Array.from({ length: 18 }, () => ({ name: "", overall: 0 }))
  );

  const [teams, setTeams] = useState<Team[]>([]);

  const isReadyForSort = players.every(
    (p) =>
      p.name.trim() !== "" &&
      Number.isFinite(p.overall) &&
      p.overall >= 1 &&
      p.overall <= 99
  );

  const sortTeams = () => {
    const sorted = [...players].sort((a, b) => b.overall - a.overall);
    const numberOfTeams = 3;
    const maxPlayersPerTeam = sorted.length / numberOfTeams;

    const teamPlayers: Player[][] = Array.from(
      { length: numberOfTeams },
      () => []
    );
    const teamSums: number[] = Array.from({ length: numberOfTeams }, () => 0);

    for (const player of sorted) {
      let targetTeam = 0;
      let minSum = Number.POSITIVE_INFINITY;
      for (let i = 0; i < numberOfTeams; i++) {
        if (teamPlayers[i].length < maxPlayersPerTeam && teamSums[i] < minSum) {
          minSum = teamSums[i];
          targetTeam = i;
        }
      }
      teamPlayers[targetTeam].push(player);
      teamSums[targetTeam] += player.overall;
    }
    const teamNames = ["Time A", "Time B", "Time C"];
    const balanced: Team[] = teamPlayers.map((players, index) => {
      const total = players.reduce((sum, p) => sum + p.overall, 0);
      const avg = players.length > 0 ? total / players.length : 0;
      return { name: teamNames[index], players, average: avg };
    });
    setTeams(balanced);
  };

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Sorteador de Times de Futebol
      </h1>
      <PlayerInputForm players={players} setPlayers={setPlayers} />
      <div className="mt-6 flex justify-center">
        <button
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={sortTeams}
          disabled={!isReadyForSort}
        >
          Sortear Times
        </button>
      </div>
      {teams.length > 0 && (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {teams.map((team) => (
            <TeamDisplay
              key={team.name}
              name={team.name}
              players={team.players}
              average={team.average}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default App;
