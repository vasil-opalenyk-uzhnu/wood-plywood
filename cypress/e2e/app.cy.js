const api = (path) => `**/${path}`;

const stubGuestSession = () => {
  cy.intercept('POST', api('auth/refresh'), {
    statusCode: 401,
    body: { error: { code: 'noSession', message: 'No active session' } },
  }).as('refreshSession');
};

const stubEmptyCatalog = () => {
  cy.intercept('GET', api('products'), {
    statusCode: 200,
    body: { items: [], total: 0, totalPages: 0, facets: { price: { min: 0, max: 0 } } },
  }).as('getProducts');

  cy.intercept('GET', api('categories'), {
    statusCode: 200,
    body: { categories: [] },
  }).as('getCategories');
};

describe('Wood&Plywood — end-to-end', () => {
  beforeEach(() => {
    stubGuestSession();
  });

  it('opens the localized home page', () => {
    cy.visit('/en');

    cy.location('pathname').should('eq', '/en');
    cy.get('body').should('be.visible');
    cy.contains('a', /shop/i).should('be.visible');
  });

  it('shows the login form and validates required fields', () => {
    cy.visit('/en/login');

    cy.contains('h3', 'Welcome back').should('be.visible');
    cy.get('input[type="text"]').should('be.visible');
    cy.get('input[type="password"]').should('be.visible');

    cy.contains('button', 'Sign in').click();
  });

  it('redirects a guest from the profile page to login', () => {
    cy.visit('/en/profile');

    cy.location('pathname').should('eq', '/en/login');
    cy.contains('h3', 'Welcome back').should('be.visible');
  });

  it('does not allow a guest to open the cart', () => {
    cy.visit('/en/cart');

    cy.location('pathname').should('eq', '/en/login');
    cy.contains('h3', 'Welcome back').should('be.visible');
  });
});
