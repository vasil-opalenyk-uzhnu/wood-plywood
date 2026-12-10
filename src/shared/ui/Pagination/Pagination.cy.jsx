import { useState } from 'react';
import { mount } from 'cypress/react';

import Pagination from './Pagination.jsx';

const labels = {
  label: 'Pages',
  buttonPageLabel: (n) => `Page ${n}`,
  prevPageLabel: 'Previous',
  nextPageLabel: 'Next',
};

const prev = () => cy.get('[aria-label="Previous"]');
const next = () => cy.get('[aria-label="Next"]');
const pageButton = (n) => cy.get(`[aria-label="Page ${n}"]`);

function Controlled({ initial = 1, onChange, ...props }) {
  const [page, setPage] = useState(initial);

  return (
    <Pagination
      {...labels}
      {...props}
      page={page}
      onChange={(n) => {
        setPage(n);
        onChange?.(n);
      }}
    />
  );
}

describe('<Pagination />', () => {
  it('renders nothing when there is only one page', () => {
    mount(<Pagination {...labels} page={1} totalPages={1} />);

    cy.get('nav').should('not.exist');
  });

  it('renders navigation with a label and all pages when there are few pages', () => {
    mount(<Pagination {...labels} page={1} totalPages={5} />);

    cy.get('nav').should('have.attr', 'aria-label', 'Pages');
    [1, 2, 3, 4, 5].forEach((n) => pageButton(n).should('contain.text', String(n)));
    cy.get('li[aria-hidden="true"]').should('not.exist');
  });

  it('marks the current page with aria-current', () => {
    mount(<Pagination {...labels} page={3} totalPages={5} />);

    pageButton(3).should('have.attr', 'aria-current', 'page');
    pageButton(2).should('not.have.attr', 'aria-current');
  });

  it('supports buttonPageLabel as a string', () => {
    mount(<Pagination {...labels} buttonPageLabel="Page" page={1} totalPages={3} />);

    cy.get('[aria-label="Page 2"]').should('exist');
  });

  describe('previous / next buttons', () => {
    it('disables the previous button on the first page', () => {
      mount(<Pagination {...labels} page={1} totalPages={5} />);

      prev().should('be.disabled');
      next().should('not.be.disabled');
    });

    it('disables the next button on the last page', () => {
      mount(<Pagination {...labels} page={5} totalPages={5} />);

      next().should('be.disabled');
      prev().should('not.be.disabled');
    });

    it('navigates one page at a time', () => {
      const onChange = cy.stub().as('onChange');
      mount(<Controlled initial={3} totalPages={5} onChange={onChange} />);

      next().click();
      cy.get('@onChange').should('have.been.calledWith', 4);
      pageButton(4).should('have.attr', 'aria-current', 'page');

      prev().click().click();
      cy.get('@onChange').should('have.been.calledWith', 2);
      pageButton(2).should('have.attr', 'aria-current', 'page');
    });
  });

  describe('page selection', () => {
    it('calls onChange with the page number when clicked', () => {
      const onChange = cy.stub().as('onChange');
      mount(<Controlled initial={1} totalPages={5} onChange={onChange} />);

      pageButton(4).click();

      cy.get('@onChange').should('have.been.calledOnceWith', 4);
    });

    it('does not call onChange when clicking the current page', () => {
      const onChange = cy.stub().as('onChange');
      mount(<Controlled initial={2} totalPages={5} onChange={onChange} />);

      pageButton(2).click();

      cy.get('@onChange').should('not.have.been.called');
    });
  });

  describe('many pages', () => {
    it('shows an ellipsis only at the end when at the start', () => {
      mount(<Pagination {...labels} page={1} totalPages={20} />);

      pageButton(1).should('exist');
      pageButton(5).should('exist');
      pageButton(6).should('not.exist');
      pageButton(20).should('exist');
      cy.get('li[aria-hidden="true"]').should('have.length', 1);
    });

    it('shows ellipses on both sides and neighbors of the current page when in the middle', () => {
      mount(<Pagination {...labels} page={10} totalPages={20} />);

      [1, 9, 10, 11, 20].forEach((n) => pageButton(n).should('exist'));
      pageButton(8).should('not.exist');
      pageButton(12).should('not.exist');
      cy.get('li[aria-hidden="true"]').should('have.length', 2);
    });

    it('shows an ellipsis only at the start when at the end', () => {
      mount(<Pagination {...labels} page={20} totalPages={20} />);

      [1, 16, 20].forEach((n) => pageButton(n).should('exist'));
      pageButton(15).should('not.exist');
      cy.get('li[aria-hidden="true"]').should('have.length', 1);
    });

    it('respects siblingCount', () => {
      mount(<Pagination {...labels} page={10} totalPages={20} siblingCount={2} />);

      [8, 9, 10, 11, 12].forEach((n) => pageButton(n).should('exist'));
      pageButton(7).should('not.exist');
    });

    it('updates visible pages when navigating with the next button', () => {
      mount(<Controlled initial={1} totalPages={20} />);

      pageButton(6).should('not.exist');
      next().click().click().click().click().click();
      pageButton(6).should('have.attr', 'aria-current', 'page');
    });
  });

  describe('disabled state', () => {
    it('disables all buttons and does not call onChange', () => {
      const onChange = cy.stub().as('onChange');
      mount(<Pagination {...labels} page={2} totalPages={5} disabled onChange={onChange} />);

      cy.get('button').each(($button) => cy.wrap($button).should('be.disabled'));
      pageButton(3).click({ force: true });

      cy.get('@onChange').should('not.have.been.called');
    });
  });
});
