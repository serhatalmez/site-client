export const getPaginationRange = (
  currentPage: number,
  totalPages: number,
  showEdges: boolean = true,
) => {
  const range = (start: number, end: number) => {
    const length = end - start + 1;
    return Array.from({ length }, (_, idx) => idx + start);
  };
  const DOTS = -1;

  if (totalPages <= 5) {
    return range(1, totalPages);
  }

  let middleStart, middleEnd;

  if (currentPage <= 3) {
    middleStart = 2;
    middleEnd = 4;
  } else if (currentPage >= totalPages - 2) {
    middleStart = totalPages - 3;
    middleEnd = totalPages - 1;
  } else {
    middleStart = currentPage - 1;
    middleEnd = currentPage + 1;
  }

  const middleRange = range(middleStart, middleEnd);

  let result = [];

  if (showEdges) {
    result.push(1);
  }

  if (middleStart > 2) {
    result.push(DOTS);
  }

  result = [...result, ...middleRange];

  if (middleEnd < totalPages - 1) {
    result.push(DOTS);
  }

  if (showEdges) {
    result.push(totalPages);
  }

  return result;
};
