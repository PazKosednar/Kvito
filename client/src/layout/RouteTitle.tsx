import { useTranslation } from "react-i18next";
import { Outlet, useMatches } from "react-router";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

/** Route `handle`: the i18n key of the page title (under `titles`). */
export interface RouteHandle {
  title?: string;
}

/**
 * Root of all routes: the tab title comes from the deepest route with `handle.title`.
 * Pages whose title depends on their own state (the sign-in page) leave `handle.title` out and set it themselves.
 */
export function RouteTitle() {
  const { t } = useTranslation();
  const matches = useMatches();
  const deepest = matches[matches.length - 1];
  const key = (deepest?.handle as RouteHandle | undefined)?.title;
  // Effects run child-first, so the root only sets the title when the page itself does not.
  useDocumentTitle(key ? t(`titles.${key}`) : undefined, !!key);
  return <Outlet />;
}
