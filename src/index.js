import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
// import StarRating from "./StarRating";
// function Test() {
//   const [movieRating, setMovieRating] = useState(0);
//   return (
//     <div>
//       <StarRating color="blue" maxRating={10} onSetRating={setMovieRating} />
//       <p>this movie was rated {movieRating} star/stars </p>
//     </div>
//   );
// }
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
    {/* <StarRating maxRating={10} className="test" />
    <StarRating
      color="red"
      size={30}
      messages={["terible", "bad", "okay", "good", "amazing"]}
      // defaultRating={2}
    /> */}
    {/* <Test /> */}
  </React.StrictMode>
);
