import React from "react";

const BallTable = ({ completed }) => {
    // Convert completed submissions to a Set of numbers for fast lookup
    const completedSet = new Set(completed.map(c => c.content));

    const balls = Array.from({ length: 90 }, (_, i) => i + 1);
    return (
        <section>
            <h3>Bingo</h3>

            <div style={styles.grid}>
                {balls.map((num) => {
                    const isCompleted = completedSet.has(`${num}`);
                    return (
                        <div
                            key={num}
                            style={{
                                ...styles.ball,
                                ...(isCompleted ? styles.ballCompleted : styles.ballPending),
                            }}
                        >
                            {num}
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default BallTable;

const styles = {
    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(10, 1fr)",
        gap: "8px",
        marginTop: "12px",
    },
    ball: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "24px",
        height: "24px",
        borderRadius: "50%",
        fontSize: "14px",
        fontWeight: "bold",
        userSelect: "none",
    },
    ballCompleted: {
        backgroundColor: "#3498db",
        color: "white",
    },
    ballPending: {
        backgroundColor: "#ccc",
        color: "#555",
        opacity: 0.5,
    },
};
