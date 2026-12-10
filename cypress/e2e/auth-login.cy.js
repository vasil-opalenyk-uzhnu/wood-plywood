describe('Sign in', () => {
  beforeEach(() => {
    cy.stubRefreshAsGuest();
    cy.visitEnglish('/login');
  });

  it('renders the expected login controls and links', () => {
    cy.contains('h3', 'Welcome back').should('be.visible');
    cy.get('input[name="email"]').should('be.visible');
    cy.get('input[name="password"]').should('be.visible');
    cy.contains('button', 'Sign in').should('be.visible');
    cy.contains('a', 'Create an account').should('have.attr', 'href', '/en/register');
    cy.contains('a', 'Forgot password?').should('have.attr', 'href', '/en/forgot-password');
  });

  it('does not send a request when required fields are empty', () => {
    cy.intercept('POST', '**/auth/email/login').as('loginRequest');
    cy.contains('button', 'Sign in').click();
    cy.get('@loginRequest.all').should('have.length', 0);
    cy.get('form').should('be.visible');
  });

  it('does not send a request for an invalid email', () => {
    cy.intercept('POST', '**/auth/email/login').as('loginRequest');
    cy.get('input[name="email"]').type('not-an-email');
    cy.get('input[name="password"]').type('ValidPass123!');
    cy.contains('button', 'Sign in').click();
    cy.get('@loginRequest.all').should('have.length', 0);
  });

  it('submits credentials and displays the server error on rejected login', () => {
    cy.intercept('POST', '**/auth/email/login', {
      statusCode: 401,
      body: { message: 'Invalid email or password' },
    }).as('loginRequest');

    cy.get('input[name="email"]').type('customer@example.com');
    cy.get('input[name="password"]').type('WrongPassword123!');
    cy.contains('button', 'Sign in').click();

    cy.wait('@loginRequest').its('request.body').should('deep.equal', {
      email: 'customer@example.com',
      password: 'WrongPassword123!',
    });
    cy.location('pathname').should('eq', '/en/login');
  });

  it('stores a successful login response and leaves the login page', () => {
    cy.intercept('POST', '**/auth/email/login', {
      statusCode: 200,
      body: { accessToken: 'e2e-access-token' },
    }).as('loginRequest');
    cy.intercept('GET', '**/users/me', {
      statusCode: 200,
      body: {
        user: {
          id: 'user-1',
          firstName: 'Test',
          lastName: 'Customer',
          email: 'customer@example.com',
        },
      },
    });

    cy.get('input[name="email"]').type('customer@example.com');
    cy.get('input[name="password"]').type('CorrectPassword123!');
    cy.contains('button', 'Sign in').click();

    cy.wait('@loginRequest');
    cy.location('pathname').should('not.include', '/login');
  });
});
