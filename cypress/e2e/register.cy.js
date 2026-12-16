describe('Register', () => {
  it('should register successfully', () => {
    const uniqueEmail = `test_${Date.now()}@example.com`;

    cy.intercept('POST', '**/api/auth/email/register').as('register');

    cy.visit('/register');

    cy.get('[data-cy="register-name"]').type('Test User');
    cy.get('[data-cy="register-surname"]').type('Test User');
    cy.get('[data-cy="register-email"]').type(uniqueEmail);
    cy.get('[data-cy="register-password"]').type('Password123!');
    cy.get('[data-cy="register-submit"]').click();

    cy.wait('@register').then(({ response }) => {
      expect(response?.statusCode).to.be.oneOf([200, 201]);
      expect(response?.body).to.have.property('message');
    });
  });

  it('should return error when email already exists', () => {
    cy.fixture('users').then(({ existingUser }) => {
      cy.intercept('POST', '**/api/auth/email/register').as('register');

      cy.visit('/register');

      cy.get('[data-cy="register-name"]').type('Existing User');
      cy.get('[data-cy="register-surname"]').type('Existing User');
      cy.get('[data-cy="register-email"]').type(existingUser.email);
      cy.get('[data-cy="register-password"]').type(existingUser.password);
      cy.get('[data-cy="register-submit"]').click();

      cy.wait('@register').then(({ response }) => {
        expect(response?.statusCode).to.be.oneOf([400, 409]);
        expect(response?.body).to.have.property('error');
      });
    });
  });
});
