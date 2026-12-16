declare module 'sql.js' {
  interface SqlJsInitOptions {
    locateFile?: (file: string) => string
  }
  interface SqlStatement {
    bind: (params: unknown[]) => void
    step: () => boolean
    getAsObject: () => Record<string, unknown>
    free: () => void
  }
  interface SqlDatabase {
    run: (sql: string, params?: unknown[]) => void
    prepare: (sql: string) => SqlStatement
    export: () => Uint8Array
    close: () => void
  }
  interface SqlJsStatic {
    Database: new (data?: Uint8Array) => SqlDatabase
  }
  export default function initSqlJs(config?: SqlJsInitOptions): Promise<SqlJsStatic>
}
