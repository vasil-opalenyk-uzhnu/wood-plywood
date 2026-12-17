describe('Logout', () => {
  beforeEach(() => {
    cy.fixture('users').then(({ existingUser }) => {
      cy.login(existingUser.email, existingUser.password);
    });
  });

  it('should logout successfully and restrict access to protected routes', () => {
    cy.intercept('POST', '**/api/auth/logout').as('logout');

    cy.visit('/profile');

    cy.get('[data-cy="logout-button"]').click();
    cy.wait('@logout').then(({ response }) => {
      expect(response?.statusCode).to.be.oneOf([200, 204]);
    });

    cy.url().should('not.include', '/profile');

    cy.visit('/profile');
    cy.url().should('include', '/login');
  });
});
