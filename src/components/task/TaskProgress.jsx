import { Card } from "react-bootstrap";
import {
    CircularProgressbar,
    buildStyles
} from "react-circular-progressbar";

import "react-circular-progressbar/dist/styles.css";

function TaskProgress({ total, completed }) {
    const percentage = total
        ? Math.round((completed / total) * 100)
        : 0;

    return (
        <Card className="stats-card h-100">
            <Card.Body>
                <h5 className="mb-4">Task Progress</h5>

                <div
                    className="mx-auto"
                    style={{ width: 150, height: 150 }}
                >
                    <CircularProgressbar
                        value={percentage}
                        text={`${percentage}%`}
                        styles={buildStyles({
                            pathColor: "#d58b2b",
                            textColor: "#252525",
                            trailColor: "#eeebe5",
                            textSize: "22px",
                            pathTransitionDuration: 0.5
                        })}
                    />
                </div>

                <p className="text-center text-muted mt-3 mb-0">
                    {completed} of {total} tasks completed
                </p>
            </Card.Body>
        </Card>
    );
}

export default TaskProgress;