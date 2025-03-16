import { Link } from "react-router-dom";
import { LOGO_URI } from "../utilities/constants";
import { useContext, useState } from "react";
import useNetworkStatus from "../utilities/useNetworkStatus";
import UserContext from "../utilities/UserContext";
import { useSelector } from "react-redux";
const Header = () => {
  const [btnState, setBtnState] = useState("Login");
  const status = useNetworkStatus();

  // This Second way to initilize context
  // const data = useContext(UserContext);

  // This Second way to initilize context
  const { user } = useContext(UserContext);

  const cartItems = useSelector((store) => store.cart.items);
  console.log(cartItems);

  return (
    <nav className="navbar sticky-top navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <img src={LOGO_URI} alt="logo" />
        <div
          className="collapse nav-data navbar-collapse text-center"
          id="navbarSupportedContent"
          style={{ justifyContent: "space-around" }}
        >
          <ul className="navbar-nav mb-2 mb-lg-0 d-flex justify-content-center">
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/Product">
                products
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/Contact-Us">
                contact us
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/Cart">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width={24}
                  height={24}
                  color={"#000000"}
                  fill={"none"}
                >
                  <path
                    d="M8 16H15.2632C19.7508 16 20.4333 13.1808 21.261 9.06908C21.4998 7.88311 21.6192 7.29013 21.3321 6.89507C21.045 6.5 20.4947 6.5 19.3941 6.5H6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M8 16L5.37873 3.51493C5.15615 2.62459 4.35618 2 3.43845 2H2.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M8.88 16H8.46857C7.10522 16 6 17.1513 6 18.5714C6 18.8081 6.1842 19 6.41143 19H17.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="10.5"
                    cy="20.5"
                    r="1.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="17.5"
                    cy="20.5"
                    r="1.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
                {cartItems.length}
              </Link>
            </li>
          </ul>
          <ul className="navbar-nav mb-2 mb-lg-0 d-flex justify-content-center">
            <li className="nav-item">
              <button
                onClick={() =>
                  btnState === "Login"
                    ? setBtnState("Logout")
                    : setBtnState("Login")
                }
                className="btn btn-outline-dark border-0"
              >
                {btnState}
              </button>
            </li>

            <li className="nav-item d-flex align-items-center mx-3">{user}</li>
            {status === true ? (
              <li className="badge bg-success text-white d-flex align-items-center mx-4 my-2">
                <span
                  className="rounded-circle bg-white"
                  style={{ width: "8px", height: "8px", marginRight: "4px" }}
                ></span>
                Connection Online
              </li>
            ) : (
              <li className="badge bg-danger text-white d-flex align-items-center">
                <span
                  className="rounded-circle bg-white"
                  style={{ width: "8px", height: "8px", marginRight: "4px" }}
                ></span>
                Connection Offline
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
