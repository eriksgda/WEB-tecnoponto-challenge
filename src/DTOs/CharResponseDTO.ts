import type { EpisodeDTO } from "./EpisodeDTO";

export interface CharResponseDTO {
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: string;
  location: string;
  image: string;
  episodes: EpisodeDTO[];
}