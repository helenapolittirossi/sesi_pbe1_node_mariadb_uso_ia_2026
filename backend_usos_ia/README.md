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

### Teste 01 — Listar usuários

![Teste 01](https://github.com/helenapolittirossi/sesi_pbe1_node_mariadb_uso_ia_2026/blob/main/backend_usos_ia/docs/teste01_listar_usuarios.png)

### Teste 02 — Cadastrar usuário

![Teste 02](https://github.com/helenapolittirossi/sesi_pbe1_node_mariadb_uso_ia_2026/blob/main/backend_usos_ia/docs/teste02_cadastrar_usuario.png)

### Teste 03 — Login

![Teste 03](https://github.com/helenapolittirossi/sesi_pbe1_node_mariadb_uso_ia_2026/blob/main/backend_usos_ia/docs/teste03_login.png)

### Teste 04 — Listar registros de uso de IA

![Teste 04](https://github.com/helenapolittirossi/sesi_pbe1_node_mariadb_uso_ia_2026/blob/main/backend_usos_ia/docs/teste04_listar_usoia.png)

### Teste 05 — Cadastrar uso de IA

![Teste 05](https://github.com/helenapolittirossi/sesi_pbe1_node_mariadb_uso_ia_2026/blob/main/backend_usos_ia/docs/teste05_cadastrar_usoia.png)

### Teste 06 — Atualizar uso de IA

![Teste 06](https://github.com/helenapolittirossi/sesi_pbe1_node_mariadb_uso_ia_2026/blob/main/backend_usos_ia/docs/teste06_atualizar_usoia.png)

### Teste 07 — Resumo dos riscos

![Teste 07](https://github.com/helenapolittirossi/sesi_pbe1_node_mariadb_uso_ia_2026/blob/main/backend_usos_ia/docs/teste07_resumo_riscos.png)

### Teste 08 — Excluir uso de IA

![Teste 08](https://github.com/helenapolittirossi/sesi_pbe1_node_mariadb_uso_ia_2026/blob/main/backend_usos_ia/docs/teste08_excluir_usoia.png)

### Teste 09 — Atualizar usuário

![Teste 09](https://github.com/helenapolittirossi/sesi_pbe1_node_mariadb_uso_ia_2026/blob/main/backend_usos_ia/docs/teste09_atualizar_usuario.png)

### Teste 10 — Excluir usuário

![Teste 10](https://github.com/helenapolittirossi/sesi_pbe1_node_mariadb_uso_ia_2026/blob/main/backend_usos_ia/docs/teste10_excluir_usuario.png)

## Diagrama

O diagrama do projeto está disponível na pasta `docs`.