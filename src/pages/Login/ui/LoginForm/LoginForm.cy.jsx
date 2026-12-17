import { Suspense } from 'react';
import { mount } from 'cypress/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import LoginForm from './LoginForm.jsx';
import ToastProvider from '@/app/providers/toast/ToastProvider.jsx';
import { useSessionStore } from '@/entities/session';
import { useToastStore } from '@/shared/lib/notifications/toast/state/toastStore.js';

function Location() {
  const { pathname, search } = useLocation();

  return <output data-cy="location">{`${pathname}${search}`}</output>;
}

const mountLogin = (entry = '/en/login') => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });

  mount(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[entry]}>
        <Suspense fallback={null}>
          <ToastProvider />
          <Location />
          <Routes>
            <Route path="/:lng/login" element={<LoginForm />} />
            <Route path="/" element={<h1>Home</h1>} />
            <Route path="/:lng/cart" element={<h1>Cart</h1>} />
          </Routes>
        </Suspense>
      </MemoryRouter>
    </QueryClientProvider>,
  );
};

const email = () => cy.get('input[name="email"]');
const password = () => cy.get('input[name="password"]');
const submit = () => cy.get('button[type="submit"]');

const fillAndSubmit = (emailValue = 'user@example.com', passwordValue = 'secret') => {
  email().type(emailValue);
  password().type(passwordValue);
  submit().click();
};

