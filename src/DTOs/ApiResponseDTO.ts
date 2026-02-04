import type { CharResponseDTO } from "./CharResponseDTO";
import type { PaginationDTO } from "./PaginationDTO";

export interface ApiResponseDTO{
    pagination: PaginationDTO;
    data: CharResponseDTO[];
}