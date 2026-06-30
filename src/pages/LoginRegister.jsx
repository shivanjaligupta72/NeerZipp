import React, { useState } from "react";
import NeerZippLogo from "../assets/NeerZippLogo.png";
import { registerUser, loginUser } from "../services/userService";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
function LoginRegister() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [registerData, setRegisterData] = useState({
    name: "",
    mobile: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  //login

  const handleLogin = async () => {
    try {
      const res = await loginUser(loginData);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert(res.data.message);

      navigate("/");

      setLoginData({
        email: "",
        password: "",
      });

      // navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Login Failed");
    }
  };

  // register

  const handleRegister = async () => {
    if (registerData.password !== registerData.confirmPassword) {
      alert("Password and Confirm Password do not match");
      return;
    }

    try {
      const res = await registerUser({
        name: registerData.name,
        mobile: registerData.mobile,
        email: registerData.email,
        password: registerData.password,
      });

      alert(res.data.message);

      setRegisterData({
        name: "",
        mobile: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      setIsLogin(true);
    } catch (error) {
      alert(error.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div
      className="container-fluid"
      style={{
        backgroundColor: "#f5f7fb",
      }}
    >
      <div className="row">
        <div
          className="col-lg-4 d-flex flex-column justify-content-center align-items-center text-white"
          style={{
            backgroundColor: "#0F2D52",
            padding: "28px",
          }}
        >
          <img
            src={NeerZippLogo}
            alt="Logo"
            style={{ width: "220px" }}
            className="mb-3"
          />

          <p className="text-info fs-5">Pure Water. Pure Life.</p>

          <hr className="w-75 text-light" />

          <p
            className="text-center mt-4"
            style={{
              color: "#cbd5e1",
              lineHeight: "1.8",
              fontSize: "18px",
            }}
          >
            Pure Water. Pure Life. Delivering safe, healthy and eco-friendly
            water cans right to your doorstep.
          </p>

          <div className="mt-5">
            <p>💧 100% Safe</p>
            <p>🚚 Fast Delivery</p>
            <p>🌱 Eco Friendly</p>
          </div>
        </div>

        <div className="col-lg-8 d-flex justify-content-center align-items-center">
          <div
            className="card shadow-lg border-0 p-5"
            style={{
              width: "500px",
              borderRadius: "20px",
            }}
          >
            <div className="d-flex gap-3 mb-4">
              <button
                className={`btn w-50 ${
                  isLogin ? "btn-primary" : "btn-outline-primary"
                }`}
                onClick={() => setIsLogin(true)}
              >
                Login
              </button>

              <button
                className={`btn w-50 ${
                  !isLogin ? "btn-primary" : "btn-outline-primary"
                }`}
                onClick={() => setIsLogin(false)}
              >
                Register
              </button>
            </div>
            {isLogin ? (
              <>
                <div className="mb-3 text-start">
                  <label className="form-label">Email Address</label>

                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter Email"
                    value={loginData.email}
                    onChange={(e) =>
                      setLoginData({
                        ...loginData,
                        email: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="mb-3 text-start">
                  <label className="form-label">Password</label>

                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter Password"
                    value={loginData.password}
                    onChange={(e) =>
                      setLoginData({
                        ...loginData,
                        password: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="text-end mb-4">
                  <a href="/" className="text-decoration-none">
                    Forgot Password?
                  </a>
                </div>

                <button
                  className="btn btn-primary w-100 py-2"
                  onClick={handleLogin}
                >
                  Login to NeerZipp
                </button>
              </>
            ) : (
              <>
                {/* Register Form */}

                <div className="mb-3 text-start">
                  <label className="form-label">Full Name</label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Full Name"
                    value={registerData.name}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        name: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="mb-3 text-start">
                  <label className="form-label">Mobile Number</label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Mobile Number"
                    value={registerData.mobile}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        mobile: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="mb-3 text-start">
                  <label className="form-label">Email Address</label>

                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter Email"
                    value={registerData.email}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        email: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="mb-3 text-start">
                  <label className="form-label">Password</label>

                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter Password"
                    value={registerData.password}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        password: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="mb-3 text-start">
                  <label className="form-label">Confirm Password</label>

                  <input
                    type="password"
                    className="form-control"
                    placeholder="Confirm Password"
                    value={registerData.confirmPassword}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        confirmPassword: e.target.value,
                      })
                    }
                  />
                </div>

                <button
                  className="btn btn-success w-100 py-2"
                  onClick={handleRegister}
                >
                  Create Account
                </button>
              </>
            )}

            <div className="text-center mt-4">
              {isLogin ? (
                <>
                  Don't have an account?{" "}
                  <span
                    className="text-primary"
                    style={{ cursor: "pointer" }}
                    onClick={() => setIsLogin(false)}
                  >
                    Register
                  </span>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <span
                    className="text-primary"
                    style={{ cursor: "pointer" }}
                    onClick={() => setIsLogin(true)}
                  >
                    Login
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginRegister;
