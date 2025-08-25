"use client";
import axios from "axios";
import React, { useEffect } from "react";

const Admin = () => {
  useEffect(() => {
    axios
      .get(
        "https://api.casinoscores.com/svc-evolution-game-events/api/sweetbonanza?page=1&size=19&sort=data.settledAt,desc&duration=1&wheelResults=1,2,5,Bubble%20Surprise,Candy%20Drop,Sweet%20Spins&isSugarbomb=true,false"
      )
      .then((response) => {
        console.log(response);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);
  return <div>Admin page</div>;
};

export default Admin;
