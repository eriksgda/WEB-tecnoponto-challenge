export interface PaginationDTO {
  total: number;
  pages: number;
  current: number;
  next: number | null;
  prev: number | null;
}