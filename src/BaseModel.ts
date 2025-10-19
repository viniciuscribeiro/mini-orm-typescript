// /src/BaseModel.ts
import { Database } from './Database';
import { QueryBuilder } from './QueryBuilder';

// Uma classe abstrata não pode ser instanciada, apenas herdada.
export abstract class BaseModel {
    protected static db: Database;
    protected static tableName: string;

    // Método para "injetar" a conexão do banco de dados no modelo base
    public static use(db: Database) {
        this.db = db;
    }

    // Atalho para iniciar o QueryBuilder na tabela correta
    private static query<T extends BaseModel>(): QueryBuilder<T> {
        return new QueryBuilder<T>(this.db, this.tableName);
    }

    // --- Métodos de Atalho (Shortcuts) ---
    // Agora podemos chamar User.select('name') em vez de db.table('users').select('name')

    public static select<T extends BaseModel>(...fields: string[]): QueryBuilder<T> {
        return this.query<T>().select(...fields);
    }

    public static where<T extends BaseModel>(column: string, operator: string, value: any): QueryBuilder<T> {
        return this.query<T>().where(column, operator, value);
    }
    
    public static async all<T extends BaseModel>(): Promise<T[]> {
        return this.query<T>().get();
    }
}