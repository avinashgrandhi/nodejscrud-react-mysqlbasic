import axios from "axios";
import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Welcome = () => {




  return (
    <div>
    <h1>Welcome to Avinash Book Store</h1>
    Please click here to naviagte to books page 
    <Link to ="/books">
    <button>
        Go to Books</button></Link>
    </div>
  )
};

export default Welcome;