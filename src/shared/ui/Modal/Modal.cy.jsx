import { useState } from 'react';
import { mount } from 'cypress/react';

import Modal from './Modal.jsx';

function WithToggle(props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Open
      </button>
      <Modal title="Confirmation" {...props} open={open} onClose={() => setOpen(false)}>
        <p>Are you sure?</p>
      </Modal>
    </>
  );
}

describe('<Modal />', () => {
  it('is closed and does not render content when open={false}', () => {
    mount(
      <Modal open={false} title="Title">
        <p>Content</p>
      </Modal>,
    );

    cy.get('dialog').should('not.have.attr', 'open');
    cy.contains('Content').should('not.exist');
  });

  it('displays the title, content, and links the title via aria-labelledby when open', () => {
    mount(
      <Modal open title="Title">
        <p>Content</p>
      </Modal>,
    );

    cy.get('dialog').should('have.attr', 'open');
    cy.contains('h2', 'Title').should('be.visible');
    cy.contains('Content').should('be.visible');
    cy.get('dialog')
      .invoke('attr', 'aria-labelledby')
      .then((id) => cy.get(`#${CSS.escape(id)}`).should('have.text', 'Title'));
  });

  it('renders into document.body via a portal', () => {
    mount(
      <Modal open title="Title">
        <p>Content</p>
      </Modal>,
    );

    cy.get('body > dialog').should('exist');
  });

  it('renders the footer only when passed', () => {
    mount(
      <Modal open title="With footer" footer={<button type="button">Confirm</button>}>
        <p>Content</p>
      </Modal>,
    );
    cy.get('footer').contains('button', 'Confirm').should('be.visible');
  });

  it('does not render a footer when the footer prop is omitted', () => {
    mount(
      <Modal open title="Without footer">
        <p>Content</p>
      </Modal>,
    );
    cy.get('dialog footer').should('not.exist');
  });

  it('has a default close button label and calls onClose when clicked', () => {
    const onClose = cy.stub().as('onClose');
    mount(
      <Modal open title="Title" onClose={onClose}>
        <p>Content</p>
      </Modal>,
    );

    cy.get('button[aria-label="Close dialog"]').click();

    cy.get('@onClose').should('have.been.called');
  });

  it('supports a custom closeLabel', () => {
    mount(
      <Modal open title="Title" closeLabel="Close window">
        <p>Content</p>
      </Modal>,
    );

    cy.get('button[aria-label="Close window"]').should('exist');
  });

  it('closes the modal when clicking the backdrop (the dialog element itself)', () => {
    const onClose = cy.stub().as('onClose');
    mount(
      <Modal open title="Title" onClose={onClose}>
        <p>Content</p>
      </Modal>,
    );

    // Clicking the dialog element itself simulates a backdrop click (e.target === e.currentTarget).
    cy.get('dialog').then(($dialog) => $dialog[0].click());

    cy.get('@onClose').should('have.been.called');
  });

  it('does NOT close the modal when clicking inside the panel', () => {
    const onClose = cy.stub().as('onClose');
    mount(
      <Modal open title="Title" onClose={onClose}>
        <p>Content</p>
      </Modal>,
    );

    cy.contains('Content').click();

    cy.get('@onClose').should('not.have.been.called');
  });

  describe('dismissible = false', () => {
    it('disables the close button', () => {
      mount(
        <Modal open title="Title" dismissible={false}>
          <p>Content</p>
        </Modal>,
      );

      cy.get('button[aria-label="Close dialog"]').should('be.disabled');
    });

    it('does not close the modal when clicking the backdrop', () => {
      const onClose = cy.stub().as('onClose');
      mount(
        <Modal open title="Title" dismissible={false} onClose={onClose}>
          <p>Content</p>
        </Modal>,
      );

      cy.get('dialog').then(($dialog) => $dialog[0].click());

      cy.get('@onClose').should('not.have.been.called');
      cy.get('dialog').should('have.attr', 'open');
    });
  });

  describe('external state control', () => {
    it('opens and closes in sync with the open prop', () => {
      mount(<WithToggle />);

      cy.get('dialog').should('not.have.attr', 'open');

      cy.contains('button', 'Open').click();
      cy.get('dialog').should('have.attr', 'open');
      cy.contains('Are you sure?').should('be.visible');

      cy.get('button[aria-label="Close dialog"]').click();
      cy.get('dialog').should('not.have.attr', 'open');
      cy.contains('Are you sure?').should('not.exist');
    });

    it('can be reopened after closing', () => {
      mount(<WithToggle />);

      cy.contains('button', 'Open').click();
      cy.get('button[aria-label="Close dialog"]').click();
      cy.get('dialog').should('not.have.attr', 'open');

      cy.contains('button', 'Open').click();
      cy.get('dialog').should('have.attr', 'open');
    });
  });
});
