import { mount } from 'cypress/react';

import Textarea from './Textarea.jsx';

describe('<Textarea />', () => {
  it('associates the label with the textarea', () => {
    mount(<Textarea label="Comment" />);

    cy.contains('label', 'Comment').click();

    cy.get('textarea').should('have.focus');
  });

  it('accepts user input', () => {
    mount(<Textarea label="Comment" />);

    cy.get('textarea').type('First line{enter}Second line');

    cy.get('textarea').should('have.value', 'First line\nSecond line');
  });

  it('supports the rows prop', () => {
    mount(<Textarea label="Comment" rows={7} />);

    cy.get('textarea').should('have.attr', 'rows', '7');
  });

  it('marks the field as required', () => {
    mount(<Textarea label="Comment" required />);

    cy.get('label span[aria-hidden="true"]').should('contain.text', '*');
    cy.get('textarea').should('have.attr', 'aria-required', 'true');
  });

  it('displays a hint and links it via aria-describedby', () => {
    mount(<Textarea label="Comment" hint="Up to 500 characters" />);

    cy.contains('p', 'Up to 500 characters')
      .invoke('attr', 'id')
      .then((hintId) => {
        cy.get('textarea').should('have.attr', 'aria-describedby', hintId);
      });
  });

  it('displays an error with role="alert" and sets aria-invalid', () => {
    mount(<Textarea label="Comment" error="Required field" />);

    cy.get('[role="alert"]').should('have.text', 'Required field');
    cy.get('textarea').should('have.attr', 'aria-invalid', 'true');
  });

  it('includes both IDs in aria-describedby when both error and hint are present', () => {
    mount(<Textarea label="Comment" error="Error" hint="Hint" />);

    cy.get('textarea')
      .invoke('attr', 'aria-describedby')
      .then((value) => {
        expect(value.split(' ')).to.have.length(2);
      });
  });

  it('hides error, hint, and asterisk, and resets resize when readOnly is true', () => {
    mount(<Textarea label="Comment" readOnly required error="Error" hint="Hint" resize="both" />);

    cy.get('[role="alert"]').should('not.exist');
    cy.contains('Hint').should('not.exist');
    cy.get('label span[aria-hidden="true"]').should('not.exist');
    cy.get('textarea').should('have.attr', 'data-resize', 'none');
  });

  it('forwards resize to a data attribute', () => {
    mount(<Textarea label="Comment" resize="vertical" />);

    cy.get('textarea').should('have.attr', 'data-resize', 'vertical');
  });

  it('disables the textarea when disabled is true', () => {
    mount(<Textarea label="Comment" disabled />);

    cy.get('textarea').should('be.disabled');
  });
});
