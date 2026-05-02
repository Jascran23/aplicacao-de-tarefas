# 📝 Aplicação de Tarefas

Projeto desenvolvido como parte das atividades práticas da certificação do curso DevStart, utilizando React, Context API, Hooks e React Router.

---

## 📸 Preview do Projeto

### Página Inicial
![Home](./src/assets/home-preview.png)

### Página de Adicionar Tarefa
![Add Task](./src/assets/add-task-preview.png)

---

### Preview do Projeto

- Preview Site: [Solution Page](https://aplicacao-de-tarefas-phi.vercel.app/)

## 🚀 Sobre o Projeto

A Aplicação de Tarefas é um sistema simples de gerenciamento de tarefas (To-Do List), permitindo:

- ✅ Adicionar tarefas
- ✏️ Editar tarefas
- 🗑️ Excluir tarefas
- ✔️ Marcar tarefas como concluídas
- 💾 Persistência de dados utilizando LocalStorage
- 🔄 Navegação entre páginas utilizando React Router

---

## 🎨 Design da Interface

O design da interface foi criado utilizando a IA Google Stitch, recebendo posteriormente adaptações, melhorias visuais e implementação manual no código.

Toda a construção da aplicação, lógica, componentização e integração em React foram desenvolvidas manualmente.

---

## 🛠️ Tecnologias Utilizadas

- React
- React Router DOM
- Context API
- Hooks (useState, useEffect, useContext)
- LocalStorage
- React Icons
- CSS3

---

## 📂 Estrutura do Projeto

```bash
src/
├── components/
│   └── SideBar.jsx
│
├── context/
│   └── TaskContext.jsx
│
├── pages/
│   ├── Home.jsx
│   └── AddTask.jsx
│
├── styles/
│   └── global.css
│
├── App.js
└── index.js
```

---

## ⚙️ Funcionalidades

### 🏠 Home
- Visualização das tarefas
- Dashboard com:
  - Tarefas pendentes
  - Tarefas concluídas
  - Total de tarefas
- Exclusão de tarefas
- Marcação de tarefas concluídas
- Edição de tarefas

### ➕ Adicionar Tarefa
- Cadastro de nova tarefa
- Edição de tarefa existente
- Validação de formulário

---

## 💾 Persistência de Dados

As tarefas são armazenadas no navegador utilizando:

```javascript
localStorage
```

Isso permite manter os dados salvos mesmo após atualizar a página.

---

## ▶️ Como Executar o Projeto

### Clone o repositório

```bash
git clone https://github.com/Jascran23/aplicacao-de-tarefas.git
```

### Entre na pasta

```bash
cd aplicacao-de-tarefas
```

### Instale as dependências

```bash
npm install
```

### Execute o projeto

```bash
npm start
```

---

## 🌐 Rotas da Aplicação

| Página | Rota |
|---|---|
| Home | `/` |
| Adicionar tarefa | `/add-task` |
| Editar tarefa | `/add-task/:id` |

---

## 📚 Aprendizados

Durante o desenvolvimento deste projeto foram praticados:

- Estruturação de aplicações React
- Componentização
- Gerenciamento global de estado
- Navegação com React Router
- Manipulação de formulários
- Persistência de dados
- Boas práticas de organização de código

---

## 👨‍💻 Autor

Desenvolvido por Jean Carlos  
Projeto acadêmico desenvolvido para a certificação DevStart.