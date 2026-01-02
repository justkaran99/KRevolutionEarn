import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({
  currentPage,
  totalRecords,
  pageSize,
  onPageChange,
  onPageSizeChange,
  numbersPerPage = 5
}) => {
  const totalPages = Math.ceil(totalRecords / pageSize);

  const canGoPrev = currentPage > 1;
  const canGoNext = currentPage < totalPages;

  const getPageNumbers = () => {
    const pages = [];
    const startPage = Math.floor((currentPage - 1) / numbersPerPage) * numbersPerPage + 1;
    const endPage = Math.min(startPage + numbersPerPage - 1, totalPages);

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    return pages;
  };

  const handlePrevious = () => {
    if (canGoPrev) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (canGoNext) onPageChange(currentPage + 1);
  };

  return (
    <div className="divPaging">
      <div className="d-flex justify-content-between align-items-center">

        <div className="d-flex align-items-center gap-2">
          <label htmlFor="pageSize" className="mb-0">Show</label>
          <select
            id="pageSize"
            className="form-control form-control-sm"
            style={{ width: 'auto' }}
            value={pageSize}
            onChange={(e) => onPageSizeChange(parseInt(e.target.value))}
          >
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>
          <span>entries</span>
        </div>

        <ul className="pagination mb-0 gap-2">
          <li className={!canGoPrev ? 'disabledPrev' : 'enabledPrev'}>
            <a
              onClick={handlePrevious}
              style={{ cursor: canGoPrev ? 'pointer' : 'not-allowed' }}
            >
              <ChevronLeft size={16} />
            </a>
          </li>

          {getPageNumbers().map((pageNum) => (
            <li
              key={pageNum}
              className={currentPage === pageNum ? 'pageActive' : ''}
            >
              <a onClick={() => onPageChange(pageNum)} style={{ cursor: 'pointer' }}>
                {pageNum}
              </a>
            </li>
          ))}

          <li className={!canGoNext ? 'disabledNext' : 'enabledNext'}>
            <a
              onClick={handleNext}
              style={{ cursor: canGoNext ? 'pointer' : 'not-allowed' }}
            >
              <ChevronRight size={16} />
            </a>
          </li>
        </ul>

        {/* Page Info */}
        <div className="ReecordMsg">
          Page {currentPage} of {totalPages} ({totalRecords} Items)
        </div>
      </div>
    </div>
  );
};

export default Pagination;
