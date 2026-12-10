import { mount } from 'cypress/react';
import { MemoryRouter } from 'react-router';

import Button from './Button.jsx';

describe('<Button />', () => {
  it('render button with text and type="button" by default', () => {
    mount(<Button>Add to cart</Button>);

    cy.contains('button', 'Add to cart').should('have.attr', 'type', 'button');
  });

  it('accepts type="submit"', () => {
    mount(<Button type="submit">Submit</Button>);

    cy.get('button').should('have.attr', 'type', 'submit');
  });

  it('triggers onClick upon a click', () => {
    const onClick = cy.stub().as('onClick');
    mount(<Button onClick={onClick}>Click</Button>);

    cy.get('button').click();

    cy.get('@onClick').should('have.been.calledOnce');
  });

  it('the disabled button does not respond to a click', () => {
    const onClick = cy.stub().as('onClick');
    mount(
      <Button onClick={onClick} disabled>
        Disabled button
      </Button>,
    );

    cy.get('button').should('be.disabled').click({ force: true });

    cy.get('@onClick').should('not.have.been.called');
  });

  describe('loading state', () => {
    it('displays loadingText instead of the content, disables the button, and sets aria-busy', () => {
      mount(
        <Button loading loadingText="Loading...">
          Submit
        </Button>,
      );

      cy.get('button')
        .should('be.disabled')
        .and('have.attr', 'aria-busy', 'true')
        .and('contain.text', 'Loading...')
        .and('not.contain.text', 'Submit');
    });

    it('has the text "Loading..." by default', () => {
      mount(<Button loading>Submit</Button>);

      cy.get('button').should('contain.text', 'Loading...');
    });

    it('does not trigger onClick during loading', () => {
      const onClick = cy.stub().as('onClick');
      mount(
        <Button loading onClick={onClick}>
          Submit
        </Button>,
      );

      cy.get('button').click({ force: true });

      cy.get('@onClick').should('not.have.been.called');
    });

    it('without loading, there is no aria-busy.', () => {
      mount(<Button>Ок</Button>);

      cy.get('button').should('not.have.attr', 'aria-busy');
    });
  });

  it('passes additional attributes to the element', () => {
    mount(
      <Button aria-label="Close" data-cy="close">
        x
      </Button>,
    );

    cy.get('[data-cy="close"]').should('have.attr', 'aria-label', 'Close');
  });

  describe('link mode (prop "to")', () => {
    const mountLink = (props) =>
      mount(
        <MemoryRouter>
          <Button to="/en/shop" {...props}>
            Go shop
          </Button>
        </MemoryRouter>,
      );

    it('renders an <a> with the required href', () => {
      mountLink();

      cy.contains('a', 'Go shop').should('have.attr', 'href', '/en/shop');
    });

    it('triggers onClick upon a click', () => {
      const onClick = cy.stub().as('onClick');
      mountLink({ onClick });

      cy.get('a').click();

      cy.get('@onClick').should('have.been.called');
    });

    it('when disabled, it is marked with aria-disabled, removed from the tab order, and does not trigger onClick.', () => {
      const onClick = cy.stub().as('onClick');
      mountLink({ onClick, disabled: true });

      cy.get('a')
        .should('have.attr', 'aria-disabled', 'true')
        .and('have.attr', 'tabindex', '-1')
        .click();

      cy.get('@onClick').should('not.have.been.called');
    });
  });
});
