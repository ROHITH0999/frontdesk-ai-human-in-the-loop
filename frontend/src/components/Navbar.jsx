import { NavLink } from "react-router-dom";

function Navbar() {
  const linkBaseStyle = {
    fontWeight: 500,
    padding: "8px 12px",
    borderRadius: "6px",
    textDecoration: "none",
    transition: "all 0.2s ease-in-out",
  };

  const getLinkStyle = (isActive) => ({
    ...linkBaseStyle,
    color: isActive ? "#4338ca" : "#4b5563",
    backgroundColor: isActive ? "#e0e7ff" : "transparent",
  });

  const linkHoverStyle = {
    color: "#4338ca",
    backgroundColor: "#f5f3ff",
  };

  return (
    <nav
      style={{
        backgroundColor: "#ffffff",
        boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
        borderBottom: "1px solid #f3f4f6",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "16px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Logo / Title */}
        <h1
          style={{
            fontSize: "1.5rem",
            fontWeight: 700,
            color: "#4f46e5",
            letterSpacing: "-0.01em",
          }}
        >
          Frontdesk Supervisor
        </h1>

        {/* Nav Links */}
        <div style={{ display: "flex", gap: "12px" }}>
          {[
            { to: "/dashboard", label: "Dashboard" },
            { to: "/", label: "Pending Requests" },
            { to: "/learned", label: "Learned Answers" },
          ].map(({ to, label }) => (
            <NavLink key={to} to={to}>
              {({ isActive }) => (
                <span
                  style={getLinkStyle(isActive)}
                  onMouseEnter={(e) => {
                    Object.assign(e.target.style, linkHoverStyle);
                  }}
                  onMouseLeave={(e) => {
                    Object.assign(
                      e.target.style,
                      getLinkStyle(isActive)
                    );
                  }}
                >
                  {label}
                </span>
              )}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
