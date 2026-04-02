import "./Pagination.css";

type PaginationProps = {
  page: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
};

export const Pagination = ({ page, totalPages, onPrev, onNext }: PaginationProps) => {
  const hasPrev = page > 1;
  const hasNext = page < totalPages;

  return (
    <div className="pagination">
      <button className="pagination-btn" onClick={onPrev} disabled={!hasPrev}>
        ← Prev
      </button>

      <div className="pagination-info">
        Page <b>{page}</b> / {totalPages}
      </div>

      <button className="pagination-btn" onClick={onNext} disabled={!hasNext}>
        Next →
      </button>
    </div>
  );
};
