import React, { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const loc = useLocation();
  const from = loc.state?.from?.pathname || "/";

  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [stay, setStay] = useState(true); // 로그인 상태 유지
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setErr(""); setLoading(true);
    try {
      await login(email, pw, stay);
      navigate(from, { replace: true });
    } catch (e) {
      setErr(e.message || "로그인 실패");
    } finally {
      setLoading(false);
    }
  }

  // 다크/라이트 전역 토큰에 자동 반응: CSS 변수 사용
  const styles = useMemo(() => ({
    page: {
      minHeight: "100dvh",
      display: "grid",
      placeItems: "center",
      background: "var(--bg)"
    },
    form: {
      width: "100%", maxWidth: 380, padding: 28, borderRadius: 16,
      background: "var(--panel)", color: "var(--text)",
      boxShadow: "0 8px 24px rgba(0,0,0,.08)",
      border: "1px solid var(--line)", display: "flex", flexDirection: "column"
    },
    title: { display:"flex", justifyContent:"center",margin: "0 0 16px", fontWeight: 800, fontSize: "1.4rem" },
    label: { fontSize: ".9rem", fontWeight: 700, color: "var(--muted)", marginBottom: 6 },
    input: {
      width: "100%", padding: "12px 14px", borderRadius: 12,
      background: "transparent", color: "var(--text)",
      border: "1px solid var(--line)", marginBottom: 14, outline: "none",
      transition: "border-color .2s"
    },
    row: { display: "flex", alignItems: "stretch", flexDirection: "column", margin: "6px 0 12px" },
    checkbox: { display: "flex", gap: 8, color: "var(--muted)", fontSize: ".72rem" ,justifyContent: "flex-start" },
    links: { display: "flex",justifyContent: "center", gap: 12, color: "var(--muted)", fontSize: ".75rem", marginTop: 10},
    btn: {
      width: "100%", padding: "12px 14px", borderRadius: 12, border: "none",
      background: "linear-gradient(135deg,var(--brand),var(--accent))",
      color: "#02131a", fontWeight: 800, cursor: "pointer", marginTop: 6,
    },
    error: { color: "#ee3e3eff", fontSize: ".72rem", margin: "5px 0 10px", textAlign: "center" },
    sub: { display: "flex",justifyContent: "center",marginTop: 18, fontSize: ".85rem", color: "var(--muted)", textAlign: "center" },
  }), []);

  return (
    <div style={styles.page}>
      <form onSubmit={onSubmit} style={styles.form} aria-label="로그인 폼">
        <h2 style={styles.title}><Link to="/">Your Brand</Link></h2>

        <label style={styles.label} htmlFor="email">이메일</label>
        <input id="email" type="email" required value={email}
               onChange={(e)=>setEmail(e.target.value)} style={styles.input} placeholder="you@example.com"/>

        <label style={styles.label} htmlFor="pw">비밀번호</label>
        <input id="pw" type="password" required value={pw}
               onChange={(e)=>setPw(e.target.value)} style={styles.input} placeholder="••••••••"/>

        <div style={styles.row}>
          <label style={styles.checkbox}>
            <input type="checkbox" checked={stay} onChange={() => setStay(v=>!v)} />
            로그인 상태 유지
          </label>
        </div>

        {err && <p style={styles.error}>{err}</p>}

        <button disabled={loading} type="submit" style={styles.btn}>
          {loading ? "로그인 중..." : "로그인"}
        </button>

        <p style={styles.sub}>
          <Link to="/forgot-id">아이디 찾기</Link>
            <span aria-hidden>&nbsp;·&nbsp;</span>
            <Link to="/forgot-password">비밀번호 찾기</Link>
            <span aria-hidden>&nbsp;·&nbsp;</span>
           <Link to="/signup">회원가입</Link>
        </p>
      </form>
    </div>
  );
}
