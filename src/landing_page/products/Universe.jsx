import React from "react";

export default function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1>The Zerodha Universe</h1>
        <p className="mt-3 mb-5">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
        <div className="col-4">
          <img
            src="media\images\zerodhafundhouse.png"
            style={{ maxWidth: "100%", height: "55px" }}
          />
          <p style={{ fontSize: "13px", marginTop: "10px" }}>
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
        <div className="col-4">
          <img
            src="media\images\sensibull-logo.svg"
            style={{ maxWidth: "100%", height: "40px" }}
          />
          <p style={{ fontSize: "13px", marginTop: "25px"}}>
            Options trading platform that lets you create strategies, analyze
            positions, and examine data points like open interest, FII/DII, and
            more.
          </p>
        </div>
        <div className="col-4">
          <img
            src="media\images\tijori.svg"
            style={{ maxWidth: "100%", height: "40px" }}
          />
          <p style={{ fontSize: "13px", marginTop: "25px" }}>
            Investment research platform that offers detailed insights on
            stocks, sectors, supply chains, and more.
          </p>
        </div>{" "}
        <div className="col-4 mt-5">
          <img
            src="media\images\streak-logo.png"
            style={{ maxWidth: "100%", height: "55px" }}
          />
          <p style={{ fontSize: "13px", marginTop: "10px" }}>
            Systematic trading platform that allows you to create and backtest
            strategies without coding.
          </p>
        </div>
        <div className="col-4 mt-5">
          <img
            src="media\images\smallcase-logo.png"
            style={{ maxWidth: "100%", height: "55px" }}
          />
          <p style={{ fontSize: "13px", marginTop: "10px" }}>
            Thematic investing platform that helps you invest in diversified
            baskets of stocks on ETFs.
          </p>
        </div>
        <div className="col-4 mt-5">
          <img
            src="media\images\ditto-logo.png"
            style={{ maxWidth: "100%", height: "40px" }}
          />
          <p style={{ fontSize: "13px", marginTop: "25px" }}>
            Personalized advice on life and health insurance. No spam and no
            mis-selling.
          </p>
        </div>
        <button
          className="p-2 btn btn-primary fs-5 mt-3"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Signup Now
        </button>
      </div>
    </div>
  );
}
