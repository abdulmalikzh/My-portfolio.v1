const Navbar = () => {
  const links = [
    { label: "About", href: "#about" },
    { label: "Graphic Design", href: "#graphic-design" },
    { label: "UI/UX", href: "#ui-ux" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 9999,
        background: "rgba(13, 13, 13, 0.55)",
        backdropFilter: "blur(15px) saturate(180%)",
        WebkitBackdropFilter: "blur(15px) saturate(180%)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 24px",
        }}
      >
        <a
          href="#top"
          style={{
            fontSize: 17,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "#fff",
            textDecoration: "none",
          }}
        >
          Abdulmalik
        </a>
       <nav className="nav-links" style={{
    display: 'flex',
    gap: '2rem',
    alignItems: 'center',
    background: 'rgba(255, 255, 255, 0.03)', // خلفية شفافة جداً
    backdropFilter: 'blur(15px)', // هذا هو سر التغبيش
    WebkitBackdropFilter: 'blur(15px)', // لدعم متصفح سفاري
    padding: '10px 25px',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.08)' // إطار خفيف يعطي شكل الزجاج
}}>
    {links.map((l) => (
        <a
            key={l.label}
            href={l.href}
            className="nav-link"
            style={{
                fontSize: 11,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                color: "rgba(255, 255, 255, 0.8)", // تفتيح اللون قليلاً للوضوح
                textDecoration: "none",
                transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => e.target.style.color = '#fff'}
            onMouseLeave={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.8)'}
        >
            {l.label}
        </a>
    ))}
</nav>
        <a
          href="#contact"
          className="hire-btn"
          style={{
            padding: "10px 24px",
            fontSize: 11,
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.2em",
            color: "#fff",
            textDecoration: "none",
            borderRadius: 12,
            border: "1px solid rgba(255, 255, 255, 0.15)",
            background: "rgba(255, 255, 255, 0.05)",
            boxShadow: "none",
            transition: "all 0.4s ease",
            willChange: "transform, box-shadow, background",
            transform: "translate3d(0, 0, 0)",
            position: "relative",
            overflow: "hidden",
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "linear-gradient(135deg, rgba(34,211,238,0.15), rgba(168,85,247,0.15))";
            e.target.style.borderColor = "rgba(34,211,238,0.5)";
            e.target.style.boxShadow = "0 0 25px rgba(34,211,238,0.4), 0 0 50px rgba(168,85,247,0.2)";
            e.target.style.transform = "translate3d(0, 0, 0) scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "rgba(255, 255, 255, 0.05)";
            e.target.style.borderColor = "rgba(255, 255, 255, 0.15)";
            e.target.style.boxShadow = "none";
            e.target.style.transform = "translate3d(0, 0, 0) scale(1)";
          }}
        >
          <span style={{ position: "relative", zIndex: 1 }}>Hire Me</span>
          <span
            style={{
              position: "absolute",
              top: 0,
              left: "-100%",
              width: "100%",
              height: "100%",
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
              transition: "left 0.5s ease",
            }}
            onMouseEnter={(e) => e.target.style.left = "100%"}
            onMouseLeave={(e) => e.target.style.left = "-100%"}
          />
        </a>
      </div>
    </header>
  );
};

export default Navbar;
