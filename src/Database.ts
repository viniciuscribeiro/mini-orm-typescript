// /src/Database.ts
import sqlite3 from 'sqlite3';
import { QueryBuilder } from './QueryBuilder'; // <-- 1. IMPORTE A NOVA CLASSE

const verboseSqlite = sqlite3.verbose();

class Database {
    private db: sqlite3.Database;

    constructor(dbPath: string) {
        this.db = new verboseSqlite.Database(dbPath, (err) => {
            if (err) {
                return console.error('Erro ao conectar ao banco:', err.message);
            }
            console.log('Conectado ao banco de dados SQLite!');
        });
    }

    // Método para executar queries que NÃO retornam dados (CREATE, INSERT, etc.)
    public run(sql: string, params: any[] = []): Promise<void> {
        return new Promise((resolve, reject) => {
            this.db.run(sql, params, (err) => {
                if (err) {
                    console.error('Erro ao executar query:', err.message);
                    return reject(err);
                }
                console.log(`Query executada: ${sql}`);
                resolve();
            });
        });
    }

    // NOVO MÉTODO: para executar queries que RETORNAM dados (SELECT)
    public all<T>(sql: string, params: any[] = []): Promise<T[]> {
        return new Promise((resolve, reject) => {
            this.db.all(sql, params, (err, rows: T[]) => {
                if (err) {
                    console.error('Erro ao buscar dados:', err.message);
                    return reject(err);
                }
                resolve(rows);
            });
        });
    }
    
    public close(): void {
        this.db.close((err) => {
            if (err) {
                return console.error(err.message);
            }
            console.log('Conexão fechada.');
        });
    }

    public table<T>(tableName: string): QueryBuilder<T> {
        return new QueryBuilder<T>(this, tableName);
    }
}

export { Database };