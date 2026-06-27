// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('cadastro', (email) => {
    let nome = "Ana"
    cy.get('#name').type(nome)
    cy.get('#email').type(email)
    cy.get('#password').type('Teste@123')
    cy.get('#confirm-password').type('Teste@123')
    cy.get('#terms-agreement').check()
    cy.get('#register-btn').click()
})

Cypress.Commands.add('login', (email, password) => {
  cy.visit('login.html')
  cy.get('#email').clear().type(email)
  cy.get('#password').clear().type(password)
  cy.get('#login-btn').click('')
})
