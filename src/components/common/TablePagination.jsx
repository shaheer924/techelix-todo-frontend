import { Pagination } from "react-bootstrap";

function TablePagination({ pagination, setPagination }) {
    const { page, limit, totalRecords, totalPages } = pagination;

    const handlePageChange = (newPage) => {
        if (newPage < 1 || newPage > totalPages) return;

        setPagination(prev => ({
            ...prev,
            page: newPage
        }));
    };

    if (!totalRecords) return null;

    return (
        <div className="d-flex flex-wrap justify-content-between align-items-center mt-3 gap-2">

            <span className="text-muted">
                Showing {(page - 1) * limit + 1}–
                {Math.min(page * limit, totalRecords)}
                {" "}of {totalRecords} tasks
            </span>

            <Pagination className="mb-0">

                <Pagination.Prev
                    disabled={page === 1}
                    onClick={() => handlePageChange(page - 1)}
                />

                {Array.from({ length: totalPages }, (_, index) => (
                    <Pagination.Item
                        key={index + 1}
                        active={page === index + 1}
                        onClick={() => handlePageChange(index + 1)}
                    >
                        {index + 1}
                    </Pagination.Item>
                ))}

                <Pagination.Next
                    disabled={page >= totalPages}
                    onClick={() => handlePageChange(page + 1)}
                />

            </Pagination>
        </div>
    );
}

export default TablePagination;