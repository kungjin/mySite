import React from "react";
import { Outlet, Link } from "react-router-dom";

export default function Layout() {
  // 공통 헤더/푸터 + <Outlet/> 자리에 자식 페이지가 들어옴
  return (
    <>
      <header className="container nav">
        <Link to="/" className="brand">Your Brand</Link>
        <nav className="nav-links">
          <a href="#work">작업</a>
          <a href="#services">서비스</a>
          <a href="#about">소개</a>
          <a href="#contact">문의</a>
          <Link to="/login">로그인</Link>
        </nav>
      </header>

      <main id="main">
        <Outlet />
      </main>

      <footer className="container foot">
        <small>© {new Date().getFullYear()} Your Brand</small>
      </footer>
    </>
  );
}
