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

<a id="indice"></a>

## Índice

  - [Sobre o Projeto](#sobre-o-projeto)
  - [Arquitetura em Camadas](#arquitetura-em-camadas)
  - [Como Usar (Exemplos de API)](#como-usar-exemplos-de-api)
  - [Tecnologias Utilizadas](#tecnologias-utilizadas)
  - [Como Executar o Projeto](#como-executar-o-projeto)
  - [Contato](#contato)

-----

<a id="sobre-o-projeto"></a>

## Sobre o Projeto

O MiniORM é um projeto acadêmico com o objetivo de desmistificar o funcionamento interno de um Mapeador Objeto-Relacional. Em vez de ser uma aplicação para um usuário final, é uma **ferramenta para desenvolvedores**, construída do zero com TypeScript, focando em princípios de arquitetura de software, abstração e design patterns.

O resultado é uma pequena biblioteca que permite a manipulação de um banco de dados SQLite por meio de consultas encadeadas. Os valores dos filtros são passados como parâmetros ao SQLite.

-----

<a id="arquitetura-em-camadas"></a>

## Arquitetura em Camadas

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

<a id="como-usar-exemplos-de-api"></a>

## Como Usar (Exemplos de API)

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

<a id="tecnologias-utilizadas"></a>

## Tecnologias Utilizadas

  - **Node.js**
  - **TypeScript**
  - **SQLite3** (Driver do banco de dados)
  - **POO (Programação Orientada a Objetos):** Classes, Herança, Métodos Estáticos.

-----

<a id="como-executar-o-projeto"></a>

## Como Executar o Projeto

**Pré-requisitos:**

  - [Node.js](https://nodejs.org/en/) (v18 ou superior)

**1. Clone o repositório e instale as dependências:**

```bash
git clone https://github.com/viniciuscribeiro/mini-orm-typescript.git
cd mini-orm-typescript
npm install
```

**2. Execute a demonstração local:**
O arquivo `src/index.ts` contém um exemplo de uso que cria a tabela, insere dados e faz consultas.

```bash
npm start
```

O terminal exibirá o resultado das queries construídas e executadas pelo ORM.

-----

<a id="contato"></a>

## Contato

**Vinicius Cordeiro Ribeiro**

  - **Email:** viniciuscordeiroribeiro@gmail.com
  - **LinkedIn:** [https://www.linkedin.com/in/viniciuscordeiroribeiro/](https://www.linkedin.com/in/viniciuscordeiroribeiro/)
  - **GitHub:** [https://github.com/viniciuscribeiro](https://github.com/viniciuscribeiro)