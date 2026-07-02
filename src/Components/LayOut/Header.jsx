"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useTheme } from "../Context/ThemeContext";

const Header = () => {
  const [searchValue, setSearchValue] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const changeinput = (e) => {
    setSearchValue(e.target.value);
  };

  const submitHandler = (e) => {
    e.preventDefault();
    if (searchValue.trim()) {
      router.push(`/?title=${encodeURIComponent(searchValue.trim())}`);
    } else {
      router.push("/");
    }
    setIsOpen(false);
  };
  let { theme, setTheme, changeTheme } = useTheme();
  return (
    <nav className={`navbar bg-${theme} border-bottom pb-4`}>
      <div className="container-fluid">
        <Link
          href="/"
          className={`navbar-brand ${theme === "light" ? "text-black" : "text-white"}`}
        >
          🎬 MovieHub
        </Link>
        <button
          className="navbar-toggler d-lg-none bg-white"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        {/** سایز کوچیک */}
        <div
          className={`d-lg-none collapse navbar-collapse ${isOpen ? "show" : ""}`}
        >
          <div className="d-flex flex-column gap-2 mt-2">
            <form
              className="d-flex gap-2 flex-grow-1 col-8 col-sm-6 mx-auto"
              onSubmit={submitHandler}
            >
              <input
                className={`form-control ${theme === "light" ? "border-secondary" : "border-white"}`}
                type="text"
                placeholder="Search"
                value={searchValue}
                onChange={changeinput}
              />
              <button className="btn btn-primary" type="submit">
                Search
              </button>
            </form>
            <select
              className="rounded p-2 bg-white text-dark col-3 mt-2 mx-auto"
              onChange={(e) => changeTheme(e.target.value)}
              value={theme === "dark" ? "Dark" : "Light"}
            >
              <option value="Light">Light</option>
              <option value="Dark">Dark</option>
            </select>
            <ul className="navbar-nav gap-2 col-5 col-sm-4 col-md-3 my-2 mx-auto">
              <li
                className={`nav-item bg-light rounded p-1 border ${theme === "light" ? "border-secondary" : "border-white"}`}
              >
                <Link
                  href="/filter-movie"
                  className="nav-link rounded text-dark text-center"
                >
                  Filter your Movies
                </Link>
              </li>
              <li
                className={`nav-item bg-light rounded p-1 border ${theme === "light" ? "border-secondary" : "border-white"}`}
              >
                <Link
                  href="/favourites"
                  className="nav-link rounded text-dark text-center"
                >
                  Favourites
                </Link>
              </li>
              <li
                className={`nav-item bg-light rounded p-1 border ${theme === "light" ? "border-secondary" : "border-white"}`}
              >
                <Link
                  href="/"
                  className="nav-link rounded text-dark text-center"
                >
                  Home
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/**سایز بزرگ */}
        <div className="d-none d-lg-flex w-100 justify-content-between align-items-center gap-2">
          <form className="d-flex gap-2" onSubmit={submitHandler}>
            <input
              className="form-control"
              type="text"
              placeholder="Search"
              value={searchValue}
              onChange={changeinput}
            />
            <button className="btn btn-primary" type="submit">
              Search
            </button>
            <select
              className="form-select w-auto"
              onChange={(e) => changeTheme(e.target.value)}
              value={theme === "dark" ? "Dark" : "Light"}
            >
              <option value="Light">Light</option>
              <option value="Dark">Dark</option>
            </select>
          </form>

          <ul className="navbar-nav flex-row gap-3">
            <li
              className={`nav-item bg-light rounded p-2 border ${theme === "light" ? "border-secondary" : "border-white"}`}
            >
              <Link href="/filter-movie" className="nav-link rounded text-dark">
                Filter your Movies
              </Link>
            </li>
            <li
              className={`nav-item bg-light rounded p-2 border ${theme === "light" ? "border-secondary" : "border-white"}`}
            >
              <Link href="/favourites" className="nav-link rounded text-dark">
                Favourites
              </Link>
            </li>
            <li
              className={`nav-item bg-light rounded p-2 border ${theme === "light" ? "border-secondary" : "border-white"}`}
            >
              <Link href="/" className="nav-link rounded text-dark">
                Home
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
