describe('Protected account areas', () => {
  beforeEach(() => {
    cy.stubRefreshAsGuest();
  });

  it('does not expose cart contents to a guest', () => {
    cy.visitEnglish('/cart');
    cy.location('pathname').should('include', '/en/login');
    cy.contains('h3', 'Welcome back').should('be.visible');
  });

  it('does not expose profile and session management to a guest', () => {
    cy.visitEnglish('/profile');
    cy.location('pathname').should('include', '/en/login');
    cy.contains('h3', 'Welcome back').should('be.visible');
  });
});
