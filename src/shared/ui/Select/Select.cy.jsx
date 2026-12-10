import { useState } from 'react';
import { mount } from 'cypress/react';

import Select from './Select.jsx';

const options = [
  { value: 'popularity-asc', label: 'Most popular' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low', disabled: true },
];

function Controlled({ initial = 'popularity-asc', onChange, ...props }) {
  const [value, setValue] = useState(initial);

  return (
    <Select
      id="sort"
      label="Sort by"
      options={options}
      {...props}
      value={value}
      onChange={(next, event) => {
        setValue(next);
        onChange?.(next, event);
      }}
    />
  );
}

describe('<Select />', () => {
  it('has a visually hidden yet accessible label linked to the select', () => {
    mount(<Controlled />);

    cy.contains('label', 'Sort by')
      .should('have.class', 'visible-hidden')
      .and('have.attr', 'for', 'sort');
    cy.get('select#sort').should('exist');
  });

  it('renders all options and selects the current one', () => {
    mount(<Controlled initial="price-asc" />);

    cy.get('option').should('have.length', 3);
    cy.get('select').should('have.value', 'price-asc');
    cy.get('option:selected').should('have.text', 'Price: low to high');
  });

  it('calls onChange with the new value when selection changes', () => {
    const onChange = cy.stub().as('onChange');
    mount(<Controlled onChange={onChange} />);

    cy.get('select').select('price-asc');

    cy.get('@onChange').should('have.been.calledOnce');
    cy.get('@onChange').its('firstCall.args.0').should('eq', 'price-asc');
    cy.get('select').should('have.value', 'price-asc');
  });

  it('allows selecting an option by its visible text', () => {
    mount(<Controlled />);

    cy.get('select').select('Price: low to high');

    cy.get('select').should('have.value', 'price-asc');
  });

  it('marks an option as disabled', () => {
    mount(<Controlled />);

    cy.get('option[value="price-desc"]').should('be.disabled');
  });

  it('prepends a prefix to option labels', () => {
    mount(<Controlled prefix="Sort" />);

    cy.get('option').first().should('have.text', 'Sort: Most popular');
  });

  it('displays the placeholder as a disabled empty option', () => {
    mount(<Controlled initial="" placeholder="Select..." />);

    cy.get('option')
      .first()
      .should('have.value', '')
      .and('be.disabled')
      .and('have.text', 'Select...');
    cy.get('select').invoke('prop', 'value').should('eq', '');
    cy.get('option').first().should('have.prop', 'selected', true);
  });

  it('does not crash when options are omitted', () => {
    mount(<Select id="empty" label="Empty" value="" onChange={() => {}} />);

    cy.get('select#empty option').should('have.length', 0);
  });

  it('disables the select when disabled is true', () => {
    mount(<Controlled disabled />);

    cy.get('select').should('be.disabled');
  });
});
