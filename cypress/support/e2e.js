import './commands';

// Keep browser state isolated between scenarios.
beforeEach(() => {
  cy.clearCookies();
  cy.clearLocalStorage();
});
