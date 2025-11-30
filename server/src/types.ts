export interface PlayerInfo {
    name: string;
    isLeader: boolean;
}

export type SubmissionType = "bingoball" | "text-card" | "unknown";
export interface Submission {
    id: string;
    socketId: string;
    content: string;
    submitter: string;
    type: SubmissionType
}

export interface BingoBall {
    content: string;
    submitter: string | null; // is null when system creates balls in default mode
}

export type GameType = "default" | "cardpicker" | "unknown";
export type GameState = "waiting" | "running" | "finished" | "closed";
export interface RoomState {
    id: string;
    roomName: string;
    gameType: GameType;
    leader: string | null;
    players: Record<string, PlayerInfo>;
    submissions: Submission[];
    completed: Submission[];
    state: GameState;
    currentAngle: number;
    totalRotations: number;
}

export interface RoomStatus {
    id: string;
    roomName: string;
    gameType: GameType;
    leader: string | null;
    players: PlayerInfo[];
    balls: BingoBall[];
    revealedBalls: BingoBall[];
    currentAngle: number;
    totalRotations: number;
    state: GameState;
}

export interface SocketResponse {
    ok: boolean;
    room?: RoomStatus;
    error?: string;
}

export type SocketCallback = (response: SocketResponse) => void;

export interface JoinRoomPayload {
    roomName: string;
    playerName: string;
    gameType: GameType;
}

export interface SubmitItemPayload {
    roomId: string;
    content: string;
}

export interface StartGamePayload {
    roomId: string;
}

export interface BingoRotationPayload {
    roomId: string,
    angle: number;
    rotations: number;
}