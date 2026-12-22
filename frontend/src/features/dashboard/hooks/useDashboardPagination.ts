
import { useEffect, useState } from 'react';

type UseDashboardPaginationProps<T> = {
  items: T[];
  itemsPerPage: number;
};

export default function useDashboardPagination<T>({
  items,
  itemsPerPage,
}: UseDashboardPaginationProps<T>) {
  const [currentPage, setCurrentPage] = useState(0);

  const totalPages = Math.ceil(items.length / itemsPerPage);

  useEffect(() => {
    setCurrentPage((prev) =>
      Math.min(prev, Math.max(totalPages - 1, 0)),
    );
  }, [totalPages, itemsPerPage]);

  const safePage = Math.min(
    currentPage,
    Math.max(totalPages - 1, 0),
  );

  const startIndex = safePage * itemsPerPage;

  const visibleItems = items.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const emptySlots =
    items.length > 0
      ? itemsPerPage - visibleItems.length
      : 0;

  const handlePrevious = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    setCurrentPage((prev) =>
      Math.min(prev + 1, totalPages - 1),
    );
  };

  return {
    currentPage: safePage,
    totalPages,
    visibleItems,
    emptySlots,
    handlePrevious,
    handleNext,
  };
}
