"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { PublicTeam } from "@/lib/registration";

type SessionStatus = "loading" | "authenticated" | "unauthenticated";

interface TeamSessionContextValue {
  status: SessionStatus;
  team: PublicTeam | null;
  devpostUrl: string | null;
  pendingVerifiedEmail: string | null;
  setAuthenticatedTeam: (team: PublicTeam, devpostUrl: string) => void;
  setPendingVerifiedEmail: (email: string | null) => void;
  clearSession: () => void;
  refreshSession: () => Promise<void>;
}

const TeamSessionContext = createContext<TeamSessionContextValue | null>(null);

export function TeamSessionProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<SessionStatus>("loading");
  const [team, setTeam] = useState<PublicTeam | null>(null);
  const [devpostUrl, setDevpostUrl] = useState<string | null>(null);
  const [pendingVerifiedEmail, setPendingVerifiedEmailState] = useState<
    string | null
  >(null);

  const refreshSession = useCallback(async () => {
    try {
      const response = await fetch("/api/registration/session", {
        method: "GET",
        cache: "no-store",
      });
      const data = (await response.json().catch(() => null)) as {
        authenticated?: boolean;
        team?: PublicTeam | null;
        devpostUrl?: string | null;
        pendingVerifiedEmail?: string | null;
      } | null;

      if (response.ok && data?.authenticated && data.team) {
        setTeam(data.team);
        setDevpostUrl(data.devpostUrl ?? null);
        setPendingVerifiedEmailState(null);
        setStatus("authenticated");
        return;
      }

      setTeam(null);
      setDevpostUrl(null);
      setPendingVerifiedEmailState(data?.pendingVerifiedEmail ?? null);
      setStatus("unauthenticated");
    } catch {
      setTeam(null);
      setDevpostUrl(null);
      setPendingVerifiedEmailState(null);
      setStatus("unauthenticated");
    }
  }, []);

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  const setAuthenticatedTeam = useCallback(
    (nextTeam: PublicTeam, nextDevpostUrl: string) => {
      setTeam(nextTeam);
      setDevpostUrl(nextDevpostUrl);
      setPendingVerifiedEmailState(null);
      setStatus("authenticated");
    },
    [],
  );

  const setPendingVerifiedEmail = useCallback((email: string | null) => {
    setPendingVerifiedEmailState(email);
  }, []);

  const clearSession = useCallback(() => {
    setTeam(null);
    setDevpostUrl(null);
    setPendingVerifiedEmailState(null);
    setStatus("unauthenticated");
  }, []);

  return (
    <TeamSessionContext.Provider
      value={{
        status,
        team,
        devpostUrl,
        pendingVerifiedEmail,
        setAuthenticatedTeam,
        setPendingVerifiedEmail,
        clearSession,
        refreshSession,
      }}
    >
      {children}
    </TeamSessionContext.Provider>
  );
}

export function useTeamSession() {
  const ctx = useContext(TeamSessionContext);
  if (!ctx) {
    throw new Error("useTeamSession must be used inside TeamSessionProvider");
  }
  return ctx;
}
