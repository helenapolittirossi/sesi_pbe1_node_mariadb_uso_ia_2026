# Backend — Usos de Inteligência Artificial

## Descrição
API desenvolvida para cadastrar e consultar informações sobre o uso de inteligência artificial por empresas, escolas e pessoas, registrando suas finalidades, tecnologias utilizadas e níveis de risco.

## Tecnologias utilizadas
- Node.js
- Express
- MariaDB
- MySQL2
- Insomnia

## Como executar
1. Criar o banco de dados executando o arquivo `db/script.sql`.
2. Instalar as dependências:
   ```bash
   npm install
   ```
3. Iniciar o servidor:
   ```bash
   npm start
   ```
4. O servidor ficará disponível em `http://localhost:3000`.

## Funcionalidades
- Cadastro, consulta, atualização e exclusão de usuários.
- Login de usuários.
- Cadastro, consulta, atualização e exclusão de registros de uso de IA.
- Consulta do resumo dos níveis de risco.

## Testes
Os testes foram realizados pelo Insomnia, utilizando os métodos GET, POST, PUT e DELETE.

## Diagrama
O diagrama do projeto está disponível na pasta `docs`.
