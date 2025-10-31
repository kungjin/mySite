import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthCtx = createContext(null);
export const useAuth = () => useContext(AuthCtx);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // 초기 토큰 로드
  useEffect(() => {
    const saved = localStorage.getItem("access");
    if (saved) setAccessToken(saved);
    setLoading(false);
  }, []);

  // accessToken 변할 때 me 조회
  useEffect(() => {
    if (!accessToken) return;
    (async () => {
      try {
        const res = await fetch("/api/auth/me", {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        if (res.ok) {
          setUser(await res.json());
        } else {
          setUser(null);
        }
      } catch {
        setUser(null);
      }
    })();
  }, [accessToken]);

  // 자동 갱신
  async function fetchWithAuth(input, init = {}) {
    const res = await fetch(input, {
      ...init,
      headers: {
        ...(init.headers || {}),
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      },
    });
    if (res.status !== 401) return res;

    // 401이면 refresh 시도
    const r = await fetch("/api/auth/refresh", { method: "POST", credentials: "include" });
    if (r.ok) {
      const data = await r.json();
      setAccessToken(data.accessToken);
      localStorage.setItem("access", data.accessToken);

      // 재시도
      return fetch(input, {
        ...init,
        headers: {
          ...(init.headers || {}),
          Authorization: `Bearer ${data.accessToken}`,
        },
      });
    } else {
      logout();
      return res;
    }
  }

  async function login(email, password, staySignedIn) {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) throw new Error((await res.text()) || "로그인 실패");

    const data = await res.json();
    setAccessToken(data.accessToken);
    if (staySignedIn) localStorage.setItem("access", data.accessToken);
    else localStorage.removeItem("access");
    setUser(data.user);
  }

  async function logout() {
    try {
      await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    } catch {}
    localStorage.removeItem("access");
    setAccessToken(null);
    setUser(null);
  }

  const value = useMemo(
    () => ({ user, accessToken, login, logout, fetchWithAuth, setUser }),
    [user, accessToken]
  );

  if (loading) return null;
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}
