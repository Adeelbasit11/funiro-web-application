import { useState } from "react";
import "./ProductsPagination.css";

const ProductsPagination = ({ totalProducts, productsPerPage, setCurrentPage }) => {
  const totalPages = Math.ceil(totalProducts / productsPerPage);
  const [activePage, setActivePage] = useState(1);

  const handleClick = (page) => {
    setActivePage(page);
    setCurrentPage(page);
  };

  return (
    <div className="pagination">
      {[...Array(totalPages)].map((_, index) => {
        const page = index + 1;
        return (
          <button
            key={page}
            className={activePage === page ? "active" : ""}
            onClick={() => handleClick(page)}
          >
            {page}
          </button>
        );
      })}

      <button
        className="next"
        onClick={() =>
          activePage < totalPages && handleClick(activePage + 1)
        }
      >
        Next
      </button>
    </div>
  );
};

export default ProductsPagination;
