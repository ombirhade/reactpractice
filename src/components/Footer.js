import { FOOTER_URI } from "../utilities/constants";

const Footer = () => {
  return (
    <footer
      className="text-center text-black"
      style={{ backgroundColor: "#f8f9fa" , color: 'black' }}
    >
      <div className="container">
        <section className="mt-5">
          <div className="row text-center d-flex justify-content-center pt-5">
            <div className="col-md-2">
              <h6 className="text-uppercase font-weight-bold">
                <a href="/" className="text-dark">
                  About us
                </a>
              </h6>
            </div>

            <div className="col-md-2">
              <h6 className="text-uppercase font-weight-bold">
                <a href="/" className="text-dark">
                  Productsssssssssssssssssssssssssssssss
                </a>
              </h6>
            </div>

            <div className="col-md-2">
              <h6 className="text-uppercase font-weight-bold">
                <a href="/" className="text-dark">
                  Awards
                </a>
              </h6>
            </div>

            <div className="col-md-2">
              <h6 className="text-uppercase font-weight-bold">
                <a href="/" className="text-dark">
                  Help
                </a>
              </h6>
            </div>

            <div className="col-md-2">
              <h6 className="text-uppercase font-weight-bold">
                <a href="/" className="text-dark">
                  Contact
                </a>
              </h6>
            </div>
          </div>
        </section>

        <section className="text-center mb-2">
          <a href="" className="text-dark me-4">
            <i className="fab fa-facebook-f"></i>
          </a>
          <a href="" className="text-dark me-4">
            <i className="fab fa-twitter"></i>
          </a>
          <a href="" className="text-dark me-4">
            <i className="fab fa-google"></i>
          </a>
          <a href="" className="text-dark me-4">
            <i className="fab fa-instagram"></i>
          </a>
          <a href="" className="text-dark me-4">
            <i className="fab fa-linkedin"></i>
          </a>
          <a href="" className="text-dark me-4">
            <i className="fab fa-github"></i>
          </a>
        </section>
      </div>

      <div
        className="text-center p-3"
        style={{ backgroundColor: "rgba(0, 0, 0, 0.2)" }}
      >
        © 2020 Copyright:
        <a className="text-dark" href="https://mdbootstrap.com/">
          MDBootstrap.com
        </a>
      </div>
    </footer>
  );
};


export default Footer;