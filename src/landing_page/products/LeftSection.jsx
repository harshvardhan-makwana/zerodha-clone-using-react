import React from "react";

export default function LeftSection({
  imageUrl,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6">
          <img src={imageUrl} />
        </div>
        <div className="col-6 mt-5 p-5">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div>
            <a href={tryDemo}>tryDemo</a>
            <a href={learnMore} style={{ marginLeft: "50px" }}>
              learnMore
            </a>
          </div>
          <div className="mt-3">
            <a href={googlePlay}>
              <img src="media\images\google-play-badge.svg" alt="" />
            </a>
            <a href={appStore} style={{ marginLeft: "50px" }}>
              <img src="media\images\appstore-badge.svg" alt="" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
