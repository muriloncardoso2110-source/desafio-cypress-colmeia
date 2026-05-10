describe('Exploração da Área de Bancos de Dados - Colmeia', () => {
  
  const endpoint = 'https://teste-colmeia-qa.colmeia-corp.com/dashboard/campanha/bancos-de-dados';

  beforeEach(() => {
    cy.visit(endpoint);
  });

  it('Deve conseguir criar um banco de dados novo (Caminho Feliz)', () => {

    const meuBanco = `Banco_Murilo_${Date.now()}`;

    cy.contains('button', 'Criar').click({ force: true });

    cy.get('input[placeholder="Nome do item"]').type(meuBanco);
    cy.contains('button', 'Salvar').click();

    cy.contains(meuBanco).should('be.visible');
  });

  it('Deve validar que o campo de nome é obrigatório', () => {

    cy.contains('button', 'Criar').click({ force: true });
    cy.contains('button', 'Salvar').click();

    cy.contains('O nome do item é obrigatório').should('be.visible');
  });

  it('Teste de stress: Criar banco com nome muito extenso', () => {

    const nomeGigante = 'Teste_Cypress_'.repeat(10); 

    cy.contains('button', 'Criar').click({ force: true });
    cy.get('input[placeholder="Nome do item"]').type(nomeGigante);
    cy.contains('button', 'Salvar').click();

    cy.contains(nomeGigante).should('exist');
  });

  it('Segurança: Validar comportamento com caracteres especiais (SQL Injection)', () => {

    const payloadSeguranca = "'; DROP TABLE bancos; --";

    cy.contains('button', 'Criar').click({ force: true });
    cy.get('input[placeholder="Nome do item"]').type(payloadSeguranca);
    cy.contains('button', 'Salvar').click();

    cy.get('body').should('not.contain', 'Error');
    cy.contains(payloadSeguranca).should('be.visible');
  });

});