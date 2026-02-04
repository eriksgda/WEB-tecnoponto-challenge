import './PaginationComponent.css'

import type { PaginationDTO } from "../../DTOs/PaginationDTO";

type PaginationComponentProps = {
    pagination?: PaginationDTO;
    onPrev: () => void;
    onNext: () => void;
};

export function PaginationComponent({ pagination, onPrev, onNext }: PaginationComponentProps) {
  return (
    <div className="pagination">
      <button onClick={onPrev} disabled={pagination?.prev === null}>
        Prev
      </button>

      <span>{pagination?.current}</span>

      <button onClick={onNext} disabled={pagination?.next === null}>
        Next
      </button>
    </div>
  );
}