import DefaultPageLayout from '@/app/layouts/DefaultPageLayout/DefaultPageLayout';

import RequireAuth from './RequireAuth.jsx';
import RequireGuest from './RequireGuest.jsx';
import LanguageSyncWrapper from '@/app/providers/router/LanguageSyncWrapper.jsx';

function buildRouteElement({ element, layout, hasLocalizedParams, requiresAuth, guestOnly }) {
  let routeElement = (
    <LanguageSyncWrapper hasLocalizedParams={hasLocalizedParams}>{element}</LanguageSyncWrapper>
  );
  routeElement = requiresAuth ? <RequireAuth>{routeElement}</RequireAuth> : routeElement;
  routeElement = guestOnly ? <RequireGuest>{routeElement}</RequireGuest> : routeElement;
  const RouteLayout = layout === undefined ? DefaultPageLayout : layout;

  if (RouteLayout === null) {
    return routeElement;
  }

  return <RouteLayout>{routeElement}</RouteLayout>;
}

export default buildRouteElement;
