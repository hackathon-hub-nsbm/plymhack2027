"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site";
import {
  DEVPOST_SUBMISSION_URL,
  MAX_TEAM_MEMBERS,
  MIN_TEAM_MEMBERS,
  type PublicTeam,
  type TeamMember,
} from "@/lib/registration";
import { useTeamSession } from "./TeamSessionProvider";

type AuthMode = "register" | "login";

interface DraftMember {
  name: string;
  email: string;
  whatsapp: string;
}

function createInitialMembers(leaderEmail: string): DraftMember[] {
  return [
    { name: "", email: leaderEmail, whatsapp: "" },
    { name: "", email: "", whatsapp: "" },
    { name: "", email: "", whatsapp: "" },
  ];
}

function teamToDraftMembers(team: PublicTeam): DraftMember[] {
  return team.members.map((member) => ({
    name: member.name,
    email: member.email,
    whatsapp: member.whatsapp,
  }));
}

const INPUT_CLASS =
  "w-full rounded-xl bg-brand-black/80 border border-brand-acid/20 px-4 py-3 text-sm text-brand-paper placeholder:text-brand-paper/35 focus:outline-none focus:border-brand-acid/60 focus:bg-brand-panel/70 transition-colors";

const LABEL_CLASS =
  "block font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-paper/65 mb-2";

