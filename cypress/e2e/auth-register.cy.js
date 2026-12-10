describe('Registration', () => {
  beforeEach(() => {
    cy.stubRefreshAsGuest();
    cy.visitEnglish('/register');
  });

  it('renders all registration fields', () => {
    cy.contains('h3', 'Create an account').should('be.visible');
    cy.get('input[name="firstName"]').should('be.visible');
    cy.get('input[name="lastName"]').should('be.visible');
    cy.get('input[name="email"]').should('be.visible');
    cy.get('input[name="password"]').should('be.visible');
    cy.contains('button', 'Create account').should('be.visible');
  });

  it('prevents submission when required data is missing', () => {
    cy.intercept('POST', '**/auth/email/register').as('registerRequest');
    cy.contains('button', 'Create account').click();
    cy.get('@registerRequest.all').should('have.length', 0);
  });

  it('sends normalized form values to the registration endpoint', () => {
    cy.intercept('POST', '**/auth/email/register', {
      statusCode: 201,
      body: { success: true },
    }).as('registerRequest');

    cy.get('input[name="firstName"]').type('Olena');
    cy.get('input[name="lastName"]').type('Testova');
    cy.get('input[name="email"]').type('olena@example.com');
    cy.get('input[name="password"]').type('StrongPassword123!');
    cy.contains('button', 'Create account').click();

    cy.wait('@registerRequest').its('request.body').should('deep.equal', {
      firstName: 'Olena',
      lastName: 'Testova',
      email: 'olena@example.com',
      password: 'StrongPassword123!',
    });
  });

  it('keeps the form available when the email is already registered', () => {
    cy.intercept('POST', '**/auth/email/register', {
      statusCode: 409,
      body: { message: 'Email already exists' },
    }).as('registerRequest');

    cy.get('input[name="firstName"]').type('Olena');
    cy.get('input[name="lastName"]').type('Testova');
    cy.get('input[name="email"]').type('existing@example.com');
    cy.get('input[name="password"]').type('StrongPassword123!');
    cy.contains('button', 'Create account').click();

    cy.wait('@registerRequest');
    cy.location('pathname').should('eq', '/en/register');
    cy.contains('button', 'Create account').should('be.visible');
  });
});
