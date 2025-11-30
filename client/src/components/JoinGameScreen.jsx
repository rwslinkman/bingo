import React from "react";

const JoinGameScreen = (roomName, playerName, gameType, setRoomName, setPlayerName, setGameType, joinRoom) => {
    return (
        <div style={{ padding: 20, maxWidth: 720, margin: "0 auto" }}>
            <h1> Bingo — Join Room </h1>
            <div style={{ display: "grid", gap: 8, marginTop: 12 }}>
                <label>
                    Room ID
                    <input value={roomName} onChange={(e) => setRoomName(e.target.value)} style={{ width: "100%", padding: 8, marginTop: 4 }} />
                </label>
                <label>
                    Name
                    <input value={playerName} onChange={(e) => setPlayerName(e.target.value)} style={{ width: "100%", padding: 8, marginTop: 4 }} />
                </label>
                <label>
                    Game Type
                    <select
                        value={gameType}
                        onChange={(e) => setGameType(e.target.value)}
                        style={{ width: "100%", padding: 8, marginTop: 4 }}
                    >
                        <option value="cardpicker">Card picker</option>
                        <option value="default">90-ball bingo</option>
                    </select>
                </label>
                <div style={{ display: "flex", gap: 8 }}>
                    <button onClick={joinRoom} style={{ padding: "8px 12px" }}>Join Room</button>
                </div>
                <small>Note: first joiner becomes leader.</small>
            </div>
        </div>
    );
}

export default JoinGameScreen;