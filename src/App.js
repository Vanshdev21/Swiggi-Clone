import React, { lazy, Suspense } from "react";
import Home from "./page/Home";
import About from "./page/About";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Contact from "./page/Contact";
import Error from "./page/Error";

const RestaurantMenu = lazy(() => import("./page/RestaurantMenu"));

const App = () => {
  return (
    <div>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/restaurants/:name"
          element={
            <Suspense fallback={<h1>Loading....</h1>}>
              <RestaurantMenu />
            </Suspense>
          }
        />

        <Route path="*" element={<Error />} />
      </Routes>
    </div>
  );
};

export default App;
