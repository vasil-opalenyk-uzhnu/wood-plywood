import { mount } from 'cypress/react';

import Tabs from './Tabs.jsx';

const tabs = [
  { label: 'Description', content: <p>Description content</p> },
  { label: 'Specifications', content: <p>Specifications content</p> },
  { label: 'Reviews', content: <p>Reviews content</p> },
];

const tab = (i) => cy.get('[role="tab"]').eq(i);

describe('<Tabs />', () => {
  it('renders a tablist with a label and tabs', () => {
    mount(<Tabs label="Product information" tabs={tabs} />);

    cy.get('[role="tablist"]').should('have.attr', 'aria-label', 'Product information');
    cy.get('[role="tab"]').should('have.length', 3);
    cy.get('[role="tabpanel"]').should('have.length', 3);
  });

  it('activates the first tab by default', () => {
    mount(<Tabs label="Info" tabs={tabs} />);

    tab(0).should('have.attr', 'aria-selected', 'true').and('have.attr', 'tabindex', '0');
    tab(1).should('have.attr', 'aria-selected', 'false').and('have.attr', 'tabindex', '-1');
    cy.contains('Description content').should('be.visible');
    cy.contains('Specifications content').should('not.exist');
  });

  it('supports defaultIndex', () => {
    mount(<Tabs label="Info" tabs={tabs} defaultIndex={2} />);

    tab(2).should('have.attr', 'aria-selected', 'true');
    cy.contains('Reviews content').should('be.visible');
  });

  it('switches panels when clicking a tab', () => {
    mount(<Tabs label="Info" tabs={tabs} />);

    tab(1).click();

    tab(1).should('have.attr', 'aria-selected', 'true');
    tab(0).should('have.attr', 'aria-selected', 'false');
    cy.contains('Specifications content').should('be.visible');
    cy.contains('Description content').should('not.be.visible');
  });

  it('lazily mounts tab content and keeps it mounted after the first visit', () => {
    mount(<Tabs label="Info" tabs={tabs} />);

    cy.contains('Reviews content').should('not.exist');

    tab(2).click();
    cy.contains('Reviews content').should('be.visible');

    tab(0).click();
    cy.contains('Reviews content').should('exist').and('not.be.visible');
  });

  it('links tabs and panels via aria-controls / aria-labelledby', () => {
    mount(<Tabs label="Info" tabs={tabs} />);

    tab(1)
      .invoke('attr', 'aria-controls')
      .then((panelId) => {
        cy.get(`#${CSS.escape(panelId)}`)
          .should('have.attr', 'role', 'tabpanel')
          .invoke('attr', 'aria-labelledby')
          .then((tabId) => {
            cy.get(`#${CSS.escape(tabId)}`).should('contain.text', 'Specifications');
          });
      });
  });

  it('hides inactive panels', () => {
    mount(<Tabs label="Info" tabs={tabs} />);

    cy.get('[role="tabpanel"]').eq(0).should('not.have.attr', 'hidden');
    cy.get('[role="tabpanel"]').eq(1).should('have.attr', 'hidden');
  });

  describe('keyboard navigation', () => {
    it('moves to and focuses the next tab on ArrowRight', () => {
      mount(<Tabs label="Info" tabs={tabs} />);

      tab(0).focus().trigger('keydown', { key: 'ArrowRight' });

      tab(1).should('have.attr', 'aria-selected', 'true').and('have.focus');
    });

    it('wraps to the first tab on ArrowRight from the last tab', () => {
      mount(<Tabs label="Info" tabs={tabs} defaultIndex={2} />);

      tab(2).focus().trigger('keydown', { key: 'ArrowRight' });

      tab(0).should('have.attr', 'aria-selected', 'true').and('have.focus');
    });

    it('wraps to the last tab on ArrowLeft from the first tab', () => {
      mount(<Tabs label="Info" tabs={tabs} />);

      tab(0).focus().trigger('keydown', { key: 'ArrowLeft' });

      tab(2).should('have.attr', 'aria-selected', 'true').and('have.focus');
    });

    it('navigates to the first and last tabs on Home and End', () => {
      mount(<Tabs label="Info" tabs={tabs} defaultIndex={1} />);

      tab(1).focus().trigger('keydown', { key: 'End' });
      tab(2).should('have.attr', 'aria-selected', 'true');

      tab(2).trigger('keydown', { key: 'Home' });
      tab(0).should('have.attr', 'aria-selected', 'true');
    });

    it('ignores other keys', () => {
      mount(<Tabs label="Info" tabs={tabs} />);

      tab(0).focus().trigger('keydown', { key: 'a' });

      tab(0).should('have.attr', 'aria-selected', 'true');
    });
  });
});
