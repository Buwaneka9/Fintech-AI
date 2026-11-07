import { useState } from "react";
import { useNavigate } from "react-router-dom";

const REGISTER_URL = "http://localhost:5000/api/users/register";
const ADMIN_REGISTER_URL = "http://localhost:5000/api/users/register-admin";

function validate({ name, email, password, invitationCode }, accountType) {
    const errors = {};
    if (!name.trim()) errors.name = "Name is required.";
    if (!email.trim()) errors.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        errors.email = "Enter a valid email address.";
    if (!password) errors.password = "Password is required.";
    else if (password.length < 8)
        errors.password = "Must be at least 8 characters.";
    if (accountType === "admin" && !invitationCode.trim())
        errors.invitationCode = "An administrator invitation code is required.";
    return errors;
}

// ── Icons ────────────────────────────────────────────────────────────

function IconEyeOpen() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none"
            stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
            <circle cx="12" cy="12" r="3" />
        </svg>
    );
}

function IconEyeClosed() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none"
            stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-6.4 0-10-8-10-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c6.4 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
            <line x1="1" y1="1" x2="23" y2="23" />
        </svg>
    );
}

function IconSpinner() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2"
            className="animate-spin inline-block align-middle">
            <circle cx="12" cy="12" r="10" opacity=".25" />
            <path d="M12 2a10 10 0 0 1 10 10" opacity=".75" />
        </svg>
    );
}

function IconAlert() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
    );
}

// ── Confetti ─────────────────────────────────────────────────────────

const CONFETTI_COLORS = ["#e8e0d0", "#f0c060", "#a0d8b0", "#88c0f8", "#f0a080", "#c8a8e8"];

