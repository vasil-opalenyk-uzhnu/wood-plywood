describe('Cart', () => {
  beforeEach(() => {
    cy.fixture('users').then(({ existingUser }) => {
      cy.login(existingUser.email, existingUser.password);
      cy.clearCart();
    });
  });

  it('should add product to cart and remove it', () => {
    cy.intercept('GET', '**/api/products').as('getProducts');
    cy.intercept('POST', '**/api/carts/items').as('addToCart');
    cy.intercept('GET', '**/api/carts').as('getCart');
    cy.intercept('DELETE', '**/api/carts/items/*').as('deleteFromCart');

    cy.visit('/shop');

    cy.get('[data-cy="add-to-cart"]').first().click();
    cy.wait('@addToCart').then(({ response }) => {
      expect(response?.statusCode).to.be.oneOf([200, 201]);
    });

    cy.visit('/cart');
    cy.wait('@getCart').then(({ response }) => {
      expect(response?.statusCode).to.be.oneOf([200, 304]);
    });
    cy.get('[data-cy="cart-item"]').should('have.length.at.least', 1);

    cy.reload();
    cy.wait('@getCart').then(({ response }) => {
      expect(response?.statusCode).to.be.oneOf([200, 304]);
    });
    cy.get('[data-cy="cart-item"]').should('have.length.at.least', 1);

    cy.get('[data-cy="cart-item-delete"]').first().click();
    cy.wait('@deleteFromCart').then(({ response }) => {
      expect(response?.statusCode).to.be.oneOf([200, 204]);
    });
  });
});
