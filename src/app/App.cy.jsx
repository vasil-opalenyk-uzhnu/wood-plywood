import { Suspense } from 'react';
import { mount } from 'cypress/react';
import { MemoryRouter, useLocation } from 'react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GoogleOAuthProvider } from '@react-oauth/google';

import App from './App.jsx';
import ThemeProvider from './providers/theme/ThemeProvider.jsx';
import ToastProvider from './providers/toast/ToastProvider.jsx';
import { useSessionStore } from '@/entities/session';

function Location() {
  const { pathname } = useLocation();

  return <output data-cy="pathname">{pathname}</output>;
}

const mountApp = (entry) => {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });

  mount(
    <QueryClientProvider client={queryClient}>
      <GoogleOAuthProvider clientId="test-client-id">
        <MemoryRouter initialEntries={[entry]}>
          <ThemeProvider>
            <Suspense fallback={null}>
              <ToastProvider />
              <Location />
              <App />
            </Suspense>
          </ThemeProvider>
        </MemoryRouter>
      </GoogleOAuthProvider>
    </QueryClientProvider>,
  );
};

describe('<App />', () => {
  beforeEach(() => {
    cy.intercept('GET', '/locales/**', { statusCode: 200, body: {} });
    cy.intercept('POST', '**/auth/refresh', {
      statusCode: 401,
      body: { error: { code: 'invalidToken' } },
    }).as('refresh');

    cy.then(() => useSessionStore.setState({ accessToken: undefined, isSessionReady: false }));
  });

  it('attempts to refresh the session immediately on startup', () => {
    mountApp('/en/this-page-does-not-exist');

    cy.wait('@refresh');
  });

  it('marks the session as ready after the refresh response (even if it fails)', () => {
    mountApp('/en/this-page-does-not-exist');

    cy.wait('@refresh');
    cy.then(() => expect(useSessionStore.getState().isSessionReady).to.eq(true));
  });

  it('prepends the language prefix to a path without one', () => {
    mountApp('/this-page-does-not-exist');

    cy.get('[data-cy="pathname"]')
      .invoke('text')
      .should('match', /^\/(en|ua)\/this-page-does-not-exist$/);
  });

  it('displays the 404 page for an unknown route', () => {
    mountApp('/en/this-page-does-not-exist');

    cy.contains('h1', '404').should('be.visible');
  });

  it('redirects a guest from the private profile page to login in the same language', () => {
    mountApp('/ua/profile');

    cy.get('[data-cy="pathname"]').should('have.text', '/ua/login');
    cy.get('input[name="email"]').should('be.visible');
    cy.get('input[name="password"]').should('be.visible');
  });

  it('also redirects a guest from the cart to login', () => {
    mountApp('/en/cart');

    cy.get('[data-cy="pathname"]').should('have.text', '/en/login');
  });

  it('allows a guest to access the login page', () => {
    mountApp('/en/login');

    cy.get('[data-cy="pathname"]').should('have.text', '/en/login');
    cy.get('form').should('be.visible');
  });

  it('redirects an authenticated user away from the login page', () => {
    cy.intercept('POST', '**/auth/refresh', {
      statusCode: 200,
      body: { accessToken: 'jwt-token' },
    }).as('refreshOk');
    cy.intercept('GET', '**/users/**', { statusCode: 200, body: {} });
    cy.intercept('GET', '**/cart/**', { statusCode: 200, body: { count: 0 } });
    mountApp('/en/login');

    cy.wait('@refreshOk');
    cy.get('[data-cy="pathname"]').should('not.have.text', '/en/login');
  });
});
