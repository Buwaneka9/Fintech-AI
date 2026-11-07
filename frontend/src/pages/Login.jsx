import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { saveSession } from "../utils/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // load Google Fonts for DM Sans and Instrument Serif (if available)
    const id1 = "gfonts-dm";
    if (!document.getElementById(id1)) {
      const l = document.createElement("link");
      l.id = id1;
      l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Playfair+Display:ital,wght@0,700;1,700&display=swap";
      document.head.appendChild(l);
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/api/users/login", {
        email,
        password,
      });
      saveSession(response.data.token);
      setLoading(false);
      // Admins go to the admin panel, normal users to their dashboard.
      navigate(response.data.role === "admin" ? "/admin" : "/Dashboard");
    } catch (err) {
      setLoading(false);
      toast.error(err.response?.data?.message || "Login failed! Please try again.", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#080d1a] font-sans text-white flex items-center">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">

          {/* Left - Login form (desktop) */}
          <div className="flex items-center justify-center order-1 md:order-1">
            <div className="w-full max-w-md bg-[#0f1729] border" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
              <div className="p-8">
                <h3 className="text-2xl font-serif mb-1 text-red-500">Welcome back</h3>
                <div className="text-sm text-white/60 mb-6">Sign in to access your dashboard</div>

                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="relative">
                    <label className={`absolute left-3 -top-3 text-xs px-1 rounded ${email ? 'bg-[#0f1729] text-white/80' : 'bg-transparent text-white/60'} transition-all`}>Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full bg-transparent border border-transparent focus:border-[#4f8ef7] outline-none rounded-md px-3 py-3 text-white placeholder-transparent transition-all"
                      placeholder="Email"
                      style={{ boxShadow: 'none' }}
                    />
                  </div>

                  <div className="relative">
                    <label className={`absolute left-3 -top-3 text-xs px-1 rounded ${password ? 'bg-[#0f1729] text-white/80' : 'bg-transparent text-white/60'} transition-all`}>Password</label>
                    <div className="flex items-center">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full bg-transparent border border-transparent focus:border-[#4f8ef7] outline-none rounded-md px-3 py-3 text-white placeholder-transparent transition-all"
                        placeholder="Password"
                        style={{ boxShadow: 'none' }}
                      />
                      <button type="button" onClick={() => setShowPassword((s) => !s)} className="ml-2 text-white/60">{showPassword ? 'Hide' : 'Show'}</button>
                    </div>
                    <div className="flex items-center justify-between mt-2 text-xs">
                      <label className="flex items-center gap-2 text-white/70"><input type="checkbox" className="accent-[#4f8ef7]" /> Keep me signed in</label>
                      <a href="#" className="text-sm text-[#4f8ef7]">Forgot</a>
                    </div>
                  </div>

                  <div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-[#4f8ef7] hover:-translate-y-0.5 transform transition rounded-md font-semibold"
                    >
                      {loading && (
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                        </svg>
                      )}
                      <span>Sign in to dashboard</span>
                    </button>
                  </div>

                  {/* Request access link removed per user request */}
                </form>
              </div>
            </div>
          </div>

          {/* Right brand panel - hidden on small screens */}
          <div className="relative hidden md:flex flex-col justify-between h-[72vh] p-8 rounded-lg order-2 md:order-2" aria-hidden>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: '#c9a84c' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 17l6-6 4 4 8-8" stroke="#081019" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="text-sm text-[#c9a84c] font-semibold">AI Fintech Finance Platform</div>
              </div>

              <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif italic text-white/95 mb-4">Your wealth, intelligently managed.</h2>

              <p className="text-white/70 max-w-md mb-6">Secure, AI-driven portfolio insights and automated budget optimization to help you grow and protect capital.</p>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-white/6 flex items-center justify-center text-sm">📈</span>
                  <div>
                    <div className="text-sm font-medium">Market intelligence</div>
                    <div className="text-xs text-white/60">Real-time signals and trends</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-white/6 flex items-center justify-center text-sm">🔒</span>
                  <div>
                    <div className="text-sm font-medium">Enterprise security</div>
                    <div className="text-xs text-white/60">SOC 2 & AES-256 protected</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-white/6 flex items-center justify-center text-sm">🤖</span>
                  <div>
                    <div className="text-sm font-medium">AI optimization</div>
                    <div className="text-xs text-white/60">Automated allocation recommendations</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full mt-6 py-3 px-4 border-t" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
              <div className="flex justify-between text-sm text-white/80">
                <div>
                  <div className="text-xs text-white/60">AUM</div>
                  <div className="font-semibold">$2.4B</div>
                </div>
                <div>
                  <div className="text-xs text-white/60">Active Portfolios</div>
                  <div className="font-semibold">18,492</div>
                </div>
                <div>
                  <div className="text-xs text-white/60">AI Accuracy</div>
                  <div className="font-semibold">94.2%</div>
                </div>
              </div>
            </div>

            {/* decorative overlays */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_left,_#4f8ef7_0%,_transparent_30%),radial-gradient(ellipse_at_bottom_right,_#c9a84c_0%,_transparent_28%)] rounded-lg" />
            <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.02) 1px,transparent 1px)] bg-[length:24px_24px] rounded-lg" />
          </div>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
}
