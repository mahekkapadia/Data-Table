function Pagination({currentPage, totalPages, setCurrent}){

    return(
        <div className="d-flex justify-content-center mt-3">
            <button
                className="btn btn-secondary me-2"
                disabled={currentPage === 1}
                onClick={() => setCurrent(currentPage - 1)}
            >
                Previous
            </button>

            {Array.from({length: totalPages}, (_, index) => (
                <button
                    key={index}
                    className={`btn ${
                        currentPage === index + 1
                        ? "btn-primary"
                        : "btn-outline-primary"
                    } me-2 `}
                    onClick={() => setCurrent(index + 1)}
                >
                    {index + 1}

                </button>
            ))}

            <button
                className="btn btn-secondary me-2"
                disabled={currentPage === totalPages}
                onClick={() => setCurrent(currentPage + 1)}
            >
                Next
            </button>
        </div>
    );
}

export default Pagination;