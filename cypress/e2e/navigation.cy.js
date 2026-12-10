describe('Navigation and public pages', () => {
  beforeEach(() => {
    cy.stubRefreshAsGuest();
  });

  it('opens the English home page', () => {
    cy.visitEnglish();
    cy.location('pathname').should('eq', '/en');
    cy.get('body').should('be.visible').and('not.be.empty');
  });

  it('shows the not-found page for an unknown route', () => {
    cy.visitEnglish('/this-page-does-not-exist');
    cy.contains(/not found|page not found|404/i).should('be.visible');
  });

  it('redirects a guest away from the protected profile page', () => {
    cy.visitEnglish('/profile');
    cy.location('pathname').should('include', '/en/login');
    cy.get('form').should('be.visible');
  });

  it('redirects a guest away from the protected cart page', () => {
    cy.visitEnglish('/cart');
    cy.location('pathname').should('include', '/en/login');
    cy.get('form').should('be.visible');
  });
});
