import React, { useState, useEffect } from "react";
import ConfigurationForm from "./ConfigurationForm";
import PlayerInputForm from "./PlayerInputForm";
import TeamDisplay from "./TeamDisplay";
import type { Player, Team } from "./types";

const App: React.FC = () => {
  const [appStep, setAppStep] = useState<"config" | "input" | "results">(
    "config"
  );

  const [playerCount, setPlayerCount] = useState<number>(0);

  const [teamCount, setTeamCount] = useState<number>(0);

  const [players, setPlayers] = useState<Player[]>([]);

  const [teams, setTeams] = useState<Team[]>([]);

  useEffect(() => {
    try {
      const savedPlayersJSON = localStorage.getItem("soccerTeamSorterPlayers");
      const savedConfigJSON = localStorage.getItem("soccerTeamSorterConfig");
      if (savedPlayersJSON) {
        const loadedPlayers: Player[] = JSON.parse(savedPlayersJSON);
        if (Array.isArray(loadedPlayers)) {
          setPlayers(loadedPlayers);
          setPlayerCount(loadedPlayers.length);
        }

        setAppStep("input");
      }
      if (savedConfigJSON) {
        const loadedConfig = JSON.parse(savedConfigJSON);
        if (loadedConfig && typeof loadedConfig.teamCount === "number") {
          setTeamCount(loadedConfig.teamCount);
        }
      }
    } catch (error) {
      console.error("Erro ao carregar dados do localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      if (players.length > 0) {
        localStorage.setItem(
          "soccerTeamSorterPlayers",
          JSON.stringify(players)
        );
      } else {
        localStorage.removeItem("soccerTeamSorterPlayers");
      }
    } catch (error) {
      console.error("Erro ao salvar jogadores no localStorage", error);
    }
  }, [players]);

  useEffect(() => {
    try {
      if (playerCount > 0 && teamCount > 0) {
        localStorage.setItem(
          "soccerTeamSorterConfig",
          JSON.stringify({ playerCount, teamCount })
        );
      }
    } catch (error) {
      console.error("Erro ao salvar configuração no localStorage", error);
    }
  }, [playerCount, teamCount]);

  const handleClearPlayers = () => {
    setPlayers([]);
    setTeams([]);
    setPlayerCount(0);
    setTeamCount(0);
    setAppStep("config");
    localStorage.removeItem("soccerTeamSorterPlayers");
    localStorage.removeItem("soccerTeamSorterConfig");
  };

  const handleProceed = (numPlayers: number, numTeams: number) => {
    setPlayerCount(numPlayers);
    setTeamCount(numTeams);

    setPlayers(
      Array.from({ length: numPlayers }, () => ({
        name: "",
        overall: 0,
        position: undefined,
      }))
    );
    setTeams([]);
    setAppStep("input");
  };

  const isReadyForSort =
    players.length > 0 &&
    players.every(
      (p) =>
        p.name.trim() !== "" &&
        Number.isFinite(p.overall) &&
        p.overall >= 1 &&
        p.overall <= 99 &&
        !!p.position
    );

  const sortTeams = () => {
    const numberOfTeams = teamCount;

    const teamPlayers: Player[][] = Array.from(
      { length: numberOfTeams },
      () => []
    );

    const getSnakeTeamIndex = (index: number): number => {
      const cycle = Math.floor(index / numberOfTeams);
      const pos = index % numberOfTeams;

      if (cycle % 2 === 0) {
        return pos;
      } else {
        return numberOfTeams - 1 - pos;
      }
    };
    const positions: ("ZAG" | "MEI" | "ATA")[] = ["ZAG", "MEI", "ATA"];
    positions.forEach((pos) => {
      const group = players.filter((p) => p.position === pos);

      group.sort((a, b) => b.overall - a.overall);
      group.forEach((player, idx) => {
        const tIndex = getSnakeTeamIndex(idx);
        teamPlayers[tIndex].push(player);
      });
    });

    const balanced: Team[] = teamPlayers.map((list, idx) => {
      const total = list.reduce((sum, p) => sum + p.overall, 0);
      const avg = list.length > 0 ? total / list.length : 0;
      const composition = { ZAG: 0, MEI: 0, ATA: 0 };
      list.forEach((p) => {
        if (p.position) {
          composition[p.position] += 1;
        }
      });
      return {
        name: `Time ${String.fromCharCode(65 + idx)}`,
        players: list,
        average: avg,
        composition,
      };
    });
    setTeams(balanced);
    setAppStep("results");
  };

  const resetAll = () => {
    setAppStep("config");
    setPlayers([]);
    setTeams([]);
    setPlayerCount(0);
    setTeamCount(0);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Sorteador de Times de Futebol
      </h1>
      {appStep === "config" && <ConfigurationForm onProceed={handleProceed} />}
      {appStep === "input" && (
        <>
          <PlayerInputForm players={players} setPlayers={setPlayers} />
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <button
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded"
              onClick={() => setAppStep("config")}
            >
              Voltar
            </button>
            <button
              className="px-4 py-2 bg-red-600 text-white rounded"
              onClick={handleClearPlayers}
            >
              Limpar Lista
            </button>
            <button
              className="px-6 py-2 bg-blue-600 text-white font-semibold rounded disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={sortTeams}
              disabled={!isReadyForSort}
            >
              Sortear Times
            </button>
          </div>
        </>
      )}
      {appStep === "results" && (
        <>
          <div
            className="mt-8 grid gap-6"
            style={{
              gridTemplateColumns: `repeat(${teamCount}, minmax(0, 1fr))`,
            }}
          >
            {teams.map((team) => (
              <TeamDisplay
                key={team.name}
                name={team.name}
                players={team.players}
                average={team.average}
                composition={team.composition}
              />
            ))}
          </div>
          <div className="mt-6 flex justify-center">
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded"
              onClick={resetAll}
            >
              Novo Sorteio
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default App;
