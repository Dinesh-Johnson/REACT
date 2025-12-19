import React from "react";
import ReactDOM from "react-dom/client";


function Title() {
    return (
        <div>
    <h1> X workz</h1>
            <p>Socail Medias</p>
            </div>)
}



const Heading = () => {
    return (
        <div>
            <Title />
        <div>
    <h1>Social Media Links</h1>
    <h2>Click Below</h2>

    <div>
      <a href="https://www.instagram.com" target="_blank">
        Instagram
      </a>
      <br />

      <a href="https://www.facebook.com" target="_blank">
        Facebook
      </a>
      <br />

      <a href="https://www.linkedin.com" target="_blank">
        LinkedIn
      </a>
      <br />

      <img
        src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png"
        alt="Instagram Logo"
        width="150"
        height="150"
      />
    </div>
  </div>
  </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Heading />);
