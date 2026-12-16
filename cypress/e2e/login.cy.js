describe('Login', () => {
  it('should login successfully', () => {
    cy.fixture('users').then(({ existingUser }) => {
      cy.intercept('POST', '**/api/auth/email/login').as('login');

      cy.visit('/login');

      cy.get('[data-cy="login-email"]').type(existingUser.email);
      cy.get('[data-cy="login-password"]').type(existingUser.password);
      cy.get('[data-cy="login-submit"]').click();

      cy.wait('@login').then(({ response }) => {
        expect(response?.statusCode).to.equal(200);

        expect(response?.body).to.have.property('message', 'Login successful');
        expect(response?.body).to.have.property('accessToken').to.be.a('string').and.not.be.empty;
      });

      cy.url().should('not.include', '/login');
    });
  });

  it('should login error invalid credentials', () => {
    cy.fixture('users').then(({ existingUser }) => {
      cy.intercept('POST', '**/api/auth/email/login').as('login');

      cy.visit('/login');

      cy.get('[data-cy="login-email"]').type(existingUser.email);
      cy.get('[data-cy="login-password"]').type('bad password');
      cy.get('[data-cy="login-submit"]').click();

      cy.wait('@login').then(({ response }) => {
        expect(response?.statusCode).to.equal(401);

        expect(response?.body?.error).to.have.property('code', 'invalidCredentials');
        expect(response?.body?.error).to.have.property('message', 'invalidCredentials');
      });
    });
  });
});
