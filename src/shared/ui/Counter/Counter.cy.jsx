import { useState } from 'react';
import { mount } from 'cypress/react';

import Counter from './Counter.jsx';

function Controlled({ initial = 1, onChange, ...props }) {
  const [value, setValue] = useState(initial);

  return (
    <Counter
      label="Quantity"
      {...props}
      value={value}
      onChange={(next) => {
        setValue(next);
        onChange?.(next);
      }}
    />
  );
}

const minus = () => cy.get('button').first();
const plus = () => cy.get('button').last();
const input = () => cy.get('input');

describe('<Counter />', () => {
  it('displays the initial value and has an accessible group name', () => {
    mount(<Controlled initial={3} />);

    input().should('have.value', '3');
    cy.get('[role="group"]').should('have.attr', 'aria-labelledby');
    cy.get('[role="status"]').should('contain.text', 'Quantity: 3');
  });

  describe('buttons', () => {
    it('"+" increases the value by a step and notifies onChange', () => {
      const onChange = cy.stub().as('onChange');
      mount(<Controlled initial={2} onChange={onChange} />);

      plus().click();

      input().should('have.value', '3');
      cy.get('@onChange').should('have.been.calledOnceWith', 3);
    });

    it('"−" decreases the value by one step', () => {
      const onChange = cy.stub().as('onChange');
      mount(<Controlled initial={5} onChange={onChange} />);

      minus().click();

      input().should('have.value', '4');
      cy.get('@onChange').should('have.been.calledOnceWith', 4);
    });

    it('takes its own step into account', () => {
      mount(<Controlled initial={10} step={5} max={100} />);

      plus().click();
      input().should('have.value', '15');

      minus().click().click();
      input().should('have.value', '5');
    });

    it('"−" turns off at the minimum (default is 1)', () => {
      mount(<Controlled initial={1} />);

      minus().should('be.disabled');
      plus().should('not.be.disabled');
    });

    it('"+" turns off at the maximum setting', () => {
      mount(<Controlled initial={10} max={10} />);

      plus().should('be.disabled');
      minus().should('not.be.disabled');
    });

    it('when switched off, it locks both the buttons and the field', () => {
      mount(<Controlled initial={5} disabled />);

      minus().should('be.disabled');
      plus().should('be.disabled');
      input().should('be.disabled');
    });
  });

  describe('accessibility of button labels', () => {
    it('The "+" button has the label incrementLabel.', () => {
      mount(<Controlled initial={5} incrementLabel="Add" decrementLabel="Subtract" />);

      plus().should('have.attr', 'aria-label', 'Add');
    });

    it('the "−" button has the label decrementLabel', () => {
      mount(<Controlled initial={5} incrementLabel="Add" decrementLabel="Subtract" />);

      minus().should('have.attr', 'aria-label', 'Subtract');
    });

    it('the default labels correspond to the button actions', () => {
      mount(<Controlled initial={5} />);

      plus().should('have.attr', 'aria-label', 'Increase quantity');
      minus().should('have.attr', 'aria-label', 'Decrease quantity');
    });
  });

  describe('manual entry', () => {
    it('discards non-numeric characters', () => {
      mount(<Controlled initial={1} />);

      input().clear().type('a1b2-c');

      input().should('have.value', '12');
    });

    it('applies the value upon pressing Enter', () => {
      const onChange = cy.stub().as('onChange');
      mount(<Controlled initial={1} onChange={onChange} />);

      input().clear().type('7{enter}');

      cy.get('@onChange').should('have.been.calledOnceWith', 7);
      cy.get('[role="status"]').should('contain.text', ': 7');
    });

    it('applies the value on loss of focus', () => {
      const onChange = cy.stub().as('onChange');
      mount(<Controlled initial={1} onChange={onChange} />);

      input().clear().type('8').blur();

      cy.get('@onChange').should('have.been.calledOnceWith', 8);
    });

    it('limits the value to a maximum', () => {
      mount(<Controlled initial={1} max={10} />);

      input().clear().type('500{enter}');

      input().should('have.value', '10');
    });

    it('limits the value to a minimum', () => {
      mount(<Controlled initial={5} min={2} />);

      input().clear().type('0{enter}');

      input().should('have.value', '2');
    });

    it('an empty field returns the previous value', () => {
      const onChange = cy.stub().as('onChange');
      mount(<Controlled initial={4} onChange={onChange} />);

      input().clear().type('{enter}');

      input().should('have.value', '4');
      cy.get('@onChange').should('not.have.been.called');
    });

    it('does not trigger onChange if the value has not changed', () => {
      const onChange = cy.stub().as('onChange');
      mount(<Controlled initial={4} onChange={onChange} />);

      input().clear().type('4{enter}');

      cy.get('@onChange').should('not.have.been.called');
    });
  });

  describe('keyboard', () => {
    it('ArrowUp increases, ArrowDown decreases', () => {
      mount(<Controlled initial={5} />);

      input().focus().type('{uparrow}{uparrow}');
      input().should('have.value', '7');

      input().type('{downarrow}');
      input().should('have.value', '6');
    });

    it('the arrows do not go beyond the limits', () => {
      mount(<Controlled initial={1} max={2} />);

      input().focus().type('{downarrow}');
      input().should('have.value', '1');

      input().type('{uparrow}{uparrow}{uparrow}');
      input().should('have.value', '2');
    });
  });
});
