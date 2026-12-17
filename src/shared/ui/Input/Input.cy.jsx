import { useState } from 'react';
import { mount } from 'cypress/react';

import { Input, InputPassword, InputSearch } from './index.js';

describe('<Input />', () => {
  it('associates the label with the input (clicking the label focuses the input)', () => {
    mount(<Input label="Email" />);

    cy.contains('label', 'Email').click();

    cy.get('input').should('have.focus');
  });

  it('is required by default: displays an asterisk (hidden from screen readers) and sets aria-required', () => {
    mount(<Input label="Email" />);

    cy.get('label span[aria-hidden="true"]').should('contain.text', '*');
    cy.get('input').should('have.attr', 'aria-required', 'true');
  });

  it('does not mark the field as required when required={false}', () => {
    mount(<Input label="Email" required={false} />);

    cy.get('label span[aria-hidden="true"]').should('not.exist');
    cy.get('input').should('not.have.attr', 'aria-required');
  });

  it('uses type="text" by default and supports other input types', () => {
    mount(<Input label="Email" type="email" />);

    cy.get('input').should('have.attr', 'type', 'email');
  });

  it('accepts user input and passes it to onChange', () => {
    const onChange = cy.stub().as('onChange');
    mount(<Input label="Email" onChange={onChange} />);

    cy.get('input').type('abc');

    cy.get('input').should('have.value', 'abc');
    cy.get('@onChange').should('have.been.calledThrice');
  });

  it('forwards placeholder and other attributes to the input element', () => {
    mount(<Input label="Email" placeholder="you@example.com" name="email" autoComplete="email" />);

    cy.get('input')
      .should('have.attr', 'placeholder', 'you@example.com')
      .and('have.attr', 'name', 'email')
      .and('have.attr', 'autocomplete', 'email');
  });

  describe('error state', () => {
    it('displays a message with role="alert" and associates it with the input', () => {
      mount(<Input label="Email" error="Invalid email address" />);

      cy.get('[role="alert"]').should('be.visible').and('have.text', 'Invalid email address');
      cy.get('input').should('have.attr', 'aria-invalid', 'true');
      cy.get('[role="alert"]')
        .invoke('attr', 'id')
        .then((errorId) => {
          cy.get('input').should('have.attr', 'aria-describedby', errorId);
        });
    });

    it('has neither alert nor aria-invalid when there is no error', () => {
      mount(<Input label="Email" />);

      cy.get('[role="alert"]').should('not.exist');
      cy.get('input').should('not.have.attr', 'aria-invalid');
      cy.get('input').should('not.have.attr', 'aria-describedby');
    });
  });

  describe('modes', () => {
    it('disables the input when disabled is true', () => {
      mount(<Input label="Email" disabled />);

      cy.get('input').should('be.disabled');
    });

    it('makes the input read-only without an asterisk or error message when readOnly is true', () => {
      mount(<Input label="Email" readOnly error="Error" />);

      cy.get('input').should('have.attr', 'readonly');
      cy.get('label span[aria-hidden="true"]').should('not.exist');
      cy.get('[role="alert"]').should('not.exist');
    });

    it('visually hides the label while keeping it in the DOM when isLabelVisible={false}', () => {
      mount(<Input label="Email" isLabelVisible={false} />);

      cy.contains('label', 'Email').should('have.class', 'visible-hidden');
    });
  });
});

describe('<InputPassword />', () => {
  it('hides the password by default', () => {
    mount(<InputPassword label="Password" />);

    cy.get('input')
      .should('have.attr', 'type', 'password')
      .and('have.attr', 'autocomplete', 'current-password');
    cy.get('button')
      .should('have.attr', 'aria-label', 'Show password')
      .and('have.attr', 'aria-pressed', 'false');
  });

  it('toggles password visibility and updates the button label when clicked', () => {
    mount(<InputPassword label="Password" />);

    cy.get('input').type('secret');
    cy.get('button').click();

    cy.get('input').should('have.attr', 'type', 'text').and('have.value', 'secret');
    cy.get('button')
      .should('have.attr', 'aria-label', 'Hide password')
      .and('have.attr', 'aria-pressed', 'true');

    cy.get('button').click();
    cy.get('input').should('have.attr', 'type', 'password');
  });

  it('supports custom button labels', () => {
    mount(<InputPassword label="Password" showLabel="Show" hideLabel="Hide" />);

    cy.get('button').should('have.attr', 'aria-label', 'Show').click();
    cy.get('button').should('have.attr', 'aria-label', 'Hide');
  });

  it('does not submit the parent form when clicked', () => {
    const onSubmit = cy.stub().as('onSubmit');
    mount(
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
      >
        <InputPassword label="Password" />
      </form>,
    );

    cy.get('button').click();

    cy.get('@onSubmit').should('not.have.been.called');
  });

  it('displays an error message', () => {
    mount(<InputPassword label="Password" error="Too short" />);

    cy.get('[role="alert"]').should('have.text', 'Too short');
  });
});

describe('<InputSearch />', () => {
  function Controlled({ initial = '', onClear }) {
    const [value, setValue] = useState(initial);

    return <InputSearch label="Search" value={value} onChange={setValue} onClear={onClear} />;
  }

  it('has type="search" and autocomplete="off"', () => {
    mount(<Controlled />);

    cy.get('input').should('have.attr', 'type', 'search').and('have.attr', 'autocomplete', 'off');
  });

  it('passes the entered text to onChange (as a string rather than an event)', () => {
    const onChange = cy.stub().as('onChange');
    mount(<InputSearch label="Search" value="" onChange={onChange} />);

    cy.get('input').type('a');

    cy.get('@onChange').should('have.been.calledWith', 'a');
  });

  it('shows the clear button only when the input has text', () => {
    mount(<Controlled />);

    cy.get('button').should('not.exist');
    cy.get('input').type('oak');
    cy.get('button[aria-label="Clear search"]').should('be.visible');
  });

  it('clears the value, calls onClear, and refocuses the input when the clear button is clicked', () => {
    const onClear = cy.stub().as('onClear');
    mount(<Controlled initial="oak" onClear={onClear} />);

    cy.get('button[aria-label="Clear search"]').click();

    cy.get('input').should('have.value', '').and('have.focus');
    cy.get('@onClear').should('have.been.calledOnce');
    cy.get('button').should('not.exist');
  });

  it('clears a non-empty input on Escape', () => {
    const onClear = cy.stub().as('onClear');
    mount(<Controlled initial="oak" onClear={onClear} />);

    cy.get('input').focus();
    cy.get('input').type('{esc}');

    cy.get('input').should('have.value', '');
    cy.get('@onClear').should('have.been.calledOnce');
  });

  it('does nothing on Escape when the input is empty', () => {
    const onClear = cy.stub().as('onClear');
    mount(<Controlled onClear={onClear} />);

    cy.get('input').focus();
    cy.get('input').type('{esc}');

    cy.get('@onClear').should('not.have.been.called');
  });

  it('supports a custom clear button label', () => {
    mount(<InputSearch label="Search" value="x" onChange={() => {}} clearLabel="Clear" />);

    cy.get('button[aria-label="Clear"]').should('exist');
  });
});
