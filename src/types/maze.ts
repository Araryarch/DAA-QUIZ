export type Cell =
  | 'empty'
  | 'wall'
  | 'player'
  | 'objective'
  | 'path'
  | 'visited'

export interface Position {
  x: number
  y: number
}

export type Algorithm = 'dfs'
export type Direction = 'up' | 'down' | 'left' | 'right'
