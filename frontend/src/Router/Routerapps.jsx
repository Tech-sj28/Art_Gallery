import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Navbar from "../components/Navbar";
import ContactUs from "../components/Contactus";
import Register from "../pages/artistpages/Register";
import AdminLogin from "../pages/Adminlogin";
import Artistcategory from "../components/Artistcategory";
import RegisterUser from "../pages/RgeisterUser";
import UserLogin from "../pages/UserLogin";
import AddArtwork from "../pages/AddArtwork";
import ArtistLogin from "../pages/ArtistLogin";
import AdminViewArts from "../pages/AdminViewArts";
 
import ArtAuction from "../pages/ArtAuction";
import Allbidwinhistory from "../pages/Allbidwinhistory";
import ArtistSales from "../pages/ArtistSales";
import UserWinnings from "../pages/UserWinnings";
import { useState } from "react";
import Logout from "../components/Logout";
import AdminPublishGallery from "../pages/AdminPublishGallery";
import Gallery from "../pages/Gallery";
import Usertoartistfeeback from "../pages/Usertoartistfeeback";
import ArtistFeedback from "../pages/ArtistFeedback";
import UserFeedbackReplies from "../pages/UserFeedbackReplies";
import UsersFeedback from "../pages/UsersFeedback";
import Checkout from "../pages/Checkout";
import PreviewOrder from "../pages/PreviewOrder";
import OnlinePayment from "../pages/OnlinePayment";
import MyArtworks from "../pages/MyArtworks";
import EditArtwork from "../pages/EditArtwork";
import MyOrders from "../pages/MyOrders";
function Routerapps() {

  let [role,setrole]=useState(localStorage.getItem("role"))
  const updaterole = (role) => {
      setrole(role)
      if(role){
          localStorage.setItem("role",role)
      }
      else {
          localStorage.removeItem("role")
      }
  }
  console.log(role)
  return (
    <div>
          <Router>
              <Navbar role={ role}/> 
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contactus" element={<ContactUs />} />
          <Route path="/artistregsiter" element={<Register />} />
          <Route path="/adminlogin" element={<AdminLogin updaterole={updaterole}   />} />
          <Route path="/artistcategory" element={<Artistcategory />} />
          <Route path="/registerUser" element={<RegisterUser />} />
          <Route path="/UserLogin" element={<UserLogin  updaterole={updaterole} />} />
          <Route path="/AddArtwork" element={<AddArtwork />} />
          <Route path="/ArtistLogin" element={<ArtistLogin updaterole={updaterole}  />} />
          <Route path="/AdminViewArts" element={<AdminViewArts />} />
    
          <Route path="/UserAuction" element={<ArtAuction />} />
          <Route path="/Allbidwinhistory" element={<Allbidwinhistory />} />
          <Route path="/ArtistSales" element={<ArtistSales />} />
          <Route path="/UserWinnings" element={<UserWinnings />} />
          <Route path="/Logout" element={<Logout updaterole={updaterole} />} />
          <Route path="/AdminPublishGallery" element={<AdminPublishGallery />} />
          <Route path="/Gallery" element={<Gallery />} />
          <Route path="/Usertoartistfeeback" element={<Usertoartistfeeback />} />
          <Route path="/ArtistFeedback" element={<ArtistFeedback />} />
          <Route path="/UserFeedbackReplies" element={<UserFeedbackReplies />} />
          <Route path="/UsersFeedback" element={<UsersFeedback />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/preview-order" element={<PreviewOrder />} />
          <Route path="/online-payment" element={<OnlinePayment />} />
          <Route path="/MyArtworks" element={<MyArtworks />} />
          <Route path="/edit-artwork/:id" element={<EditArtwork />} />
          <Route path="/Myorders" element={<MyOrders />} />
        </Routes>
      </Router>
    </div>
  );
}

export default Routerapps;
