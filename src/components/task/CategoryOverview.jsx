import { Card, ProgressBar } from "react-bootstrap";

function CategoryOverview({ categories, total }) {
    return (
        <Card className="stats-card h-100">
            <Card.Body>
                <h5 className="mb-4">Categories</h5>

                {categories.map((category) => (
                    <div key={category.name} className="mb-4">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <div>
                                <i
                                    className={`bi ${category.icon} me-2`}
                                    style={{ color: category.color }}
                                />

                                {category.name}
                            </div>

                            <span className="text-muted">
                                {category.count} Tasks
                            </span>
                        </div>

                        <ProgressBar
                            now={total ? (category.count / total) * 100 : 0}
                            className="category-progress"
                            style={{
                                "--progress-color": category.color
                            }}
                        />

                    </div>
                ))}
            </Card.Body>
        </Card>
    );
}

export default CategoryOverview;