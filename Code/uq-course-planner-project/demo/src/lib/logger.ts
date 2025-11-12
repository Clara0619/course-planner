export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'silent'

type LoggerConfig = {
  level: LogLevel
  name?: string
}

const levelOrder: Record<Exclude<LogLevel, 'silent'>, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
}

export class Logger {
  private level: LogLevel
  private name?: string

  constructor(config?: Partial<LoggerConfig>) {
    this.level = config?.level ?? (import.meta.env.DEV ? 'debug' as const : 'info' as const)
    this.name = config?.name
  }

  setLevel(level: LogLevel) {
    this.level = level
  }

  private shouldLog(level: Exclude<LogLevel, 'silent'>): boolean {
    if (this.level === 'silent') return false
    return levelOrder[level] >= levelOrder[this.level as Exclude<LogLevel, 'silent'>]
  }

  private prefix(): string {
    return this.name ? `[${this.name}]` : ''
  }

  debug(...args: unknown[]) {
    if (this.shouldLog('debug')) console.debug(this.prefix(), ...args)
  }
  info(...args: unknown[]) {
    if (this.shouldLog('info')) console.info(this.prefix(), ...args)
  }
  warn(...args: unknown[]) {
    if (this.shouldLog('warn')) console.warn(this.prefix(), ...args)
  }
  error(...args: unknown[]) {
    if (this.shouldLog('error')) console.error(this.prefix(), ...args)
  }
}

export const appLogger = new Logger({ name: 'UQ-Planner' })


