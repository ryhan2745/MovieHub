"use client";
import React, { useContext, useState } from "react";
import useLocalStorage from "../Hooks/useLocalStorage";
let FavContext = React.createContext();
export default function FavProvider({ children }) {
  let [favourites, setFavourites] = useLocalStorage("favourites", []);
  let toggleFav = (movieid) => {
    if (favourites.includes(movieid)) {
      let newfavList = favourites.filter((id) => id !== movieid);
      setFavourites(newfavList);
    } else {
      setFavourites([...favourites, movieid]);
    }
  };
  return (
    <FavContext.Provider value={{ favourites, toggleFav }}>
      {children}
    </FavContext.Provider>
  );
}
export let useFavourites = () => useContext(FavContext);