describe('<LoginForm />', () => {
  beforeEach(() => {
    cy.intercept('GET', '/locales/**', { statusCode: 200, body: {} });
    cy.intercept('POST', '**/auth/email/login', {
      statusCode: 200,
      body: { accessToken: 'jwt-token' },
    }).as('login');

    cy.then(() => {
      useSessionStore.setState({ accessToken: undefined, isSessionReady: true });
      useToastStore.setState({ toasts: [] });
    });
  });

  describe('appearance', () => {
    it('renders email and password fields along with the submit button', () => {
      mountLogin();

      email().should('be.visible').and('have.value', '');
      password().should('be.visible').and('have.attr', 'type', 'password');
      submit().should('be.visible').and('not.be.disabled');
    });

    it('includes localized links to registration and password recovery', () => {
      mountLogin('/ua/login');

      cy.get('a[href="/ua/register"]').should('exist');
      cy.get('a[href="/ua/forgot-password"]').should('exist');
    });

    it('toggles password input type when clicking the show password button', () => {
      mountLogin();

      password().type('secret');
      cy.get('button[aria-pressed]').click();

      password().should('have.attr', 'type', 'text').and('have.value', 'secret');
    });
  });

  describe('validation', () => {
    it('does not submit an empty form and displays errors for both fields', () => {
      mountLogin();

      submit().click();

      cy.get('[role="alert"]').should('have.length', 2);
      email().should('have.attr', 'aria-invalid', 'true');
      password().should('have.attr', 'aria-invalid', 'true');
      cy.get('@login.all').should('have.length', 0);
    });

    it('displays an error for an invalid email while typing', () => {
      mountLogin();

      email().type('not-an-email');

      email().should('have.attr', 'aria-invalid', 'true');
      cy.get('[role="alert"]').should('have.length', 1);
    });

    it('clears the error once the email becomes valid', () => {
      mountLogin();

      email().type('not-an-email');
      cy.get('[role="alert"]').should('exist');

      email().clear().type('user@example.com');

      cy.get('[role="alert"]').should('not.exist');
      email().should('not.have.attr', 'aria-invalid');
    });

    it('does not submit the form with an invalid email', () => {
      mountLogin();

      fillAndSubmit('bad-email', 'secret');

      cy.get('@login.all').should('have.length', 0);
    });
  });

  describe('successful login', () => {
    it('sends the normalized email and password to /auth/email/login', () => {
      mountLogin();

      fillAndSubmit('  User@Example.COM ', 'secret');

      cy.wait('@login').its('request.body').should('deep.equal', {
        email: 'user@example.com',
        password: 'secret',
      });
    });

    it('stores the access token in the session store', () => {
      mountLogin();

      fillAndSubmit();
      cy.wait('@login');

      cy.then(() => expect(useSessionStore.getState().accessToken).to.eq('jwt-token'));
    });

    it('shows a success notification and redirects to the home page', () => {
      mountLogin();

      fillAndSubmit();

      cy.get('[data-cy="location"]').should('have.text', '/');
      cy.contains('h1', 'Home').should('be.visible');
      cy.get('[role="status"]').should('exist');
    });

    it('redirects the user back to the page they came from before login', () => {
      const queryClient = new QueryClient();
      mount(
        <QueryClientProvider client={queryClient}>
          <MemoryRouter
            initialEntries={[
              {
                pathname: '/en/login',
                state: { from: { pathname: '/en/cart', search: '?x=1', hash: '' } },
              },
            ]}
          >
            <Suspense fallback={null}>
              <Location />
              <Routes>
                <Route path="/:lng/login" element={<LoginForm />} />
                <Route path="/:lng/cart" element={<h1>Cart</h1>} />
              </Routes>
            </Suspense>
          </MemoryRouter>
        </QueryClientProvider>,
      );

      fillAndSubmit();

      cy.get('[data-cy="location"]').should('have.text', '/en/cart?x=1');
      cy.contains('h1', 'Cart').should('be.visible');
    });

    it('disables the submit button and shows a loading state while the request is in flight', () => {
      cy.intercept('POST', '**/auth/email/login', {
        delay: 800,
        statusCode: 200,
        body: { accessToken: 'jwt-token' },
      }).as('slowLogin');
      mountLogin();

      fillAndSubmit();

      submit().should('be.disabled').and('have.attr', 'aria-busy', 'true');
      cy.wait('@slowLogin');
    });
  });

  describe('login errors', () => {
    it('displays an error notification on invalid credentials and keeps the user on the login page', () => {
      cy.intercept('POST', '**/auth/email/login', {
        statusCode: 401,
        body: { error: { code: 'invalidCredentials', message: 'Invalid credentials' } },
      }).as('badLogin');
      mountLogin();

      fillAndSubmit('user@example.com', 'wrong-password');
      cy.wait('@badLogin');

      cy.get('[role="alert"]')
        .filter(':contains("Invalid credentials"), :contains("invalidCredentials")')
        .should('exist');
      cy.get('[data-cy="location"]').should('have.text', '/en/login');
      cy.then(() => expect(useSessionStore.getState().accessToken).to.be.undefined);
    });

    it('re-enables the submit button after an error so the user can retry', () => {
      cy.intercept('POST', '**/auth/email/login', {
        statusCode: 401,
        body: { error: { code: 'invalidCredentials' } },
      }).as('badLogin');
      mountLogin();

      fillAndSubmit();
      cy.wait('@badLogin');

      submit().should('not.be.disabled').and('not.have.attr', 'aria-busy');
    });

    it('displays a notification on network error', () => {
      cy.intercept('POST', '**/auth/email/login', { forceNetworkError: true }).as('networkFail');
      mountLogin();

      fillAndSubmit();
      cy.wait('@networkFail');

      cy.get('[role="alert"]').should('exist');
      cy.get('[data-cy="location"]').should('have.text', '/en/login');
    });

    it('replaces the previous error notification rather than duplicating it on repeated errors', () => {
      cy.intercept('POST', '**/auth/email/login', {
        statusCode: 500,
        body: { error: { message: 'Server exploded' } },
      }).as('serverError');
      mountLogin();

      fillAndSubmit();
      cy.wait('@serverError');
      submit().click();
      cy.wait('@serverError');

      cy.get('[role="alert"]:contains("Server exploded")').should('have.length', 1);
    });
  });
});
