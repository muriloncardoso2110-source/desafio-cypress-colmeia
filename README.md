# Desafio de Automação de Testes - Gestão de Bancos de Dados (ColmeIA)

Este repositório é da automação de testes desenvolvida para validar a funcionalidade de criação e gestão de bancos de dados no ambiente de QA da ColmeIA.

## 🧪 Cenários de Teste Implementados
O projeto foi estruturado para validar o sistema em 4 níveis:

1. **Caminho Feliz (Sucesso)**: Criação de banco com nome válido e confirmação na listagem.
2. **Validação de Erro**: Bloqueio de criação sem nome (campo obrigatório).
3. **Teste de Stress**: Validação de layout com nomes de 100+ caracteres.
4. **Segurança (SQL Injection)**: Teste de estabilidade com caracteres especiais e comandos.

## 🚀 Tecnologias Utilizadas
* **Cypress** 
* **Node.js**
* **JavaScript**

## 🛠️ Como Executar
1. Instale as dependências: `npm install`
2. Abra o Cypress: `npx cypress open`

---
**Desenvolvido por:** Murilo do Nascimento Cardoso
