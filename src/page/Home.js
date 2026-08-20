import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";

const Home = () => {
  return (
    <div className="w-full min-h-screen overflow-x-hidden">
      <main className="w-full">
        <Hero />
      </main>
    </div>
  );
};

export default Home;
