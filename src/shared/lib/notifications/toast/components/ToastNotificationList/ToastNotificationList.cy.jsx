import { mount } from 'cypress/react';

import ToastNotificationList from './ToastNotificationList.jsx';
import { useToastStore } from '../../state/toastStore.js';
import { toast } from '../../toast.js';

describe('<ToastNotificationList />', () => {
  beforeEach(() => {
    cy.then(() => useToastStore.setState({ toasts: [] }));
  });

  it('is initially empty', () => {
    mount(<ToastNotificationList />);

    cy.get('[role="alert"], [role="status"]').should('not.exist');
  });

  it('displays a success toast with role="status"', () => {
    mount(<ToastNotificationList />);

    cy.then(() => toast.success('Saved'));

    cy.get('[role="status"]').should('be.visible').and('contain.text', 'Saved');
  });

  it('displays an error toast with role="alert"', () => {
    mount(<ToastNotificationList />);

    cy.then(() => toast.error('Something went wrong'));

    cy.get('[role="alert"]').should('be.visible').and('contain.text', 'Something went wrong');
  });

  ['info', 'warning'].forEach((type) => {
    it(`gives a ${type} toast role="status"`, () => {
      mount(<ToastNotificationList />);

      cy.then(() => toast[type]('Message'));

      cy.get('[role="status"]').should('contain.text', 'Message');
    });
  });

  it('displays multiple toasts simultaneously', () => {
    mount(<ToastNotificationList />);

    cy.then(() => {
      toast.info('First', { id: 'a' });
      toast.info('Second', { id: 'b' });
    });

    cy.get('[role="status"]').should('have.length', 2);
  });

  it('does not duplicate a toast with the same id', () => {
    mount(<ToastNotificationList />);

    cy.then(() => {
      toast.error('Attempt 1', { id: 'login-error' });
      toast.error('Attempt 2', { id: 'login-error' });
    });

    cy.get('[role="alert"]').should('have.length', 1).and('contain.text', 'Attempt 2');
  });

  it('keeps at most four toasts on screen at once', () => {
    mount(<ToastNotificationList />);

    cy.then(() => {
      for (let i = 1; i <= 6; i += 1) toast.info(`Toast ${i}`, { id: `t${i}`, duration: 0 });
    });

    cy.get('[role="status"]').should('have.length', 4);
    cy.contains('Toast 1').should('not.exist');
    cy.contains('Toast 6').should('exist');
  });

  it('uses closeLabel on the close button and removes the toast when clicked', () => {
    mount(<ToastNotificationList closeLabel="Close notification" />);

    cy.then(() => toast.info('Before closing', { duration: 0 }));
    cy.get('button[aria-label="Close notification"]').click();

    cy.contains('Before closing').should('not.exist');
    cy.then(() => expect(useToastStore.getState().toasts).to.have.length(0));
  });

  it('automatically dismisses after duration elapses', () => {
    cy.clock();
    mount(<ToastNotificationList />);

    cy.then(() => toast.info('Temporary', { duration: 3000 }));
    cy.contains('Temporary').should('exist');

    cy.tick(2900);
    cy.contains('Temporary').should('exist');

    cy.tick(200);
    cy.contains('Temporary').should('not.exist');
  });

  it('does not auto-dismiss when duration is 0', () => {
    cy.clock();
    mount(<ToastNotificationList />);

    cy.then(() => toast.info('Persistent', { duration: 0 }));
    cy.tick(60000);

    cy.contains('Persistent').should('exist');
  });

  it('pauses the auto-dismiss timer while hovered', () => {
    cy.clock();
    mount(<ToastNotificationList />);

    cy.then(() => toast.info('Delayed', { duration: 3000 }));

    cy.get('[role="status"]').trigger('pointerover', { force: true });
    cy.tick(10000);
    cy.contains('Delayed').should('exist');

    cy.get('[role="status"]').trigger('pointerout', { force: true });
    cy.tick(3100);
    cy.contains('Delayed').should('not.exist');
  });
});
