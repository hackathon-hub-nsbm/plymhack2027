"use client";

import type { api } from "@convex/_generated/api";
import { type Preloaded, usePreloadedQuery } from "convex/react";
import { createContext, type ReactNode, useContext } from "react";

export interface SiteMemory {
  slug: string;
  order: number;
  title: string;
  caption: string;
  featuredDesktop: boolean;
  url: string | null;
}

export interface SiteCoordinator {
  slug: string;
  order: number;
  name: string;
  role: string;
  email: string | null;
  phone: string | null;
  instagramUrl: string;
  url: string | null;
}

export interface SiteMediaData {
  assets: Record<string, string | null>;
  memories: SiteMemory[];
  coordinators: SiteCoordinator[];
}

const SiteMediaContext = createContext<SiteMediaData>({
  assets: {},
  memories: [],
  coordinators: [],
});

export function SiteMediaProvider({
  preloaded,
  children,
}: {
  preloaded: Preloaded<typeof api.media.getSiteMedia>;
  children: ReactNode;
}) {
  const data = usePreloadedQuery(preloaded);

  return (
    <SiteMediaContext.Provider value={data}>
      {children}
    </SiteMediaContext.Provider>
  );
}

export function useSiteMedia(): SiteMediaData {
  return useContext(SiteMediaContext);
}
