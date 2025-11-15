export const GAME_CONFIG = {
  ANIMATION_DELAY_VISITED: 10,
  ANIMATION_DELAY_PATH: 50,
  MAZE_GENERATION_MAX_ATTEMPTS: 100,
  BASE_SCORE_BONUS: 300,
  MIN_SCORE_BONUS: 50,
} as const

export const getCellSizeClass = (gridSize: number): string => {
  return gridSize > 23
    ? 'w-3 h-3 sm:w-4 sm:h-4'
    : 'w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6'
}

export const DIRECTION_ROTATION_MAP = {
  up: 'rotate-180',
  down: 'rotate-0',
  left: '-scale-x-100',
  right: 'scale-x-100',
} as const
