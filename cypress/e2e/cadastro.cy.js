const faker = require('faker-br');

describe('funcionalidade: Cadastro no Hub de Leitura', () => {
  
  beforeEach(() => {
    // Dado que... - Pré-requisito
    cy.visit("register.html")
  });

  it('Deve fazer o cadastro com campos obrigatórios', () => {
    // Quando... - Ações
    let nome = faker.name.firstName()
    let sobrenome = faker.name.lastName()
    let email = faker.internet.email(nome)
    let email2 = `emailtest+${Date.now()}@email.com.br`

    cy.get('#name').type(`${nome} ${sobrenome}`)
    cy.get('#email').type(email2)
    cy.get('#password').type('Teste@123')
    cy.get('#confirm-password').type('Teste@123')
    cy.get('#terms-agreement').check()
    cy.get('#register-btn').click()

    // Então... - Resultado esperado
    // cy.get('#user-name').should('contain', nome)
    cy.get('#user-name').should('contain', `${nome} ${sobrenome}`)
  });

  it.only('Deve bloquear cadastro quando o email estiver repetido', () => {
    // Usando comando custom
    let email = `emailtest+${Date.now()}@email.com.br`
    cy.cadastro(email)
    cy.visit("register.html")
    cy.get('#name').type('Ana')
    cy.get('#email').type(email)
    cy.get('#password').type('Teste@123')
    cy.get('#confirm-password').type('Teste@123')
    cy.get('#terms-agreement').check()
    cy.get('#register-btn').click()

    cy.get('#alert-container').should('contain', 'Erro')
  });

  it('Deve adicionar um livro disponível ao carrinho', () => {
    cy.visit('catalog.html')
    let livro = cy.get(':nth-child(1) > .card > .card-body > .card-title > .text-dark')
    cy.get(':nth-child(1) > .card > .card-body > .mt-auto > .d-grid > .btn-primary').click()
    
    cy.visit('basket.html')

    cy.get('.card-title').should('contain', livro)
  });

})
