/// <reference types="cypress"/>
import user from "../fixtures/usuario.json"

describe('Funcionalidade: Login no Hub de Leitura', () => {
  // beforeEach(() => {
  //   cy.visit('login.html')
  // });

  it('Deve fazer o login com sucesso usando import', () => {
    cy.login(user.usuario, user.senha)
    cy.url().should('contain', 'dashboard')
  });

  it.only('Deve fazer o login com sucesso usando fixture', () => {
    cy.fixture('usuario').then(user => {  // pode colocar usuario.json
      cy.login(user.usuario, user.senha)
    })
    cy.url().should('contain', 'dashboard')
  });

});