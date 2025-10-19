// /src/QueryBuilder.ts

import { Database } from './Database';

class QueryBuilder<T> {
    protected db: Database;
    protected tableName: string;

    // Arrays para guardar as partes da nossa query
    protected fields: string[] = ['*']; // Por padrão, seleciona tudo (*)
    protected whereClauses: { column: string; operator: string; value: any; }[] = [];

    constructor(db: Database, tableName: string) {
        this.db = db;
        this.tableName = tableName;
    }

    // Método para especificar quais colunas selecionar
    public select(...fields: string[]): this {
        this.fields = fields;
        return this; // Retornar 'this' permite encadear métodos (ex: .select().where())
    }

    // Método para adicionar uma cláusula WHERE
    public where(column: string, operator: string, value: any): this {
        this.whereClauses.push({ column, operator, value });
        return this;
    }

    // O método mágico que vai juntar tudo, construir a query e executá-la
    public async get(): Promise<T[]> {
        let sql = `SELECT ${this.fields.join(', ')} FROM ${this.tableName}`;
        const params: any[] = [];

        if (this.whereClauses.length > 0) {
            const whereConditions = this.whereClauses.map(clause => {
                params.push(clause.value);
                return `${clause.column} ${clause.operator} ?`;
            }).join(' AND ');

            sql += ` WHERE ${whereConditions}`;
        }

        console.log(`Query Gerada: ${sql}`);
        console.log(`Parâmetros:`, params);

        return this.db.all<T>(sql, params);
    }
}

export { QueryBuilder };