function Confetti() {
    const pieces = Array.from({ length: 28 }, (_, i) => ({
        id: i,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 0.6}s`,
        duration: `${1.2 + Math.random() * 0.8}s`,
        size: `${6 + Math.random() * 6}px`,
        round: Math.random() > 0.5,
    }));

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
            {pieces.map(p => (
                <div key={p.id} style={{
                    position: "absolute",
                    left: p.left,
                    top: 0,
                    width: p.size,
                    height: p.size,
                    background: p.color,
                    borderRadius: p.round ? "50%" : "2px",
                    animation: `confettiFall ${p.duration} linear ${p.delay} both`,
                }} />
            ))}
        </div>
    );
}

// ── Animated Checkmark ───────────────────────────────────────────────

function AnimatedCheck() {
    return (
        <svg width="72" height="72" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="36" cy="36" r="34" fill="rgba(16,185,129,0.1)"
                stroke="rgba(16,185,129,0.2)" strokeWidth="1" />
            <circle cx="36" cy="36" r="26" fill="none"
                stroke="#10b981" strokeWidth="2.5" strokeLinecap="round"
                transform="rotate(-90 36 36)"
                style={{
                    strokeDasharray: 166,
                    strokeDashoffset: 166,
                    animation: "drawCircle 0.6s ease 0.1s forwards",
                }}
            />
            <polyline points="22,36 31,45 50,26" fill="none"
                stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                style={{
                    strokeDasharray: 48,
                    strokeDashoffset: 48,
                    animation: "drawTick 0.4s ease 0.55s forwards",
                }}
            />
        </svg>
    );
}

// ── Success Popup ────────────────────────────────────────────────────

function SuccessPopup({ name, onNavigate }) {
    return (
        <div
            className="fixed inset-0 flex items-center justify-center p-4"
            style={{
                background: "rgba(0,0,0,0.75)",
                backdropFilter: "blur(6px)",
                zIndex: 100,
                animation: "backdropIn 0.25s ease both",
            }}
        >
            <div
                className="relative rounded-2xl p-8 w-full max-w-xs text-center overflow-hidden"
                style={{
                    background: "rgba(255,255,255,0.04)",
                    backdropFilter: "blur(20px)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    boxShadow: "0 40px 80px rgba(0,0,0,0.6)",
                    animation: "popupIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) both",
                }}
            >
                <Confetti />

                {/* Checkmark */}
                <div className="flex justify-center mb-5" style={{ position: "relative", zIndex: 2 }}>
                    <AnimatedCheck />
                </div>

                {/* Text */}
                <div style={{ position: "relative", zIndex: 2 }}>
                    <h2
                        className="text-2xl text-[#e8e0d0] mb-1"
                        style={{ fontFamily: "'DM Serif Display', serif" }}
                    >
                        You're in!
                    </h2>
                    <p className="text-white/50 text-sm mb-1">
                        Welcome, <span className="text-[#e8e0d0] font-medium">{name}</span> 🎉
                    </p>
                    <p className="text-white/35 text-xs mb-2">
                        Your account has been created successfully.
                    </p>
                    <p className="text-white/25 text-xs mb-6">
                        Redirecting to sign in…
                    </p>

                    <button
                        onClick={onNavigate}
                        className="w-full bg-[#e8e0d0] hover:bg-white text-[#0f0f0f] font-semibold text-sm rounded-lg py-3 transition-all duration-200"
                    >
                        Go to Sign In →
                    </button>
                </div>
            </div>
        </div>
    );
}

// ── Field ────────────────────────────────────────────────────────────

function Field({ id, label, type, value, placeholder, error, onChange, showToggle, showPass, onTogglePass }) {
    const inputType = showToggle ? (showPass ? "text" : "password") : type;

    return (
        <div className="flex flex-col gap-1">
            <label
                htmlFor={id}
                className="text-xs font-medium tracking-widest uppercase text-white/40"
            >
                {label}
            </label>
            <div className="relative">
                <input
                    id={id}
                    name={id}
                    type={inputType}
                    value={value}
                    placeholder={placeholder}
                    onChange={onChange}
                    autoComplete={showToggle ? "new-password" : type === "email" ? "email" : "name"}
                    className={`w-full border ${error ? "border-red-400/60" : "border-white/10"
                        } rounded-lg px-4 py-3 text-sm text-[#e8e0d0] placeholder-white/20 outline-none focus:border-[#e8e0d0]/40 transition-all duration-200`}
                    style={{ background: "#1a1a1a" }}
                />
                {showToggle && (
                    <button
                        type="button"
                        onClick={onTogglePass}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                    >
                        {showPass ? <IconEyeClosed /> : <IconEyeOpen />}
                    </button>
                )}
            </div>
            {error && <p className="text-xs text-red-400/80 mt-0.5">{error}</p>}
        </div>
    );
}

// ── Main Component ───────────────────────────────────────────────────

export default function Register() {
    const navigate = useNavigate();

    const [form, setForm] = useState({ name: "", email: "", password: "", invitationCode: "" });
    const [accountType, setAccountType] = useState("");
    const [step, setStep] = useState("accountType");
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState("");
    const [showPass, setShowPass] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [registeredName, setRegisteredName] = useState("");

    function handleChange(e) {
        const { name, value } = e.target;
        setForm(f => ({ ...f, [name]: value }));
        setErrors(er => ({ ...er, [name]: "" }));
        setApiError("");
    }

    async function handleRegister(e) {
        e.preventDefault();
        const errs = validate(form, accountType);
        if (Object.keys(errs).length) { setErrors(errs); return; }

        setLoading(true);
        setApiError("");

        try {
            const res = await fetch(accountType === "admin" ? ADMIN_REGISTER_URL : REGISTER_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: form.name.trim(),
                    email: form.email.trim(),
                    password: form.password,
                    ...(accountType === "admin" ? { invitationCode: form.invitationCode } : {}),
                }),
            });
            const data = await res.json();

            if (res.ok) {
                setRegisteredName(form.name.trim());
                setForm({ name: "", email: "", password: "", invitationCode: "" });
                setShowPopup(true);
                // Auto-navigate to /Login after 3 seconds
                setTimeout(() => navigate("/Login"), 3000);
            } else {
                setApiError(data.message || "Registration failed. Please try again.");
            }
        } catch {
            setApiError("Could not reach server. Is it running on port 5000?");
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            {/* Global keyframes */}
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes backdropIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes popupIn {
          from { opacity: 0; transform: scale(0.7) translateY(20px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes drawCircle {
          to { stroke-dashoffset: 0; }
        }
        @keyframes drawTick {
          to { stroke-dashoffset: 0; }
        }
        @keyframes confettiFall {
          0%   { transform: translateY(-20px) rotate(0deg);   opacity: 1; }
          100% { transform: translateY(220px) rotate(720deg); opacity: 0; }
        }

        input:-webkit-autofill {
          -webkit-box-shadow: 0 0 0 30px #1a1a1a inset !important;
          -webkit-text-fill-color: #e8e0d0 !important;
        }
      `}</style>

            {/* Page */}
            <div
                className="min-h-screen flex items-center justify-center p-4"
                style={{ background: "#0f0f0f", fontFamily: "'DM Sans', sans-serif" }}
            >
                {/* Ambient blobs */}
                <div style={{
                    position: "fixed", top: -120, right: -80, width: 400, height: 400,
                    background: "radial-gradient(circle,rgba(232,224,208,0.07) 0%,transparent 70%)",
                    pointerEvents: "none", zIndex: 1,
                }} />
                <div style={{
                    position: "fixed", bottom: -100, left: -60, width: 300, height: 300,
                    background: "radial-gradient(circle,rgba(180,160,120,0.06) 0%,transparent 70%)",
                    pointerEvents: "none", zIndex: 1,
                }} />

                {/* Card */}
                <div
                    className={`relative z-10 w-full ${step === "accountType" ? "max-w-2xl" : "max-w-sm"} rounded-2xl p-8 transition-[max-width] duration-300`}
                    style={{
                        background: "rgba(255,255,255,0.04)",
                        backdropFilter: "blur(20px)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        boxShadow: "0 32px 64px rgba(0,0,0,0.5)",
                        animation: "fadeUp 0.5s ease both",
                    }}
                >
                    {/* Header */}
                    <div className="text-center mb-8">

                        <h1
                            className="text-3xl text-[#e8e0d0] leading-tight"
                            style={{ fontFamily: "'DM Serif Display', serif" }}
                        >
                            Create account
                        </h1>
                        <p className="text-sm text-white/35 mt-2">
                            {step === "accountType" ? "Choose your account type to continue" : "Complete your account details"}
                        </p>
                    </div>

                    {/* API Error */}
                    {apiError && (
                        <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/25 text-red-400 text-sm rounded-lg px-4 py-3 mb-4">
                            <IconAlert /> {apiError}
                        </div>
                    )}

                    {step === "accountType" ? (
                        <div>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2" role="group" aria-label="Account type">
                                <button
                                    type="button"
                                    aria-pressed={accountType === "user"}
                                    onClick={() => { setAccountType("user"); setApiError(""); }}
                                    className={`rounded-xl border p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#c9a84c]/70 ${
                                        accountType === "user"
                                            ? "border-[#c9a84c] bg-[#c9a84c]/10 shadow-[0_0_24px_rgba(201,168,76,0.12)] scale-[1.02]"
                                            : "border-white/10 bg-white/[0.02]"
                                    }`}
                                >
                                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-[#c9a84c]/15 text-[#c9a84c]">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                            <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 2c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5Z" />
                                        </svg>
                                    </div>
                                    <h2 className="text-lg font-semibold text-[#e8e0d0]">User Account</h2>
                                    <p className="mt-2 text-sm leading-relaxed text-white/55">
                                        Manage personal expenses, income, budgets and financial activities.
                                    </p>
                                </button>
                                <button
                                    type="button"
                                    aria-pressed={accountType === "admin"}
                                    onClick={() => { setAccountType("admin"); setApiError(""); }}
                                    className={`rounded-xl border p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#c9a84c]/70 ${
                                        accountType === "admin"
                                            ? "border-[#c9a84c] bg-[#c9a84c]/10 shadow-[0_0_24px_rgba(201,168,76,0.12)] scale-[1.02]"
                                            : "border-white/10 bg-white/[0.02]"
                                    }`}
                                >
                                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-[#c9a84c]/15 text-[#c9a84c]">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                            <path d="M12 2 4 5v6c0 5.25 3.4 9.91 8 11 4.6-1.09 8-5.75 8-11V5l-8-3Zm0 4 4 1.5V11c0 3.37-1.9 6.46-4 7.6-2.1-1.14-4-4.23-4-7.6V7.5L12 6Z" />
                                        </svg>
                                    </div>
                                    <h2 className="text-lg font-semibold text-[#e8e0d0]">Administrator Account</h2>
                                    <p className="mt-2 text-sm leading-relaxed text-white/55">
                                        Manage authorized users and administrative operations.
                                    </p>
                                    <p className="mt-3 text-xs font-medium text-[#c9a84c]">
                                        Requires a valid administrator invitation code.
                                    </p>
                                </button>
                            </div>
                            <button
                                type="button"
                                disabled={!accountType}
                                onClick={() => { setStep("details"); setApiError(""); }}
                                className="mt-6 w-full rounded-lg bg-[#c9a84c] py-3 text-sm font-semibold text-[#0f0f0f] transition-all duration-200 hover:bg-[#e8c96f] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Continue →
                            </button>
                        </div>
                    ) : (
                    <>
                    <button
                        type="button"
                        onClick={() => { setStep("accountType"); setApiError(""); }}
                        className="mb-4 text-sm text-[#c9a84c] transition-colors hover:text-[#e8c96f]"
                    >
                        ← Change account type
                    </button>
                    <div className="mb-4 rounded-lg border border-[#c9a84c]/20 bg-[#c9a84c]/5 px-4 py-3 text-sm text-[#e8e0d0]/75">
                        Registering as <span className="font-semibold text-[#c9a84c]">
                            {accountType === "admin" ? "Administrator" : "User"}
                        </span>
                    </div>
                    {/* Form */}
                    <form onSubmit={handleRegister} className="flex flex-col gap-4" noValidate>
                        <Field
                            id="name" label="Full name" type="text"
                            value={form.name} placeholder="Ada Lovelace"
                            error={errors.name}
                            onChange={handleChange}
                        />
                        <Field
                            id="email" label="Email" type="email"
                            value={form.email} placeholder="ada@example.com"
                            error={errors.email}
                            onChange={handleChange}
                        />
                        <Field
                            id="password" label="Password" type="password"
                            value={form.password} placeholder="Min. 8 characters"
                            error={errors.password}
                            onChange={handleChange}
                            showToggle
                            showPass={showPass}
                            onTogglePass={() => setShowPass(p => !p)}
                        />
                        {accountType === "admin" && (
                            <Field
                                id="invitationCode" label="Administrator invitation code" type="text"
                                value={form.invitationCode} placeholder="Paste your one-time invitation code"
                                error={errors.invitationCode}
                                onChange={handleChange}
                            />
                        )}
                        <button
                            type="submit"
                            disabled={loading}
                            className="mt-2 w-full flex items-center justify-center gap-2 bg-[#e8e0d0] hover:bg-white text-[#0f0f0f] font-semibold text-sm rounded-lg py-3 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {loading ? <><IconSpinner /> Creating account</> : "Create account →"}
                        </button>
                    </form>
                    </>
                    )}

                    {/* Footer */}
                    <p className="text-center text-xs text-white/20 mt-6">
                        Already have an account?{" "}
                        <span
                            className="text-[#e8e0d0]/60 cursor-pointer hover:text-[#e8e0d0] transition-colors"
                            onClick={() => navigate("/Login")}
                        >
                            Sign in
                        </span>
                    </p>
                </div>
            </div>

            {/* Success Popup */}
            {showPopup && (
                <SuccessPopup
                    name={registeredName}
                    onNavigate={() => navigate("/Login")}
                />
            )}
        </>
    );
}