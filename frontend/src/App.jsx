import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Featured from "./pages/Featured";
import NewSeasion from "./pages/NewSeasion";
import Collections from "./pages/Collections";
import Collective from "./pages/Collective";
import NewArrivals from "./pages/NewArrivals";

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      {/* <Featured />
      <NewSeasion /> */}
      <Collections />
      <Collective />
      <NewArrivals />
    </>
  );
};

export default App;
