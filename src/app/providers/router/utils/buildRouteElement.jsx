import { Suspense } from 'react';

import DefaultPageLayout from '@/app/layouts/DefaultPageLayout/DefaultPageLayout';

import RequireAuth from './RequireAuth.jsx';
import RequireGuest from './RequireGuest.jsx';
import LanguageSyncWrapper from '@/app/providers/router/LanguageSyncWrapper.jsx';

import { PageLoader } from '@/widgets/PageLoader';

function buildRouteElement({
  element,
  path,
  isFullScreenLoader,
  layout,
  hasLocalizedParams,
  requiresAuth,
  guestOnly,
}) {
  let routeElement = (
    <Suspense
      key={path}
      fallback={<PageLoader fullscreen={isFullScreenLoader || layout === null} />}
    >
      <LanguageSyncWrapper hasLocalizedParams={hasLocalizedParams}>{element}</LanguageSyncWrapper>
    </Suspense>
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
