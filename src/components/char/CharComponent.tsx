import './CharComponent.css'

import type { CharResponseDTO } from "../../DTOs/CharResponseDTO";

type CharComponentProps = {
  charData: CharResponseDTO;
};

export function CharComponent({ charData }: CharComponentProps) {
  return (
    <div className="char-card">
      <div className="char-image">
        <img src={charData.image} alt={charData.name} />
      </div>

      <div className="char-details">
        <h3>{charData.name}</h3>

        <div className="char-meta">
          <span>Status: {charData.status}</span>
          <span>Espécie: {charData.species}</span>
          <span>Gênero: {charData.gender}</span>
          <span>Tipo: {charData.type || "—"}</span>
          <span>Origem: {charData.origin}</span>
          <span>Localização: {charData.location}</span>
        </div>
      </div>

      <div className="char-episodes">
        <h4>Episódios</h4>

        <div className="episode-list">
          {charData.episodes.map((ep) => (
            <div key={ep.episode} className="episode-item">
              <strong>{ep.episode}</strong>
              <span>{ep.name} - </span>
              <span>{ep.air_date}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}