export type GameState = 'MENU' | 'PLAYING' | 'PAUSED' | 'GAMEOVER';

export type GameMode = 'SINGLE' | 'DOUBLE' | 'CHAOS';

export interface PlayerSkin {
  id: string;
  name: string;
  color: string;
  trailColor: string;
  roughness: number;
  metalness: number;
}

export const PLAYER_SKINS: PlayerSkin[] = [
  {
    id: 'cyan',
    name: 'Cyber Cyan',
    color: '#00f2fe',
    trailColor: '#4facfe',
    roughness: 0.2,
    metalness: 0.8,
  },
  {
    id: 'purple',
    name: 'Neon Violet',
    color: '#b5179e',
    trailColor: '#7209b7',
    roughness: 0.3,
    metalness: 0.6,
  },
  {
    id: 'amber',
    name: 'Solar Flare',
    color: '#ff9e00',
    trailColor: '#ff6d00',
    roughness: 0.1,
    metalness: 0.9,
  },
  {
    id: 'emerald',
    name: 'Emerald Matrix',
    color: '#10b981',
    trailColor: '#059669',
    roughness: 0.2,
    metalness: 0.7,
  },
];

export interface HighScoreRecord {
  score: number;
  survivalTime: number;
  rotations: number;
  mode: GameMode;
  date: string;
}

export interface ControlsState {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  jump: boolean;
}
