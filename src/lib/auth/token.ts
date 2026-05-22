const TOKEN_PREFIX = 'todo-x'

export function generateAuthToken(userId: string): string {
  const random = crypto.randomUUID().replace(/-/g, '')
  return `${TOKEN_PREFIX}.${userId}.${random}.${Date.now()}`
}

export function parseAuthToken(token: string): { userId: string } | null {
  if (!token.startsWith(`${TOKEN_PREFIX}.`)) return null

  const parts = token.split('.')
  if (parts.length !== 4) return null

  const userId = parts[1]
  if (!userId) return null

  return { userId }
}

export function isValidAuthToken(token: string | null | undefined): boolean {
  if (!token) return false
  return parseAuthToken(token) !== null
}
