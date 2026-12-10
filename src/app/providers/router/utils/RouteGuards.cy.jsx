import { mount } from 'cypress/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';

import RequireAuth from './RequireAuth.jsx';
import RequireGuest from './RequireGuest.jsx';
import { useSessionStore } from '@/entities/session';

function Location() {
  const { pathname } = useLocation();

  return <output data-cy="pathname">{pathname}</output>;
}

const setSession = ({ token, ready }) => {
  cy.then(() => {
    useSessionStore.setState({ accessToken: token, isSessionReady: ready });
  });
};

const mountAuthGuard = (initialEntry) =>
  mount(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Location />
      <Routes>
        <Route
          path="/:lng/profile"
          element={
            <RequireAuth>
              <h1>Private page</h1>
            </RequireAuth>
          }
        />
        <Route path="/:lng/login" element={<h1>Login page</h1>} />
      </Routes>
    </MemoryRouter>,
  );

const mountGuestGuard = (initialEntry) =>
  mount(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Location />
      <Routes>
        <Route
          path="/:lng/login"
          element={
            <RequireGuest>
              <h1>Login form</h1>
            </RequireGuest>
          }
        />
        <Route path="/" element={<h1>Home</h1>} />
        <Route path="/:lng/cart" element={<h1>Cart</h1>} />
      </Routes>
    </MemoryRouter>,
  );

describe('<RequireAuth />', () => {
  it('renders nothing and does not redirect while the session is not ready', () => {
    setSession({ token: undefined, ready: false });
    mountAuthGuard('/en/profile');

    cy.contains('Private page').should('not.exist');
    cy.contains('Login page').should('not.exist');
    cy.get('[data-cy="pathname"]').should('have.text', '/en/profile');
  });

  it('renders content for an authenticated user', () => {
    setSession({ token: 'token', ready: true });
    mountAuthGuard('/en/profile');

    cy.contains('h1', 'Private page').should('be.visible');
    cy.get('[data-cy="pathname"]').should('have.text', '/en/profile');
  });

  it('redirects a guest to the login page in the same language', () => {
    setSession({ token: undefined, ready: true });
    mountAuthGuard('/ua/profile');

    cy.contains('h1', 'Login page').should('be.visible');
    cy.get('[data-cy="pathname"]').should('have.text', '/ua/login');
  });

  it('falls back to the first supported language (en) for an unsupported language', () => {
    setSession({ token: undefined, ready: true });
    mountAuthGuard('/xx/profile');

    cy.get('[data-cy="pathname"]').should('have.text', '/en/login');
  });

  it('reacts when the user logs out', () => {
    setSession({ token: 'token', ready: true });
    mountAuthGuard('/en/profile');
    cy.contains('Private page').should('be.visible');

    cy.then(() => useSessionStore.getState().clear());

    cy.contains('Login page').should('be.visible');
    cy.get('[data-cy="pathname"]').should('have.text', '/en/login');
  });
});

describe('<RequireGuest />', () => {
  it('renders nothing while the session is not ready', () => {
    setSession({ token: undefined, ready: false });
    mountGuestGuard('/en/login');

    cy.contains('Login form').should('not.exist');
    cy.contains('Home').should('not.exist');
  });

  it('renders content for a guest', () => {
    setSession({ token: undefined, ready: true });
    mountGuestGuard('/en/login');

    cy.contains('h1', 'Login form').should('be.visible');
  });

  it('redirects an authenticated user to the home page', () => {
    setSession({ token: 'token', ready: true });
    mountGuestGuard('/en/login');

    cy.contains('h1', 'Home').should('be.visible');
    cy.get('[data-cy="pathname"]').should('have.text', '/');
  });

  it('redirects an authenticated user back to the page they came from before login', () => {
    setSession({ token: 'token', ready: true });
    mount(
      <MemoryRouter
        initialEntries={[{ pathname: '/en/login', state: { from: { pathname: '/en/cart' } } }]}
      >
        <Location />
        <Routes>
          <Route
            path="/:lng/login"
            element={
              <RequireGuest>
                <h1>Login form</h1>
              </RequireGuest>
            }
          />
          <Route path="/:lng/cart" element={<h1>Cart</h1>} />
        </Routes>
      </MemoryRouter>,
    );

    cy.contains('h1', 'Cart').should('be.visible');
    cy.get('[data-cy="pathname"]').should('have.text', '/en/cart');
  });
});
