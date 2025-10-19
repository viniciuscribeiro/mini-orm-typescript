// /src/User.ts
import { BaseModel } from './BaseModel';

// Definimos a interface para o tipo 'User' para ter autocompletar
export interface User {
    id: number;
    name: string;
    email: string;
}

// A classe User herda toda a "mágica" do BaseModel
export class User extends BaseModel {
    // A única coisa que precisamos definir é o nome da tabela
    protected static tableName = 'users';
}