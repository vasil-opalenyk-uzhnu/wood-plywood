import products from '../fixtures/products.json';
import categories from '../fixtures/categories.json';

describe('Product catalog', () => {
  beforeEach(() => {
    cy.stubRefreshAsGuest();
    cy.stubProducts(products);
    cy.intercept('GET', '**/categories*', { statusCode: 200, body: categories });
    cy.visitEnglish('/shop');
    cy.wait('@getProducts');
  });

  it('renders products returned by the API', () => {
    cy.contains('h3', 'Chef End-Grain Cutting Board').should('be.visible');
  });

  it('sends search text as a query parameter after debounce', () => {
    cy.intercept(
      {
        method: 'GET',
        pathname: '**/products',
        query: { search: 'Chef' },
      },
      {
        statusCode: 200,
        body: {
          items: [products[0]],
          total: 1,
          totalPages: 1,
        },
      },
    ).as('searchProducts');

    cy.get('input[placeholder="Search..."]').type('Chef');

    cy.contains('h3', 'Chef End-Grain Cutting Board').should('be.visible');
  });

  it('shows the empty state when the API returns no products', () => {
    cy.intercept('GET', '**/products*', {
      statusCode: 200,
      body: { items: [], total: 0, totalPages: 0, facets: { price: { min: 0, max: 0 } } },
    }).as('emptyProducts');
    cy.reload();
    cy.wait('@emptyProducts');
    cy.contains('h3', 'No products').should('be.visible');
    cy.contains('button', 'Clear filter').should('be.visible');
  });

  it('shows a recoverable error state when products cannot be loaded', () => {
    cy.intercept('GET', '**/products*', { forceNetworkError: true }).as('productsFailure');
    cy.reload();
    cy.wait('@productsFailure');
    cy.contains(/error while loading products/i).should('be.visible');
    cy.contains('button', 'Attempt to reload').should('be.visible');
  });

  it('opens the product details page from a product title', () => {
    cy.contains('a', 'Chef End-Grain Cutting Board').click();
    cy.location('pathname').should('eq', '/en/shop/chef-end-grain-cutting-board');
  });
});
