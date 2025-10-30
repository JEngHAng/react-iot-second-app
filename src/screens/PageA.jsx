import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import img1 from "./../assets/img1.jpg";
import img2 from "./../assets/img2.jpg";

export default function PageA() {
  return(
    <div>
        <NavBar />
        <Header />
        PageA
        <br />
        <img style={{width:"100px"}} 
          src={img1} alt="wow" />
        <br />
        <img style={{width:"100px"}} 
          src={img2} alt="wow" />
        <Footer />
    </div>
  )
}
