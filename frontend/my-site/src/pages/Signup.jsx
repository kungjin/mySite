import React, { useState } from "react";

export default function Signup(){
  const [form, setForm] = useState({ name:"", email:"", password:"" });
  const [done, setDone] = useState(false);

  function onChange(e){ setForm({ ...form, [e.target.name]: e.target.value }); }

  async function onSubmit(e){
    e.preventDefault();
    const res = await fetch("/api/auth/signup", {
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify(form)
    });
    if(res.ok) setDone(true);
  }

  return (
    <div className="container" style={{padding:"40px 20px"}}>
      <h2>회원가입</h2>
      <form onSubmit={onSubmit} className="card" style={{padding:18, marginTop:12}}>
        <label>이름<br/><input className="input" name="name" value={form.name} onChange={onChange} required/></label>
        <label>이메일<br/><input className="input" type="email" name="email" value={form.email} onChange={onChange} required/></label>
        <label>비밀번호<br/><input className="input" type="password" name="password" value={form.password} onChange={onChange} required minLength={8}/></label>
        <button className="btn primary" type="submit">가입하기</button>
      </form>
      {done && <p style={{marginTop:12}}>가입 완료! 로그인해주세요.</p>}
    </div>
  );
}
