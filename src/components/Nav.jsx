import { Link, NavLink } from "react-router-dom";

export default function Nav() {
  const Links = [
    { path: "/", title: "Home" },
    { path: "/about", title: "About" },
    { path: "/contact", title: "Contact" },
    { path: "/login", title: "Login" },
    { path: "/user", title: "User" },
  ];

  const ActiveStyle = { textDecoration: "none", color: "red" };
  const InActiveStyle = { textDecoration: "none", color: "blue" };

  return (
    <div style={{ display: "flex", justifyContent: "space-around" }}>
      {/* {Method:1 using Link} */}
      {/* <Link to={"/"}>Home</Link>
      <Link to={"/about"}>About</Link>
      <Link to={"/contact"}>Contact</Link>
      <Link to={"/login"}>Login</Link>
      <Link to={"/user"}>User</Link>
      */}

      {/* {Method:2 using map + Link} */}
      {/* {Links.map(({ path, title }) => (
        <Link key={path} to={path} style={{ textDecoration: "none", margin: "0 10px" }}>
          {title}
        </Link>
      ))} */}

      {/* {Method:3 using map + NavLink (Active/Inactive style)} */}
      {Links.map(({ path, title }) => (
        <NavLink
          key={path}
          to={path}
          style={({ isActive }) => (isActive ? ActiveStyle : InActiveStyle)}
        >
          {title}
        </NavLink>
      ))}
    </div>
  );
}
