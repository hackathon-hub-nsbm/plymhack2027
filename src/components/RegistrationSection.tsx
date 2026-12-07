"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site";
import {
  DEVPOST_SUBMISSION_URL,
  MAX_TEAM_MEMBERS,
  MIN_TEAM_MEMBERS,
  type PublicTeam,
  type TeamMember,
} from "@/lib/registration";
import { useSiteMedia } from "./SiteMediaProvider";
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
  const { assets } = useSiteMedia();
  const bgUrl = assets[siteConfig.registration.bgAssetKey];
  const dossierUrl = assets[siteConfig.registration.dossierAssetKey];
  const accentTopRightUrl =
    assets[siteConfig.registration.accentTopRightAssetKey];
  const accentBottomLeftUrl =
    assets[siteConfig.registration.accentBottomLeftAssetKey];

  const sectionRef = useRef<HTMLElement | null>(null);
  const [parallaxOffset, setParallaxOffset] = useState(0);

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
    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const progress = (vh - rect.top) / (vh + rect.height);
      const clamped = Math.max(0, Math.min(1, progress));
      setParallaxOffset((clamped - 0.5) * 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
        "We sent a 6-digit verification code from noreply.hackathonhub.site.",
      );
    } catch {
      setErrorMessage(
        "Network error while requesting the verification code. Try again.",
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
      setNoticeMessage("Email verified. Complete your team details below.");
    } catch {
      setErrorMessage("Network error while verifying the code. Try again.");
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
          data?.error || "Could not complete registration. Check your entries.",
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
          ? "Your team is registered and signed in. Copy your team code below or select Email code to resend the confirmation."
          : "Your team is registered and signed in. We emailed your team code to your leader address.",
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
        setErrorMessage(data?.error || "Invalid leader email or team code.");
        return;
      }

      setAuthenticatedTeam(
        data.team,
        data.devpostUrl || DEVPOST_SUBMISSION_URL,
      );
      setLoginEmail("");
      setLoginCode("");
      setNoticeMessage("Signed in to your team portal.");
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
      setNoticeMessage(`Copy your team code manually: ${team.teamCode}`);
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
          data?.error || "Could not resend the confirmation email. Try again.",
        );
        return;
      }

      setNoticeMessage(
        `We resent the confirmation email to ${team.leaderEmail}.`,
      );
    } catch {
      setErrorMessage("Network error while resending the confirmation email.");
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
        setErrorMessage(data?.error || "Could not save team changes.");
        return;
      }

      setAuthenticatedTeam(data.team, devpostUrl || DEVPOST_SUBMISSION_URL);
      setIsEditing(false);
      setNoticeMessage("Team details updated.");
    } catch {
      setErrorMessage("Network error while saving changes. Try again.");
    } finally {
      setIsBusy(false);
    }
  };

  const isAuthenticated = status === "authenticated" && team !== null;
  const showCompactDossier =
    status !== "loading" &&
    !isAuthenticated &&
    !pendingVerifiedEmail &&
    Boolean(dossierUrl);

  return (
    <section
      id="register"
      ref={sectionRef}
      className="relative w-full bg-brand-black py-16 md:py-24 overflow-hidden z-10"
    >
      {bgUrl ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-[0.2]"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)",
          }}
        >
          <Image
            src={bgUrl}
            alt=""
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>
      ) : null}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] riddler-halftone opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 z-[1] w-[420px] h-[420px] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(34, 154, 72, 0.22) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-1/4 z-[1] w-[360px] h-[360px] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(200, 30, 36, 0.14) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-20">
        <div className="text-center mb-10 md:mb-12">
          {isAuthenticated ? (
            <p className="font-mono text-[11px] font-semibold tracking-[0.24em] uppercase text-brand-acid/80 mb-3">
              {siteConfig.registration.portalEyebrow}
            </p>
          ) : null}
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

        <div className="relative w-full max-w-4xl mx-auto">
          {accentTopRightUrl ? (
            <div
              aria-hidden="true"
              className="hidden xl:block pointer-events-none absolute z-30 -top-11 -right-20 w-[188px]"
              style={{
                transform: `translate3d(0, ${parallaxOffset * 0.24}px, 0) rotate(6deg)`,
              }}
            >
              <Image
                src={accentTopRightUrl}
                alt=""
                width={460}
                height={320}
                className="w-full h-auto comic-float animate-[float_7.6s_ease-in-out_infinite] drop-shadow-[0_22px_34px_rgba(0,0,0,0.65)]"
              />
            </div>
          ) : null}

          {accentBottomLeftUrl ? (
            <div
              aria-hidden="true"
              className="hidden xl:block pointer-events-none absolute z-30 -bottom-16 -left-22 w-[116px]"
              style={{
                transform: `translate3d(0, ${-parallaxOffset * 0.22}px, 0) rotate(-10deg)`,
              }}
            >
              <Image
                src={accentBottomLeftUrl}
                alt=""
                width={360}
                height={360}
                className="w-full h-auto comic-float animate-[float_6.8s_ease-in-out_0.8s_infinite] drop-shadow-[0_20px_32px_rgba(0,0,0,0.65)]"
              />
            </div>
          ) : null}

          <div className="relative w-full rounded-2xl p-[1px]">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-2xl bg-gradient-to-b from-brand-acid/35 via-brand-emerald/15 to-brand-paper/5 pointer-events-none"
            />

            <div className="relative rounded-[15px] bg-brand-black/92 backdrop-blur-3xl overflow-hidden border border-brand-acid/20 shadow-2xl">
              <div
                className={
                  showCompactDossier ? "grid grid-cols-1 lg:grid-cols-12" : ""
                }
              >
                {showCompactDossier && dossierUrl ? (
                  <div className="relative lg:col-span-5 overflow-hidden border-b lg:border-b-0 lg:border-r border-brand-acid/15 h-32 sm:h-36 lg:h-auto lg:min-h-[400px] bg-brand-panel">
                    <Image
                      src={dossierUrl}
                      alt="PlymHack registration artwork"
                      fill
                      className="object-cover object-[50%_48%] lg:object-center"
                      sizes="(max-width: 1024px) 100vw, 380px"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060a07]/85 via-transparent to-[#060a07]/25"
                    />
                    <div
                      aria-hidden="true"
                      className="hidden lg:block pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#060a07]/60"
                    />
                  </div>
                ) : null}

                <div
                  className={
                    showCompactDossier ? "lg:col-span-7 flex flex-col" : ""
                  }
                >
                  <div
                    className={`flex flex-wrap items-center gap-3 px-5 sm:px-6 py-4 border-b border-brand-acid/12 bg-brand-panel/55 ${
                      isAuthenticated ? "justify-between" : "justify-center"
                    }`}
                  >
                    {isAuthenticated ? (
                      <>
                        <div className="flex items-center gap-3">
                          <span
                            aria-hidden="true"
                            className="size-2.5 rounded-full bg-brand-acid shadow-[0_0_12px_rgba(143,227,82,0.85)]"
                          />
                          <span className="font-mono text-xs sm:text-sm font-bold text-brand-paper tracking-[0.14em] uppercase">
                            {`Team portal: ${team.teamCode}`}
                          </span>
                        </div>

                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={handleLogout}
                          className="px-4 py-1.5 rounded-full font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand-paper/85 bg-brand-crimson/15 border border-brand-crimson/45 hover:bg-brand-crimson/25 disabled:opacity-50 transition-colors cursor-pointer"
                        >
                          Sign out
                        </button>
                      </>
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
                          className={`px-3.5 py-1.5 rounded-full border font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-acid/75 ${
                            mode === "register"
                              ? "bg-brand-emerald/35 border-brand-acid/55 text-brand-paper shadow-[0_0_16px_rgba(143,227,82,0.18)]"
                              : "border-transparent text-brand-paper/60 hover:text-brand-paper"
                          }`}
                        >
                          New team
                        </button>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={mode === "login"}
                          onClick={() => switchMode("login")}
                          className={`px-3.5 py-1.5 rounded-full border font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-acid/75 ${
                            mode === "login"
                              ? "bg-brand-emerald/35 border-brand-acid/55 text-brand-paper shadow-[0_0_16px_rgba(143,227,82,0.18)]"
                              : "border-transparent text-brand-paper/60 hover:text-brand-paper"
                          }`}
                        >
                          Team login
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="p-6 sm:p-8 lg:p-10 flex-1 flex flex-col justify-center">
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
                            Go to team login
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
                                Team code
                              </p>
                              <div className="font-mono text-2xl sm:text-3xl font-bold tracking-[0.14em] text-brand-acid mb-2.5 select-all">
                                {team.teamCode}
                              </div>
                              <p className="text-sm text-brand-paper/65 leading-relaxed">
                                Use this code on Devpost and with{" "}
                                <span className="text-brand-paper font-medium">
                                  {team.leaderEmail}
                                </span>{" "}
                                to sign in.
                              </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-3">
                              <button
                                type="button"
                                onClick={handleCopyCode}
                                className="btn-secondary !px-5 !py-2.5 !text-xs font-mono uppercase tracking-[0.14em]"
                              >
                                {copied ? "Copied" : "Copy code"}
                              </button>
                              <button
                                type="button"
                                disabled={isResendingEmail}
                                onClick={handleResendConfirmation}
                                className="px-4 py-2.5 rounded-full font-mono text-xs uppercase tracking-[0.14em] text-brand-paper/75 hover:text-brand-paper border border-brand-acid/20 hover:border-brand-acid/45 disabled:opacity-50 transition-colors cursor-pointer"
                              >
                                {isResendingEmail ? "Sending..." : "Email code"}
                              </button>
                            </div>
                          </div>

                          <div className="rounded-xl bg-brand-panel/75 border border-brand-emerald/30 p-5 sm:p-6 flex flex-col justify-between gap-5">
                            <div>
                              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-acid/80 mb-2">
                                Submission
                              </p>
                              <h3 className="text-xl font-extrabold text-brand-paper mb-2">
                                Submit on Devpost
                              </h3>
                              <p className="text-sm text-brand-paper/65 leading-relaxed">
                                Upload your final prototype and repository on
                                the official Devpost page.
                              </p>
                            </div>

                            <div>
                              <a
                                href={
                                  devpostUrl ||
                                  siteConfig.registration.devpostUrl
                                }
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary w-full sm:w-auto !px-6 !py-3.5 !text-sm"
                              >
                                <span>Open Devpost</span>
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
                                Team roster, {team.members.length} members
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
                                Edit team
                              </button>
                            ) : null}
                          </div>

                          {isEditing ? (
                            <form
                              onSubmit={handleSaveEdits}
                              className="space-y-6"
                            >
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                  <label
                                    htmlFor="edit-team-name"
                                    className={LABEL_CLASS}
                                  >
                                    Team name
                                  </label>
                                  <input
                                    id="edit-team-name"
                                    type="text"
                                    required
                                    minLength={2}
                                    maxLength={60}
                                    value={editTeamName}
                                    onChange={(e) =>
                                      setEditTeamName(e.target.value)
                                    }
                                    className={INPUT_CLASS}
                                  />
                                </div>
                                <div>
                                  <label
                                    htmlFor="edit-university"
                                    className={LABEL_CLASS}
                                  >
                                    University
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
                                            ? "Member 01, team leader"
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
                                            Remove 4th member
                                          </button>
                                        ) : null}
                                      </div>

                                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                                        <div>
                                          <label
                                            htmlFor={`edit-m-name-${index}`}
                                            className={LABEL_CLASS}
                                          >
                                            Full name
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
                                              ? "Locked leader email"
                                              : "Email"}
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
                                            WhatsApp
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
                                  + Add 4th member
                                </button>
                              ) : null}

                              <div className="flex flex-wrap items-center gap-3 pt-2">
                                <button
                                  type="submit"
                                  disabled={isBusy}
                                  className="btn-primary !px-7 !py-3 !text-sm disabled:opacity-50"
                                >
                                  {isBusy ? "Saving..." : "Save changes"}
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
                                        ? "Member 01, team leader"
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
                        className={`${showCompactDossier ? "w-full" : "max-w-lg mx-auto"} space-y-5`}
                      >
                        <div>
                          <label htmlFor="login-email" className={LABEL_CLASS}>
                            Leader email
                          </label>
                          <input
                            id="login-email"
                            type="email"
                            required
                            autoComplete="email"
                            placeholder="leader@example.com"
                            value={loginEmail}
                            onChange={(e) => setLoginEmail(e.target.value)}
                            className={INPUT_CLASS}
                          />
                        </div>

                        <div>
                          <label htmlFor="login-code" className={LABEL_CLASS}>
                            Team code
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

                        <div className="pt-1">
                          <button
                            type="submit"
                            disabled={isBusy}
                            className="btn-primary w-full !py-3.5 !text-sm disabled:opacity-50"
                          >
                            {isBusy ? "Verifying..." : "Open team portal"}
                          </button>
                        </div>
                      </form>
                    ) : (
                      <div className="space-y-6">
                        <div className="flex items-center gap-3 pb-1">
                          <div className="flex items-center gap-2 shrink-0">
                            <span
                              className={`font-mono text-[11px] font-bold uppercase tracking-[0.14em] ${
                                !pendingVerifiedEmail
                                  ? "text-brand-acid"
                                  : "text-brand-acid/65"
                              }`}
                            >
                              01
                            </span>
                            <span
                              className={`text-xs font-semibold ${
                                !pendingVerifiedEmail
                                  ? "text-brand-paper"
                                  : "text-brand-paper/60"
                              }`}
                            >
                              {pendingVerifiedEmail
                                ? "Verified"
                                : "Verify email"}
                            </span>
                          </div>
                          <div
                            aria-hidden="true"
                            className={`h-px flex-1 ${
                              pendingVerifiedEmail
                                ? "bg-brand-acid/45"
                                : "bg-brand-acid/18"
                            }`}
                          />
                          <div className="flex items-center gap-2 shrink-0">
                            <span
                              className={`font-mono text-[11px] font-bold uppercase tracking-[0.14em] ${
                                pendingVerifiedEmail
                                  ? "text-brand-acid"
                                  : "text-brand-paper/35"
                              }`}
                            >
                              02
                            </span>
                            <span
                              className={`text-xs font-semibold ${
                                pendingVerifiedEmail
                                  ? "text-brand-paper"
                                  : "text-brand-paper/40"
                              }`}
                            >
                              Team details
                            </span>
                          </div>
                        </div>

                        {!pendingVerifiedEmail ? (
                          otpSentTo ? (
                            <form
                              onSubmit={handleVerifyOtp}
                              className={`${showCompactDossier ? "w-full" : "max-w-lg mx-auto"} space-y-5`}
                            >
                              <div className="rounded-xl bg-brand-panel/60 border border-brand-acid/20 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                                <div>
                                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-brand-acid/80">
                                    Code sent to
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
                                  Change
                                </button>
                              </div>

                              <div>
                                <label
                                  htmlFor="otp-code"
                                  className={LABEL_CLASS}
                                >
                                  6-digit code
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
                                      e.target.value
                                        .replace(/\D/g, "")
                                        .slice(0, 6),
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
                                  {isBusy
                                    ? "Verifying..."
                                    : "Verify and continue"}
                                </button>
                                <button
                                  type="button"
                                  disabled={isBusy || resendCooldown > 0}
                                  onClick={() => handleRequestOtp(otpSentTo)}
                                  className="btn-secondary w-full sm:w-auto !px-5 !py-3.5 !text-xs font-mono uppercase tracking-[0.14em] disabled:opacity-50"
                                >
                                  {resendCooldown > 0
                                    ? `Resend in ${resendCooldown}s`
                                    : "Resend"}
                                </button>
                              </div>
                            </form>
                          ) : (
                            <form
                              onSubmit={handleOtpEmailSubmit}
                              className={`${showCompactDossier ? "w-full" : "max-w-lg mx-auto"} space-y-5`}
                            >
                              <div>
                                <label
                                  htmlFor="leader-email-start"
                                  className={LABEL_CLASS}
                                >
                                  Leader email
                                </label>
                                <input
                                  id="leader-email-start"
                                  type="email"
                                  required
                                  autoComplete="email"
                                  placeholder="leader@example.com"
                                  value={emailInput}
                                  onChange={(e) =>
                                    setEmailInput(e.target.value)
                                  }
                                  className={INPUT_CLASS}
                                />
                              </div>

                              <button
                                type="submit"
                                disabled={isBusy}
                                className="btn-primary w-full !py-3.5 !text-sm disabled:opacity-50"
                              >
                                {isBusy
                                  ? "Sending code..."
                                  : "Send verification code"}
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
                                Change
                              </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <label
                                  htmlFor="team-name"
                                  className={LABEL_CLASS}
                                >
                                  Team name
                                </label>
                                <input
                                  id="team-name"
                                  type="text"
                                  required
                                  minLength={2}
                                  maxLength={60}
                                  placeholder="Example: Plymouth Devs"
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
                                  University
                                </label>
                                <input
                                  id="team-university"
                                  type="text"
                                  required
                                  minLength={2}
                                  maxLength={120}
                                  placeholder="Example: NSBM Green University"
                                  value={university}
                                  onChange={(e) =>
                                    setUniversity(e.target.value)
                                  }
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
                                          ? "Member 01, team leader"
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
                                          Remove 4th member
                                        </button>
                                      ) : null}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                                      <div>
                                        <label
                                          htmlFor={`reg-name-${index}`}
                                          className={LABEL_CLASS}
                                        >
                                          Full name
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
                                            ? "Locked leader email"
                                            : "Email"}
                                        </label>
                                        <input
                                          id={`reg-email-${index}`}
                                          type="email"
                                          required
                                          readOnly={isLeader}
                                          placeholder="member@example.com"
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
                                          WhatsApp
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
                                + Add optional 4th member
                              </button>
                            ) : null}

                            <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                              <p className="text-xs text-brand-paper/50 max-w-md leading-relaxed">
                                We will email your team code so you can submit
                                on Devpost.
                              </p>
                              <button
                                type="submit"
                                disabled={isBusy}
                                className="btn-primary w-full sm:w-auto !px-8 !py-3.5 !text-sm disabled:opacity-50"
                              >
                                {isBusy ? "Registering..." : "Register team"}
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
          </div>
        </div>
      </div>
    </section>
  );
}
