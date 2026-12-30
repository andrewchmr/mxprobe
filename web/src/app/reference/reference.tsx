'use client';

import { useLayoutEffect } from 'react';
import { ApiReferenceReact } from '@scalar/api-reference-react';
import '@scalar/api-reference-react/style.css';

export function Reference() {
  // Scalar puts dark-mode or light-mode on <body> and leaves it there on unmount. After a client
  // navigation away, the class kept its colours on the next page: back from a dark reference, the
  // light landing page had a dark background. The stylesheet stays loaded, so globals.css gives its
  // body rule a fallback colour (--scalar-background-1).
  useLayoutEffect(() => () => document.body.classList.remove('dark-mode', 'light-mode'), []);

  return (
    <ApiReferenceReact
      configuration={{
        // The copy of the OpenAPI document in this site (scripts/sync-openapi.mjs).
        url: '/openapi.json',
        theme: 'default',
        hideClientButton: true,
        // Light only, like every other public page.
        forceDarkModeState: 'light',
        hideDarkModeToggle: true,
        defaultOpenAllTags: true,
        // The page calls no other host, and the Content-Security-Policy of the site permits none:
        // no fonts of Scalar (the fonts of this site), no Ask AI, no MCP generator, no telemetry.
        withDefaultFonts: false,
        agent: { disabled: true },
        mcp: { disabled: true },
        telemetry: false,
        // Without this, Scalar puts its own tool bar and an advertisement on a localhost page.
        showDeveloperTools: 'never',
        // No metaData: page.tsx sets the title. Scalar's title went back in on unmount, so the
        // next page kept the tab title "API reference".
      }}
    />
  );
}
