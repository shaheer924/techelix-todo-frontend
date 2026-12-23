import { Card } from "react-bootstrap";
import "../../style/statsCard.css";

function StatsCard({ name, count, icon, color, background }) {
    return (
        <Card className="stats-card h-100">
            <Card.Body className="d-flex align-items-center justify-content-between">
                <div>
                    <p className="text-muted mb-2">{name}</p>

                    <h2 className="mb-0 fw-semibold">
                        {count}
                    </h2>
                </div>

                <div
                    className="stats-icon"
                    style={{ backgroundColor: background, color }}
                >
                    <i className={`bi ${icon} fs-4`} />
                </div>
            </Card.Body>
        </Card>
    );
}

export default StatsCard;