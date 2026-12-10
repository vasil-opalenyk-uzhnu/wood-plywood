Cypress.Commands.add('visitEnglish', (path = '') => {
  cy.visit(`/en${path}`);
});

Cypress.Commands.add('stubRefreshAsGuest', () => {
  cy.intercept('POST', '**/auth/refresh', {
    statusCode: 401,
    body: { error: { code: 'unauthorized', message: 'Unauthorized' } },
  }).as('refreshSession');
});

Cypress.Commands.add('stubProducts', (response) => {
  cy.intercept('GET', '**/products*', {
    statusCode: 200,
    body: response,
  }).as('getProducts');
});
