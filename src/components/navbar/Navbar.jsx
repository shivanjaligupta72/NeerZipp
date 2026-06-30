import { useState, useEffect } from "react";
import NeerZippLogo from "../../assets/NeerZippLogo.png";
import "./navbar.css";
import { Link, useNavigate, NavLink } from "react-router-dom";
import { getCart } from "../../services/cartService";
function Navbar() {
  const [cartCount, setCartCount] = useState(0);
  useEffect(() => {
    fetchCartCount();
  }, []);

  const fetchCartCount = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) return;

      const res = await getCart(user._id);

      setCartCount(res.data.cart.length);
    } catch (error) {
      console.log(error);
    }
  };
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/loginRegister");
  };

  return (
    <>
      <nav className="navbar bg-white shadow-sm py-3">
        <div className="container-fluid d-flex align-items-center">
          <img
            src={NeerZippLogo}
            alt="Logo"
            width="140"
            className="navbar-logo"
          />

          <div className="search-box ms-4">
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0 rounded-start-pill">
                <i className="bi bi-search text-dark"></i>
              </span>

              <input
                type="text"
                className="form-control border-start-0"
                placeholder="Search for water cans..."
              />

              <button
                className="btn text-white"
                style={{
                  backgroundColor: "#0F2D52",
                  borderRadius: "10px",
                }}
              >
                Search
              </button>
            </div>
          </div>

          {/* Right Side */}
          <div className="d-flex align-items-center gap-4 ms-auto">
            {/* Location */}
            <span className="d-flex align-items-center gap-1">
              <i
                className="bi bi-geo-alt-fill"
                style={{ color: "#0F2D52", fontSize: "20px" }}
              ></i>

              <span>Indore</span>
            </span>

            {/* Cart */}
            <span className="d-flex align-items-center gap-1">
              <i
                className="bi bi-cart-fill fs-5"
                style={{ color: "#0F2D52" }}
              ></i>

              <Link to="/cart" className="text-decoration-none text-dark">
                Cart({cartCount})
              </Link>
            </span>

            {/* Login / User */}
            {user ? (
              <>
                <span className="d-flex align-items-center gap-2">
                  <i
                    className="bi bi-person-circle fs-4"
                    style={{ color: "#0F2D52" }}
                  ></i>

                  <Link
                    to="/profile"
                    className="text-decoration-none fw-bold text-primary"
                  >
                    {user.name}
                  </Link>
                </span>

                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            ) : (
              <span className="d-flex align-items-center gap-1">
                <i
                  className="bi bi-person-circle fs-5"
                  style={{ color: "#0F2D52" }}
                ></i>

                <Link
                  to="/loginRegister"
                  className="text-decoration-none text-dark"
                >
                  Login / Register
                </Link>
              </span>
            )}
          </div>
        </div>
      </nav>

      {/* Menu */}
      <nav className="navbar bg-white border-top border-bottom">
        <div className="container-fluid menu-bar d-flex justify-content-center gap-5 py-3">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `menu-item text-decoration-none ${
                isActive ? "text-primary fw-bold active-link" : "text-dark"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/products"
            className={({ isActive }) =>
              `menu-item text-decoration-none ${
                isActive ? "active-link" : "text-dark"
              }`
            }
          >
            All Products
          </NavLink>

          <NavLink
            to="/order"
            className={({ isActive }) =>
              `menu-item text-decoration-none ${
                isActive ? "active-link" : "text-dark"
              }`
            }
          >
            Order
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `menu-item text-decoration-none ${
                isActive ? "active-link" : "text-dark"
              }`
            }
          >
            Contact Us
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `menu-item text-decoration-none ${
                isActive ? "active-link" : "text-dark"
              }`
            }
          >
            About
          </NavLink>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
