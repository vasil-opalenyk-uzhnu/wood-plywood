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

Cypress.Commands.add('login', (email, password) => {
  cy.intercept('POST', '**/api/auth/email/login').as('login');
  cy.visit('/login');

  cy.get('[data-cy="login-email"]').type(email);
  cy.get('[data-cy="login-password"]').type(password);
  cy.get('[data-cy="login-submit"]').click();

  cy.wait('@login').then(({ response }) => {
    expect(response?.statusCode).to.equal(200);
    const token = response?.body?.accessToken;
    expect(token).to.be.a('string').and.not.be.empty;

    cy.wrap(token).as('accessToken');
  });
});

Cypress.Commands.add('clearCart', () => {
  cy.get('@accessToken').then((token) => {
    cy.request({
      method: 'DELETE',
      url: 'http://localhost:5000/api/carts',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      failOnStatusCode: false,
    });
  });
});
