import { useState } from 'react';
import { mount } from 'cypress/react';

import Rating from './Rating.jsx';

function Controlled({ initial = 0, onChange, ...props }) {
  const [value, setValue] = useState(initial);

  return (
    <Rating
      label="Your rating"
      {...props}
      value={value}
      onChange={(n) => {
        setValue(n);
        onChange?.(n);
      }}
    />
  );
}

describe('<Rating /> (read-only)', () => {
  it('has role="img" with a string label', () => {
    mount(<Rating readOnly value={4} label="Rating 4 out of 5" />);

    cy.get('[role="img"]').should('have.attr', 'aria-label', 'Rating 4 out of 5');
  });

  it('builds the label using a function of (value, max)', () => {
    mount(<Rating readOnly value={3} max={5} label={(v, m) => `${v} out of ${m}`} />);

    cy.get('[role="img"]').should('have.attr', 'aria-label', '3 out of 5');
  });

  it('renders the number of stars matching the value rounded up', () => {
    mount(<Rating readOnly value={3} label="r" />);
    cy.get('[role="img"] li').should('have.length', 3);
  });

  it('adds a partially filled star for fractional values', () => {
    mount(<Rating readOnly value={3.5} label="r" />);

    cy.get('[role="img"] li').should('have.length', 4);
    cy.get('[role="img"] li').eq(2).should('have.attr', 'style').and('contain', '--fill: 100%');
    cy.get('[role="img"] li').eq(3).should('have.attr', 'style').and('contain', '--fill: 50%');
  });

  it('clamps the value to max', () => {
    mount(<Rating readOnly value={9} max={5} label="r" count={2} />);

    cy.get('[role="img"] li').should('have.length', 5);
    cy.contains('p', '5 (2)').should('exist');
  });

  it('displays the "value (count)" text by default', () => {
    mount(<Rating readOnly value={4.5} count={12} label="r" />);

    cy.contains('p', '4.5 (12)').should('be.visible');
  });

  it('hides the text when isText={false}', () => {
    mount(<Rating readOnly value={4} count={12} isText={false} label="r" />);

    cy.get('p').should('not.exist');
  });

  it('renders no stars when rating is zero', () => {
    mount(<Rating readOnly value={0} label="r" />);

    cy.get('[role="img"] li').should('have.length', 0);
  });
});

describe('<Rating /> (interactive)', () => {
  it('renders a fieldset with a legend and max radio buttons (5 by default)', () => {
    mount(<Controlled />);

    cy.get('fieldset legend').should('have.text', 'Your rating');
    cy.get('input[type="radio"]').should('have.length', 5);
  });

  it('supports a custom max value', () => {
    mount(<Controlled max={10} />);

    cy.get('input[type="radio"]').should('have.length', 10);
  });

  it('checks the radio button matching the current value', () => {
    mount(<Controlled initial={3} />);

    cy.get('input[type="radio"]').eq(2).should('be.checked');
    cy.get('input[type="radio"]:checked').should('have.length', 1);
  });

  it('calls onChange with the star number when selected', () => {
    const onChange = cy.stub().as('onChange');
    mount(<Controlled onChange={onChange} />);

    cy.get('input[type="radio"]').eq(3).check({ force: true });

    cy.get('@onChange').should('have.been.calledOnceWith', 4);
    cy.get('input[type="radio"]').eq(3).should('be.checked');
  });

  it('allows changing the value to another rating', () => {
    mount(<Controlled initial={2} />);

    cy.get('input[type="radio"]').eq(4).check({ force: true });

    cy.get('input[type="radio"]').eq(4).should('be.checked');
    cy.get('input[type="radio"]').eq(1).should('not.be.checked');
  });

  it('shares the same name across all radio buttons', () => {
    mount(<Controlled />);

    cy.get('input[type="radio"]')
      .then(($inputs) => new Set([...$inputs].map((el) => el.name)).size)
      .should('eq', 1);
  });

  it('highlights stars up to the hovered one and resets on mouse leave', () => {
    mount(<Controlled initial={1} />);

    cy.get('fieldset li label').eq(3).trigger('mouseover');
    cy.get('fieldset li label.active, fieldset li label[class*="active"]').should('have.length', 4);

    cy.get('fieldset').trigger('mouseout');
    cy.get('fieldset').trigger('mouseleave');
    cy.get('fieldset li label.active, fieldset li label[class*="active"]').should('have.length', 1);
  });
});
