import { useEffect, useState, useRef } from "react";
import { makeGETrequest } from "../../utils/api";
import { login, logout } from "../../redux/user/userSlice";
import { useDispatch, useSelector } from "react-redux";
import { isTokenExpired } from "../../utils/isTokenExpired";
import * as jwtDecode from "jwt-decode"; // Vite-compatible import
import { Link } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const dispatch = useDispatch();
  const userSelector = useSelector((state) => state.user);
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileDropdown, setProfileDropdown] = useState(false);
  const dropdownRef = useRef();

  useEffect(() => {
    if (localStorage.getItem("token")) {
      const checkIfLoggedIn = async () => {
        const res = await makeGETrequest(
          "http://localhost:5000/users/checkifloggedin",
          localStorage.getItem("token")
        );

        if (res.status === 200 && res.admin) {
          dispatch(
            login({
              username: "admin",
              admin: res.admin,
              tokenexpiration: jwtDecode.default(localStorage.getItem("token")).exp,
            })
          );
        }

        if (res.status === 200 && res.doctor) {
          dispatch(
            login({
              idnumber: res.idnumber,
              phone: res.phone,
              email: res.email,
              username: res.username,
              doctor: res.doctor,
              tokenexpiration: jwtDecode.default(localStorage.getItem("token")).exp,
            })
          );

          const dataUrl = `data:image/jpeg;base64,${res.image}`;
          localStorage.setItem("image", dataUrl);
        }
      };

      checkIfLoggedIn();
    }
  }, [dispatch, userSelector.username]);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function removeLocalStorageAndRedux() {
    localStorage.clear();
    dispatch(logout());
    setMenuOpen(false);
    setProfileDropdown(false);
  }

  function checkIfTokenExpired() {
    if (isTokenExpired(localStorage.getItem("token"))) {
      removeLocalStorageAndRedux();
    }
  }

  return (
    <header className="header">
      <nav className="navbar">
        <Link to="/" className="logo">
          <img src="/logo.svg" alt="logo" />
          <span>PMS</span>
        </Link>

        <div className={`nav-menu ${menuOpen ? "open" : ""}`}>
          <Link to="/" onClick={checkIfTokenExpired}>Home</Link>
          <Link to="/about" onClick={checkIfTokenExpired}>About</Link>
          <Link to="/searchpatient" onClick={checkIfTokenExpired}>Search</Link>

          {userSelector.username && (
            <div className="profile-dropdown" ref={dropdownRef}>
              <img
                src={localStorage.getItem("image") || "/default-profile.png"}
                alt="Profile"
                className="profile-pic"
                onClick={() => setProfileDropdown(!profileDropdown)}
              />
              {profileDropdown && (
                <div className="dropdown-menu">
                  <Link to="/profile" onClick={checkIfTokenExpired}>Profile</Link>
                  <button className="signout-btn" onClick={removeLocalStorageAndRedux}>
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          )}

          {!userSelector.username && (
            <Link to="/signin" className="signin-btn">Sign In</Link>
          )}
        </div>

        {/* Hamburger Menu */}
        <div
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>
    </header>
  );
};

export default Header;
