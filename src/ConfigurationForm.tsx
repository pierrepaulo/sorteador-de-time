import React, { useState, useEffect } from "react";

interface ConfigurationFormProps {
  onProceed: (playerCount: number, teamCount: number) => void;
}

const ConfigurationForm: React.FC<ConfigurationFormProps> = ({ onProceed }) => {
  const [playerCount, setPlayerCount] = useState<number>(0);
  const [teamCount, setTeamCount] = useState<number>(0);
  const [isValid, setIsValid] = useState<boolean>(false);

  useEffect(() => {
    if (playerCount > 0 && teamCount > 0 && playerCount % teamCount === 0) {
      setIsValid(true);
    } else {
      setIsValid(false);
    }
  }, [playerCount, teamCount]);

  const handleProceed = () => {
    if (isValid) {
      onProceed(playerCount, teamCount);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white border rounded-md shadow">
      <h2 className="text-xl font-semibold mb-4 text-center">
        Configuração do Sorteio
      </h2>
      <div className="space-y-4">
        <div className="flex flex-col">
          <label htmlFor="player-count" className="font-medium mb-1">
            Número Total de Jogadores
          </label>
          <input
            id="player-count"
            type="number"
            min={1}
            className="p-2 border rounded"
            value={playerCount === 0 ? "" : playerCount}
            onChange={(e) => setPlayerCount(parseInt(e.target.value, 10) || 0)}
            placeholder="Ex: 22"
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="team-count" className="font-medium mb-1">
            Número de Times
          </label>
          <input
            id="team-count"
            type="number"
            min={1}
            className="p-2 border rounded"
            value={teamCount === 0 ? "" : teamCount}
            onChange={(e) => setTeamCount(parseInt(e.target.value, 10) || 0)}
            placeholder="Ex: 2"
          />
        </div>
        {!isValid && playerCount > 0 && teamCount > 0 && (
          <p className="text-sm text-red-600">
            O número de jogadores deve ser divisível pelo número de times.
          </p>
        )}
        <button
          className="w-full py-2 bg-blue-600 text-white font-semibold rounded disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!isValid}
          onClick={handleProceed}
        >
          Prosseguir
        </button>
      </div>
    </div>
  );
};

export default ConfigurationForm;
