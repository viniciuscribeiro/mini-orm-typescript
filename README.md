# MiniORM: Um Mapeador Objeto-Relacional construído do zero 🛠️

<br>

Este projeto explora os fundamentos por trás de ORMs populares como Prisma e Sequelize, traduzindo a complexidade de queries SQL em uma interface de programação orientada a objetos, fluente e elegante.

**Antes (SQL puro):**

```typescript
db.all("SELECT id, email FROM users WHERE name = 'Alice'");
```

**Depois (Com o MiniORM):**

```typescript
User.select('id', 'email').where('name', '=', 'Alice').get();
```

-----

## 📑 Índice

  - [Sobre o Projeto](https://www.google.com/search?q=%23-sobre-o-projeto)
  - [Arquitetura em Camadas](https://www.google.com/search?q=%23-arquitetura-em-camadas)
  - [Como Usar (Exemplos de API)](https://www.google.com/search?q=%23-como-usar-exemplos-de-api)
  - [Tecnologias Utilizadas](https://www.google.com/search?q=%23-tecnologias-utilizadas)
  - [Como Executar o Projeto](https://www.google.com/search?q=%23-como-executar-o-projeto)
  - [Contato](https://www.google.com/search?q=%23-Contato)

-----

## 📖 Sobre o Projeto

O MiniORM é um projeto acadêmico com o objetivo de desmistificar o funcionamento interno de um Mapeador Objeto-Relacional. Em vez de ser uma aplicação para um usuário final, é uma **ferramenta para desenvolvedores**, construída do zero com TypeScript, focando em princípios de arquitetura de software, abstração e design patterns.

O resultado é uma pequena biblioteca que permite a manipulação de um banco de dados SQLite de forma programática e segura.

-----

## 🏗️ Arquitetura em Camadas

O sistema foi construído em três camadas de abstração, onde cada camada se apoia na anterior:

### **Camada 1: O Driver (`Database.ts`)**

A base de tudo. Esta classe é a única que fala diretamente com o banco de dados.

  - **Responsabilidade:** Gerenciar a conexão com o SQLite e executar strings SQL puras de forma assíncrona (usando `Promises`).
  - **Métodos expostos:** `run()` (para `INSERT`, `UPDATE`, `CREATE`) e `all()` (para `SELECT`).

### **Camada 2: O Construtor de Queries (`QueryBuilder.ts`)**

A primeira camada de abstração, que elimina a necessidade de escrever SQL manualmente.

  - **Responsabilidade:** Oferecer uma interface fluente para construir queries de forma programática.
  - **Métodos expostos:** `.select()`, `.where()`, e o `.get()` que traduz os métodos encadeados em uma string SQL parametrizada e a executa usando a Camada 1.

### **Camada 3: O Modelo ORM (`BaseModel.ts` e `User.ts`)**

A camada final de abstração, que mapeia tabelas do banco para classes no código.

  - **Responsabilidade:** Representar uma tabela como uma classe e expor métodos estáticos para consulta.
  - **Métodos expostos:** `User.all()`, `User.where(...)`, etc. Esses métodos utilizam a Camada 2 por debaixo dos panos para executar as ações.

-----

## ✨ Como Usar (Exemplos de API)

A utilização do MiniORM foi projetada para ser simples e intuitiva.

**1. Definindo um Modelo:**

```typescript
// /src/User.ts
import { BaseModel } from './BaseModel';

export class User extends BaseModel {
    // Basta especificar o nome da tabela
    protected static tableName = 'users';
}
```

**2. Iniciando a Conexão:**

```typescript
import { Database } from './Database';
import { BaseModel } from './BaseModel';

const db = new Database('./main.db');
BaseModel.use(db); // Injeta a conexão em todos os modelos
```

**3. Fazendo Consultas:**

```typescript
// Buscar todos os usuários
const allUsers = await User.all<User>();

// Selecionar colunas específicas e filtrar com 'where'
const alice = await User.select<User>('email', 'name')
                        .where('name', '=', 'Alice')
                        .get();
```

-----

## 🚀 Tecnologias Utilizadas

  - **Node.js**
  - **TypeScript**
  - **SQLite3** (Driver do banco de dados)
  - **POO (Programação Orientada a Objetos):** Classes, Herança, Métodos Estáticos.

-----

## ⚙️ Como Executar o Projeto

**Pré-requisitos:**

  - [Node.js](https://nodejs.org/en/) (v18 ou superior)

**1. Clone o repositório e instale as dependências:**

```bash
git clone https://github.com/viniciuscribeiro/mini-orm.git # Substitua pela URL correta
cd mini-orm
npm install
```

**2. Execute o script de teste:**
O arquivo `src/index.ts` contém um exemplo de uso que cria a tabela, insere dados e faz consultas.

```bash
npm start
```

O terminal exibirá o resultado das queries construídas e executadas pelo ORM.

-----

## 📞 Contato

**Vinicius Cordeiro Ribeiro**

  - **Email:** viniciuscordeiroribeiro@gmail.com
  - **LinkedIn:** [https://www.linkedin.com/in/viniciuscordeiroribeiro/](https://www.linkedin.com/in/viniciuscordeiroribeiro/)
  - **GitHub:** [https://github.com/viniciuscribeiro](https://github.com/viniciuscribeiro)