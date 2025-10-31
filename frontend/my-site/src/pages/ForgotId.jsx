import React, { useState } from "react";

export default function ForgotId() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [result, setResult] = useState(null);

  async function onSubmit(e){
    e.preventDefault();
    const res = await fetch("/api/auth/forgot-id", {
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body: JSON.stringify({ name, phoneOrEmail: contact })
    });
    if(res.ok) setResult(await res.json());
  }

  return (
    <div className="container" style={{padding:"40px 20px"}}>
      <h2>아이디 찾기</h2>
      <form onSubmit={onSubmit} className="card" style={{padding:18, marginTop:12}}>
        <label>이름<br/><input className="input" value={name} onChange={e=>setName(e.target.value)} required/></label>
        <label>연락처(이메일/전화)<br/><input className="input" value={contact} onChange={e=>setContact(e.target.value)} required/></label>
        <button className="btn primary" type="submit">찾기</button>
      </form>
      {result && <p style={{marginTop:12}}>가입 이메일: <strong>{result.emailMasked}</strong></p>}
    </div>
  );
}
