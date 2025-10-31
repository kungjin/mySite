import React, { useState } from "react";

export default function ForgotPassword(){
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  async function onSubmit(e){
    e.preventDefault();
    const res = await fetch("/api/auth/forgot-password", {
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify({ email })
    });
    if(res.ok) setSent(true);
  }

  return (
    <div className="container" style={{padding:"40px 20px"}}>
      <h2>비밀번호 찾기</h2>
      <form onSubmit={onSubmit} className="card" style={{padding:18, marginTop:12}}>
        <label>이메일<br/><input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label>
        <button className="btn primary" type="submit">재설정 메일 보내기</button>
      </form>
      {sent && <p style={{marginTop:12}}>이메일로 재설정 링크를 보냈습니다.</p>}
    </div>
  );
}