export function RegistrationSection() {
  const {
    status,
    team,
    devpostUrl,
    pendingVerifiedEmail,
    setAuthenticatedTeam,
    setPendingVerifiedEmail,
    clearSession,
  } = useTeamSession();

  const [mode, setMode] = useState<AuthMode>("register");
  const [emailInput, setEmailInput] = useState("");
  const [otpSentTo, setOtpSentTo] = useState<string | null>(null);
  const [otpInput, setOtpInput] = useState("");
  const [resendCooldown, setResendCooldown] = useState(0);

  const [teamName, setTeamName] = useState("");
  const [university, setUniversity] = useState("");
  const [members, setMembers] = useState<DraftMember[]>(() =>
    createInitialMembers(""),
  );

  const [loginEmail, setLoginEmail] = useState("");
  const [loginCode, setLoginCode] = useState("");

  const [isEditing, setIsEditing] = useState(false);
  const [editTeamName, setEditTeamName] = useState("");
  const [editUniversity, setEditUniversity] = useState("");
  const [editMembers, setEditMembers] = useState<DraftMember[]>([]);

  const [isBusy, setIsBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [errorSuggestsLogin, setErrorSuggestsLogin] = useState(false);
  const [noticeMessage, setNoticeMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [isResendingEmail, setIsResendingEmail] = useState(false);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = window.setInterval(() => {
      setResendCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [resendCooldown]);

  useEffect(() => {
    if (pendingVerifiedEmail) {
      setMode("register");
      setMembers((prev) => {
        if (prev.length >= MIN_TEAM_MEMBERS) {
          const next = [...prev];
          next[0] = { ...next[0], email: pendingVerifiedEmail };
          return next;
        }
        return createInitialMembers(pendingVerifiedEmail);
      });
    }
  }, [pendingVerifiedEmail]);

  const clearFeedback = () => {
    setErrorMessage(null);
    setErrorSuggestsLogin(false);
    setNoticeMessage(null);
  };

  const switchMode = (nextMode: AuthMode) => {
    clearFeedback();
    setMode(nextMode);
  };

  const handleRequestOtp = async (targetEmail: string) => {
    clearFeedback();
    setIsBusy(true);
    try {
      const response = await fetch("/api/registration/request-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: targetEmail }),
      });
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        email?: string;
        cooldownSeconds?: number;
        retryAfterSeconds?: number;
        code?: string;
        error?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        if (data?.retryAfterSeconds) {
          setResendCooldown(data.retryAfterSeconds);
        }
        if (data?.code === "already_registered") {
          setErrorSuggestsLogin(true);
          setLoginEmail(targetEmail.trim());
        }
        setErrorMessage(
          data?.error || "Could not send verification code. Try again.",
        );
        return;
      }

      setOtpSentTo(data.email ?? targetEmail.trim().toLowerCase());
      setOtpInput("");
      setResendCooldown(data.cooldownSeconds ?? 60);
      setNoticeMessage(
        "A 6-digit verification code has been sent from noreply.hackathonhub.site.",
      );
    } catch {
      setErrorMessage(
        "Network error while requesting verification code. Try again.",
      );
    } finally {
      setIsBusy(false);
    }
  };

  const handleOtpEmailSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    await handleRequestOtp(emailInput);
  };

  const handleVerifyOtp = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!otpSentTo) return;
    clearFeedback();
    setIsBusy(true);
    try {
      const response = await fetch("/api/registration/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: otpSentTo,
          otpCode: otpInput,
        }),
      });
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        verifiedEmail?: string;
        error?: string;
      } | null;

      if (!response.ok || !data?.ok || !data.verifiedEmail) {
        setErrorMessage(data?.error || "Verification failed. Check your code.");
        return;
      }

      setPendingVerifiedEmail(data.verifiedEmail);
      setOtpSentTo(null);
      setOtpInput("");
      setMembers(createInitialMembers(data.verifiedEmail));
      setNoticeMessage("Email verified. Complete your squad roster below.");
    } catch {
      setErrorMessage("Network error while verifying code. Try again.");
    } finally {
      setIsBusy(false);
    }
  };

  const handleResetVerifiedEmail = async () => {
    clearFeedback();
    setIsBusy(true);
    try {
      await fetch("/api/registration/logout", { method: "POST" });
      setPendingVerifiedEmail(null);
      setOtpSentTo(null);
      setOtpInput("");
    } finally {
      setIsBusy(false);
    }
  };

  const updateDraftMember = (
    list: DraftMember[],
    setter: (next: DraftMember[]) => void,
    index: number,
    field: keyof DraftMember,
    value: string,
  ) => {
    const next = list.map((item, i) =>
      i === index ? { ...item, [field]: value } : item,
    );
    setter(next);
  };

  const buildMembersPayload = (
    list: DraftMember[],
    lockedLeaderEmail: string,
  ): TeamMember[] => {
    return list.map((member, index) => ({
      role: index === 0 ? "leader" : "member",
      name: member.name,
      email: index === 0 ? lockedLeaderEmail : member.email,
      whatsapp: member.whatsapp,
    }));
  };

  const handleCompleteRegistration = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    if (!pendingVerifiedEmail) return;
    clearFeedback();
    setIsBusy(true);
    try {
      const response = await fetch("/api/registration/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          teamName,
          university,
          members: buildMembersPayload(members, pendingVerifiedEmail),
        }),
      });
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        team?: PublicTeam;
        devpostUrl?: string;
        emailSent?: boolean;
        error?: string;
      } | null;

      if (!response.ok || !data?.ok || !data.team) {
        if (response.status === 401) {
          setPendingVerifiedEmail(null);
        }
        setErrorMessage(
          data?.error || "Could not complete registration. Check your fields.",
        );
        return;
      }

      setAuthenticatedTeam(
        data.team,
        data.devpostUrl || DEVPOST_SUBMISSION_URL,
      );
      setTeamName("");
      setUniversity("");
      setMembers(createInitialMembers(""));
      setNoticeMessage(
        data.emailSent === false
          ? "Squad registered and signed in. Copy your Team Code below or use Email Code to resend your confirmation email."
          : "Squad registered and signed in. Your Team Code has also been emailed to your leader address.",
      );
    } catch {
      setErrorMessage(
        "Network error while submitting registration. Try again.",
      );
    } finally {
      setIsBusy(false);
    }
  };

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    clearFeedback();
    setIsBusy(true);
    try {
      const response = await fetch("/api/registration/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leaderEmail: loginEmail,
          teamCode: loginCode,
        }),
      });
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        team?: PublicTeam;
        devpostUrl?: string;
        error?: string;
      } | null;

      if (!response.ok || !data?.ok || !data.team) {
        setErrorMessage(data?.error || "Invalid team email or Team Code.");
        return;
      }

      setAuthenticatedTeam(
        data.team,
        data.devpostUrl || DEVPOST_SUBMISSION_URL,
      );
      setLoginEmail("");
      setLoginCode("");
      setNoticeMessage("Signed in to your squad portal.");
    } catch {
      setErrorMessage("Network error while signing in. Try again.");
    } finally {
      setIsBusy(false);
    }
  };

  const handleLogout = async () => {
    clearFeedback();
    setIsBusy(true);
    try {
      await fetch("/api/registration/logout", { method: "POST" });
      clearSession();
      setIsEditing(false);
      setMode("register");
      setOtpSentTo(null);
      setOtpInput("");
    } finally {
      setIsBusy(false);
    }
  };

  const handleCopyCode = async () => {
    if (!team) return;
    try {
      await navigator.clipboard.writeText(team.teamCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setNoticeMessage(`Copy your Team Code manually: ${team.teamCode}`);
    }
  };

  const handleResendConfirmation = async () => {
    if (!team || isResendingEmail) return;
    clearFeedback();
    setIsResendingEmail(true);
    try {
      const response = await fetch("/api/registration/resend-confirmation", {
        method: "POST",
      });
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        setErrorMessage(
          data?.error || "Could not resend confirmation email right now.",
        );
        return;
      }

      setNoticeMessage(`Confirmation email resent to ${team.leaderEmail}.`);
    } catch {
      setErrorMessage("Network error while resending confirmation email.");
    } finally {
      setIsResendingEmail(false);
    }
  };

  const startEditing = () => {
    if (!team) return;
    clearFeedback();
    setEditTeamName(team.teamName);
    setEditUniversity(team.university);
    setEditMembers(teamToDraftMembers(team));
    setIsEditing(true);
  };

  const handleSaveEdits = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!team) return;
    clearFeedback();
    setIsBusy(true);
    try {
      const response = await fetch("/api/registration/team", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          teamName: editTeamName,
          university: editUniversity,
          members: buildMembersPayload(editMembers, team.leaderEmail),
        }),
      });
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        team?: PublicTeam;
        error?: string;
      } | null;

      if (!response.ok || !data?.ok || !data.team) {
        if (response.status === 401) {
          clearSession();
        }
        setErrorMessage(data?.error || "Could not save squad changes.");
        return;
      }

      setAuthenticatedTeam(data.team, devpostUrl || DEVPOST_SUBMISSION_URL);
      setIsEditing(false);
      setNoticeMessage("Squad details updated.");
    } catch {
      setErrorMessage("Network error while saving changes. Try again.");
    } finally {
      setIsBusy(false);
    }
  };

  const isAuthenticated = status === "authenticated" && team !== null;

  return (
    <section
      id="register"
      className="relative w-full bg-brand-black py-16 md:py-24 overflow-hidden z-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 riddler-halftone opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 w-[420px] h-[420px] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(34, 154, 72, 0.22) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-1/4 w-[360px] h-[360px] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(200, 30, 36, 0.14) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-20">
        <div className="text-center mb-10 md:mb-12">
          <p className="font-mono text-[11px] font-semibold tracking-[0.24em] uppercase text-brand-acid/80 mb-3">
            {isAuthenticated
              ? siteConfig.registration.portalEyebrow
              : siteConfig.registration.eyebrow}
          </p>
          <h2 className="text-[clamp(1.45rem,5vw,2.6rem)] md:text-5xl font-black title-gradient tracking-tight uppercase mb-4">
            {isAuthenticated
              ? siteConfig.registration.portalHeading
              : siteConfig.registration.heading}
          </h2>
          <p className="text-brand-paper/60 text-sm md:text-base font-normal max-w-2xl mx-auto leading-relaxed">
            {isAuthenticated
              ? siteConfig.registration.portalSubtitle
              : siteConfig.registration.subtitle}
          </p>
        </div>

        <div className="relative w-full max-w-4xl mx-auto rounded-2xl p-[1px]">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-2xl bg-gradient-to-b from-brand-acid/35 via-brand-emerald/15 to-brand-paper/5 pointer-events-none"
          />

          <div className="relative rounded-[15px] bg-brand-black/92 backdrop-blur-3xl overflow-hidden border border-brand-acid/20 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-brand-acid/12 bg-brand-panel/55">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="size-2.5 rounded-full bg-brand-acid shadow-[0_0_12px_rgba(143,227,82,0.85)]"
                />
                <span className="font-mono text-xs sm:text-sm font-bold text-brand-paper tracking-[0.14em] uppercase">
                  {isAuthenticated
                    ? `TEAM PORTAL · ${team.teamCode}`
                    : "ENROLLMENT TERMINAL"}
                </span>
              </div>

              {isAuthenticated ? (
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={handleLogout}
                  className="px-4 py-1.5 rounded-full font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand-paper/85 bg-brand-crimson/15 border border-brand-crimson/45 hover:bg-brand-crimson/25 disabled:opacity-50 transition-colors cursor-pointer"
                >
                  Sign Out
                </button>
              ) : (
                <div
                  role="tablist"
                  aria-label="Registration mode"
                  className="inline-flex items-center rounded-full p-1 bg-brand-black/70 border border-brand-acid/20"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === "register"}
                    onClick={() => switchMode("register")}
                    className={`px-3.5 py-1.5 rounded-full font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                      mode === "register"
                        ? "bg-brand-emerald/30 border border-brand-acid/40 text-brand-paper"
                        : "text-brand-paper/60 hover:text-brand-paper"
                    }`}
                  >
                    New Squad
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === "login"}
                    onClick={() => switchMode("login")}
                    className={`px-3.5 py-1.5 rounded-full font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                      mode === "login"
                        ? "bg-brand-emerald/30 border border-brand-acid/40 text-brand-paper"
                        : "text-brand-paper/60 hover:text-brand-paper"
                    }`}
                  >
                    Team Login
                  </button>
                </div>
              )}
            </div>

            <div className="p-5 sm:p-7 md:p-8">
              {errorMessage ? (
                <div
                  role="alert"
                  className="mb-6 rounded-xl border border-brand-crimson/50 bg-brand-crimson/12 px-4 py-3.5 text-sm text-brand-paper flex flex-wrap items-center justify-between gap-3"
                >
                  <span>{errorMessage}</span>
                  {errorSuggestsLogin ? (
                    <button
                      type="button"
                      onClick={() => switchMode("login")}
                      className="px-3.5 py-1.5 rounded-full font-mono text-[11px] font-semibold uppercase tracking-[0.12em] bg-brand-panel border border-brand-acid/35 text-brand-acid hover:bg-brand-moss cursor-pointer"
                    >
                      Go to Team Login
                    </button>
                  ) : null}
                </div>
              ) : null}

              {noticeMessage ? (
                <div className="mb-6 rounded-xl border border-brand-acid/30 bg-brand-emerald/12 px-4 py-3.5 text-sm text-brand-paper/90">
                  {noticeMessage}
                </div>
              ) : null}

              {status === "loading" ? (
                <div className="space-y-4 py-6">
                  <div className="h-5 w-48 rounded bg-brand-panel/70 animate-pulse" />
                  <div className="h-12 w-full rounded-xl bg-brand-panel/60 animate-pulse" />
                  <div className="h-12 w-44 rounded-full bg-brand-panel/60 animate-pulse" />
                </div>
              ) : isAuthenticated ? (
                <div className="space-y-7">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="rounded-xl bg-brand-panel/75 border border-brand-acid/25 p-5 sm:p-6 flex flex-col justify-between gap-5">
                      <div>
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-acid/80 mb-2">
                          Official Team Code
                        </p>
                        <div className="font-mono text-2xl sm:text-3xl font-bold tracking-[0.14em] text-brand-acid mb-3 select-all">
                          {team.teamCode}
                        </div>
                        <p className="text-sm text-brand-paper/65 leading-relaxed">
                          Enter this code in the Devpost Team Code question when
                          submitting your project. Use it with{" "}
                          <span className="text-brand-paper font-medium">
                            {team.leaderEmail}
                          </span>{" "}
                          to sign in from another computer.
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={handleCopyCode}
                          className="btn-secondary !px-5 !py-2.5 !text-xs font-mono uppercase tracking-[0.14em]"
                        >
                          {copied ? "Copied" : "Copy Team Code"}
                        </button>
                        <button
                          type="button"
                          disabled={isResendingEmail}
                          onClick={handleResendConfirmation}
                          className="px-4 py-2.5 rounded-full font-mono text-xs uppercase tracking-[0.14em] text-brand-paper/75 hover:text-brand-paper border border-brand-acid/20 hover:border-brand-acid/45 disabled:opacity-50 transition-colors cursor-pointer"
                        >
                          {isResendingEmail ? "Sending..." : "Email Code"}
                        </button>
                      </div>
                    </div>

                    <div className="rounded-xl bg-brand-panel/75 border border-brand-emerald/30 p-5 sm:p-6 flex flex-col justify-between gap-5">
                      <div>
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-acid/80 mb-2">
                          Final Project Submission
                        </p>
                        <h3 className="text-xl font-extrabold text-brand-paper mb-2.5">
                          Submit Through Devpost
                        </h3>
                        <p className="text-sm text-brand-paper/65 leading-relaxed">
                          Submit your final prototype and repository on the
                          official PlymHack 2027 Devpost page. Refer to the
                          official Delegate Booklet for required submission
                          fields and judging rules.
                        </p>
                      </div>

                      <div>
                        <a
                          href={
                            devpostUrl || siteConfig.registration.devpostUrl
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary w-full sm:w-auto !px-6 !py-3.5 !text-sm"
                        >
                          <span>Open Devpost Submission</span>
                          <svg
                            aria-hidden="true"
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M7 17L17 7M7 7h10v10" />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl bg-brand-panel/50 border border-brand-acid/16 p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-brand-acid/12">
                      <div>
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-acid/75">
                          Squad Dossier · {team.members.length} Members
                        </p>
                        <h3 className="text-lg sm:text-xl font-extrabold text-brand-paper mt-1">
                          {team.teamName}
                        </h3>
                        <p className="text-sm text-brand-paper/60 mt-0.5">
                          {team.university}
                        </p>
                      </div>

                      {!isEditing ? (
                        <button
                          type="button"
                          onClick={startEditing}
                          className="btn-secondary !px-5 !py-2.5 !text-xs font-mono uppercase tracking-[0.14em]"
                        >
                          Edit Squad Details
                        </button>
                      ) : null}
                    </div>

                    {isEditing ? (
                      <form onSubmit={handleSaveEdits} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label
                              htmlFor="edit-team-name"
                              className={LABEL_CLASS}
                            >
                              Team Name
                            </label>
                            <input
                              id="edit-team-name"
                              type="text"
                              required
                              minLength={2}
                              maxLength={60}
                              value={editTeamName}
                              onChange={(e) => setEditTeamName(e.target.value)}
                              className={INPUT_CLASS}
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="edit-university"
                              className={LABEL_CLASS}
                            >
                              University Name
                            </label>
                            <input
                              id="edit-university"
                              type="text"
                              required
                              minLength={2}
                              maxLength={120}
                              value={editUniversity}
                              onChange={(e) =>
                                setEditUniversity(e.target.value)
                              }
                              className={INPUT_CLASS}
                            />
                          </div>
                        </div>

                        <div className="space-y-4">
                          {editMembers.map((member, index) => {
                            const isLeader = index === 0;
                            return (
                              <div
                                key={
                                  isLeader
                                    ? "edit-leader"
                                    : `edit-member-${index + 1}`
                                }
                                className="rounded-xl bg-brand-black/65 border border-brand-acid/15 p-4 sm:p-5"
                              >
                                <div className="flex items-center justify-between gap-2 mb-3.5">
                                  <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-brand-acid">
                                    {isLeader
                                      ? "Member 01 · Team Leader"
                                      : `Member 0${index + 1}`}
                                  </span>
                                  {index === MAX_TEAM_MEMBERS - 1 ? (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setEditMembers((prev) =>
                                          prev.slice(0, MIN_TEAM_MEMBERS),
                                        )
                                      }
                                      className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-crimson hover:underline cursor-pointer"
                                    >
                                      Remove 4th Member
                                    </button>
                                  ) : null}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                                  <div>
                                    <label
                                      htmlFor={`edit-m-name-${index}`}
                                      className={LABEL_CLASS}
                                    >
                                      Full Name
                                    </label>
                                    <input
                                      id={`edit-m-name-${index}`}
                                      type="text"
                                      required
                                      minLength={2}
                                      maxLength={80}
                                      value={member.name}
                                      onChange={(e) =>
                                        updateDraftMember(
                                          editMembers,
                                          setEditMembers,
                                          index,
                                          "name",
                                          e.target.value,
                                        )
                                      }
                                      className={INPUT_CLASS}
                                    />
                                  </div>
                                  <div>
                                    <label
                                      htmlFor={`edit-m-email-${index}`}
                                      className={LABEL_CLASS}
                                    >
                                      {isLeader
                                        ? "Leader Email (Locked)"
                                        : "University Email"}
                                    </label>
                                    <input
                                      id={`edit-m-email-${index}`}
                                      type="email"
                                      required
                                      readOnly={isLeader}
                                      value={
                                        isLeader
                                          ? team.leaderEmail
                                          : member.email
                                      }
                                      onChange={(e) =>
                                        updateDraftMember(
                                          editMembers,
                                          setEditMembers,
                                          index,
                                          "email",
                                          e.target.value,
                                        )
                                      }
                                      className={`${INPUT_CLASS} ${
                                        isLeader
                                          ? "opacity-65 cursor-not-allowed"
                                          : ""
                                      }`}
                                    />
                                  </div>
                                  <div>
                                    <label
                                      htmlFor={`edit-m-wa-${index}`}
                                      className={LABEL_CLASS}
                                    >
                                      WhatsApp Number
                                    </label>
                                    <input
                                      id={`edit-m-wa-${index}`}
                                      type="tel"
                                      required
                                      placeholder="+94 77 123 4567"
                                      value={member.whatsapp}
                                      onChange={(e) =>
                                        updateDraftMember(
                                          editMembers,
                                          setEditMembers,
                                          index,
                                          "whatsapp",
                                          e.target.value,
                                        )
                                      }
                                      className={INPUT_CLASS}
                                    />
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {editMembers.length < MAX_TEAM_MEMBERS ? (
                          <button
                            type="button"
                            onClick={() =>
                              setEditMembers((prev) => [
                                ...prev,
                                { name: "", email: "", whatsapp: "" },
                              ])
                            }
                            className="w-full py-3 rounded-xl border border-dashed border-brand-acid/35 bg-brand-panel/35 hover:bg-brand-panel/65 font-mono text-xs uppercase tracking-[0.16em] text-brand-acid transition-colors cursor-pointer"
                          >
                            + Add 4th Member
                          </button>
                        ) : null}

                        <div className="flex flex-wrap items-center gap-3 pt-2">
                          <button
                            type="submit"
                            disabled={isBusy}
                            className="btn-primary !px-7 !py-3 !text-sm disabled:opacity-50"
                          >
                            {isBusy ? "Saving..." : "Save Changes"}
                          </button>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => {
                              clearFeedback();
                              setIsEditing(false);
                            }}
                            className="btn-secondary !px-6 !py-3 !text-sm"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {team.members.map((member, index) => (
                          <div
                            key={member.email}
                            className="rounded-xl bg-brand-black/65 border border-brand-acid/14 p-4"
                          >
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-acid/85">
                                {member.role === "leader"
                                  ? "Member 01 · Team Leader"
                                  : `Member 0${index + 1}`}
                              </span>
                            </div>
                            <p className="text-sm font-semibold text-brand-paper">
                              {member.name}
                            </p>
                            <p className="text-xs text-brand-paper/65 mt-1 break-all">
                              {member.email}
                            </p>
                            <p className="font-mono text-xs text-brand-paper/55 mt-1">
                              WhatsApp: {member.whatsapp}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : mode === "login" ? (
                <form
                  onSubmit={handleLogin}
                  className="max-w-lg mx-auto space-y-5"
                >
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-acid/80 mb-2">
                      Returning Squad Access
                    </p>
                    <p className="text-sm text-brand-paper/65 leading-relaxed">
                      Sign in from any device with your verified team leader
                      email and the Team Code sent when you registered.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="login-email" className={LABEL_CLASS}>
                      Team or Leader Email
                    </label>
                    <input
                      id="login-email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="leader@university.ac.uk"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label htmlFor="login-code" className={LABEL_CLASS}>
                      Official Team Code
                    </label>
                    <input
                      id="login-code"
                      type="text"
                      required
                      autoComplete="off"
                      placeholder="PH27-7X4K2"
                      value={loginCode}
                      onChange={(e) =>
                        setLoginCode(e.target.value.toUpperCase())
                      }
                      className={`${INPUT_CLASS} font-mono tracking-[0.14em] uppercase`}
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isBusy}
                      className="btn-primary w-full !py-3.5 !text-sm disabled:opacity-50"
                    >
                      {isBusy ? "Verifying..." : "Access Team Portal"}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-3">
                    <div
                      className={`rounded-xl px-4 py-3 border ${
                        !pendingVerifiedEmail
                          ? "bg-brand-emerald/15 border-brand-acid/40"
                          : "bg-brand-panel/45 border-brand-acid/20"
                      }`}
                    >
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-brand-acid">
                        {pendingVerifiedEmail ? "Step 01 · Done" : "Step 01"}
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-brand-paper mt-0.5">
                        Verify Leader Email
                      </p>
                    </div>
                    <div
                      className={`rounded-xl px-4 py-3 border ${
                        pendingVerifiedEmail
                          ? "bg-brand-emerald/15 border-brand-acid/40"
                          : "bg-brand-panel/35 border-brand-acid/12 opacity-60"
                      }`}
                    >
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-brand-acid">
                        Step 02
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-brand-paper mt-0.5">
                        Squad Details (3 to 4 Members)
                      </p>
                    </div>
                  </div>

                  {!pendingVerifiedEmail ? (
                    otpSentTo ? (
                      <form
                        onSubmit={handleVerifyOtp}
                        className="max-w-lg mx-auto space-y-5 pt-2"
                      >
                        <div className="rounded-xl bg-brand-panel/60 border border-brand-acid/20 px-4 py-3.5 flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-acid/80">
                              Verification Code Sent To
                            </p>
                            <p className="text-sm font-semibold text-brand-paper mt-0.5 break-all">
                              {otpSentTo}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              clearFeedback();
                              setOtpSentTo(null);
                              setOtpInput("");
                            }}
                            className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-acid hover:underline cursor-pointer"
                          >
                            Change Email
                          </button>
                        </div>

                        <div>
                          <label htmlFor="otp-code" className={LABEL_CLASS}>
                            6-Digit Verification Code
                          </label>
                          <input
                            id="otp-code"
                            type="text"
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            required
                            maxLength={6}
                            placeholder="000000"
                            value={otpInput}
                            onChange={(e) =>
                              setOtpInput(
                                e.target.value.replace(/\D/g, "").slice(0, 6),
                              )
                            }
                            className={`${INPUT_CLASS} text-center font-mono text-2xl font-bold tracking-[0.42em]`}
                          />
                        </div>

                        <div className="flex flex-col sm:flex-row items-center gap-3">
                          <button
                            type="submit"
                            disabled={isBusy || otpInput.length !== 6}
                            className="btn-primary w-full sm:flex-1 !py-3.5 !text-sm disabled:opacity-50"
                          >
                            {isBusy ? "Verifying..." : "Verify & Continue"}
                          </button>
                          <button
                            type="button"
                            disabled={isBusy || resendCooldown > 0}
                            onClick={() => handleRequestOtp(otpSentTo)}
                            className="btn-secondary w-full sm:w-auto !px-5 !py-3.5 !text-xs font-mono uppercase tracking-[0.14em] disabled:opacity-50"
                          >
                            {resendCooldown > 0
                              ? `Resend in ${resendCooldown}s`
                              : "Resend Code"}
                          </button>
                        </div>
                      </form>
                    ) : (
                      <form
                        onSubmit={handleOtpEmailSubmit}
                        className="max-w-lg mx-auto space-y-5 pt-2"
                      >
                        <div>
                          <label
                            htmlFor="leader-email-start"
                            className={LABEL_CLASS}
                          >
                            Team or Group Leader University Email
                          </label>
                          <input
                            id="leader-email-start"
                            type="email"
                            required
                            autoComplete="email"
                            placeholder="leader@university.ac.uk"
                            value={emailInput}
                            onChange={(e) => setEmailInput(e.target.value)}
                            className={INPUT_CLASS}
                          />
                          <p className="text-xs text-brand-paper/50 mt-2 leading-relaxed">
                            Any university email address is accepted. We will
                            email a 6-digit code to confirm this address before
                            unlocking squad registration.
                          </p>
                        </div>

                        <button
                          type="submit"
                          disabled={isBusy}
                          className="btn-primary w-full !py-3.5 !text-sm disabled:opacity-50"
                        >
                          {isBusy
                            ? "Sending Code..."
                            : "Send Verification Code"}
                        </button>
                      </form>
                    )
                  ) : (
                    <form
                      onSubmit={handleCompleteRegistration}
                      className="space-y-6"
                    >
                      <div className="rounded-xl bg-brand-emerald/12 border border-brand-acid/30 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="px-2 py-0.5 rounded font-mono text-[10px] font-bold uppercase tracking-[0.16em] bg-brand-emerald/30 text-brand-acid border border-brand-acid/30">
                            Verified
                          </span>
                          <span className="text-sm font-medium text-brand-paper break-all">
                            {pendingVerifiedEmail}
                          </span>
                        </div>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={handleResetVerifiedEmail}
                          className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-paper/70 hover:text-brand-paper cursor-pointer"
                        >
                          Use Another Email
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="team-name" className={LABEL_CLASS}>
                            Team Name
                          </label>
                          <input
                            id="team-name"
                            type="text"
                            required
                            minLength={2}
                            maxLength={60}
                            placeholder="e.g. Cipher Lattice"
                            value={teamName}
                            onChange={(e) => setTeamName(e.target.value)}
                            className={INPUT_CLASS}
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="team-university"
                            className={LABEL_CLASS}
                          >
                            University Name
                          </label>
                          <input
                            id="team-university"
                            type="text"
                            required
                            minLength={2}
                            maxLength={120}
                            placeholder="e.g. NSBM Green University"
                            value={university}
                            onChange={(e) => setUniversity(e.target.value)}
                            className={INPUT_CLASS}
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        {members.map((member, index) => {
                          const isLeader = index === 0;
                          return (
                            <div
                              key={
                                isLeader
                                  ? "reg-leader"
                                  : `reg-member-${index + 1}`
                              }
                              className="rounded-xl bg-brand-panel/55 border border-brand-acid/15 p-4 sm:p-5"
                            >
                              <div className="flex items-center justify-between gap-2 mb-3.5">
                                <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-brand-acid">
                                  {isLeader
                                    ? "Member 01 · Team Leader"
                                    : `Member 0${index + 1}`}
                                </span>
                                {index === MAX_TEAM_MEMBERS - 1 ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setMembers((prev) =>
                                        prev.slice(0, MIN_TEAM_MEMBERS),
                                      )
                                    }
                                    className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-crimson hover:underline cursor-pointer"
                                  >
                                    Remove 4th Member
                                  </button>
                                ) : null}
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                                <div>
                                  <label
                                    htmlFor={`reg-name-${index}`}
                                    className={LABEL_CLASS}
                                  >
                                    Full Name
                                  </label>
                                  <input
                                    id={`reg-name-${index}`}
                                    type="text"
                                    required
                                    minLength={2}
                                    maxLength={80}
                                    placeholder="Full name"
                                    value={member.name}
                                    onChange={(e) =>
                                      updateDraftMember(
                                        members,
                                        setMembers,
                                        index,
                                        "name",
                                        e.target.value,
                                      )
                                    }
                                    className={INPUT_CLASS}
                                  />
                                </div>
                                <div>
                                  <label
                                    htmlFor={`reg-email-${index}`}
                                    className={LABEL_CLASS}
                                  >
                                    {isLeader
                                      ? "Verified Leader Email"
                                      : "University Email"}
                                  </label>
                                  <input
                                    id={`reg-email-${index}`}
                                    type="email"
                                    required
                                    readOnly={isLeader}
                                    placeholder="member@university.ac.uk"
                                    value={
                                      isLeader
                                        ? pendingVerifiedEmail
                                        : member.email
                                    }
                                    onChange={(e) =>
                                      updateDraftMember(
                                        members,
                                        setMembers,
                                        index,
                                        "email",
                                        e.target.value,
                                      )
                                    }
                                    className={`${INPUT_CLASS} ${
                                      isLeader
                                        ? "opacity-65 cursor-not-allowed"
                                        : ""
                                    }`}
                                  />
                                </div>
                                <div>
                                  <label
                                    htmlFor={`reg-wa-${index}`}
                                    className={LABEL_CLASS}
                                  >
                                    WhatsApp Number
                                  </label>
                                  <input
                                    id={`reg-wa-${index}`}
                                    type="tel"
                                    required
                                    placeholder="+94 77 123 4567"
                                    value={member.whatsapp}
                                    onChange={(e) =>
                                      updateDraftMember(
                                        members,
                                        setMembers,
                                        index,
                                        "whatsapp",
                                        e.target.value,
                                      )
                                    }
                                    className={INPUT_CLASS}
                                  />
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {members.length < MAX_TEAM_MEMBERS ? (
                        <button
                          type="button"
                          onClick={() =>
                            setMembers((prev) => [
                              ...prev,
                              { name: "", email: "", whatsapp: "" },
                            ])
                          }
                          className="w-full py-3 rounded-xl border border-dashed border-brand-acid/35 bg-brand-panel/35 hover:bg-brand-panel/65 font-mono text-xs uppercase tracking-[0.16em] text-brand-acid transition-colors cursor-pointer"
                        >
                          + Add 4th Member (Optional)
                        </button>
                      ) : null}

                      <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <p className="text-xs text-brand-paper/50 max-w-md leading-relaxed">
                          Submitting creates your official Team Code, emails a
                          confirmation copy, and unlocks the Devpost submission
                          portal automatically.
                        </p>
                        <button
                          type="submit"
                          disabled={isBusy}
                          className="btn-primary w-full sm:w-auto !px-8 !py-3.5 !text-sm disabled:opacity-50"
                        >
                          {isBusy
                            ? "Registering Squad..."
                            : "Complete Squad Registration"}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
