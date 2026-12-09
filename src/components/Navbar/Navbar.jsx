
/* eslint-disable no-unused-vars */
import { useContext, useState, useRef, useEffect } from "react"
import { NavLink, useNavigate } from "react-router-dom"
import { userContext } from "../../context/userContext";
import { cartContext } from "../../context/cartContext";

export default function Navbar() {
  let { cartNumber } = useContext(cartContext)
  let navigate = useNavigate();
  let { isLogin, setLogin } = useContext(userContext)

  const [searchTerm, setSearchTerm] = useState('');
  const [searchHistory, setSearchHistory] = useState(
    JSON.parse(localStorage.getItem('searchHistory')) || []
  );
  const [showSuggestions, setShowSuggestions] = useState(false);

  const searchRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    }
  }, []);

  function handleSearch(e) {
    e.preventDefault();

    let value = searchTerm.trim();

    if (value === '') return;

    let updatedHistory = [
      value,
      ...searchHistory.filter(item => item.toLowerCase() !== value.toLowerCase())
    ].slice(0, 5);

    setSearchHistory(updatedHistory);
    localStorage.setItem('searchHistory', JSON.stringify(updatedHistory));

    setSearchTerm(value);
    setShowSuggestions(false);

    navigate(`/?search=${encodeURIComponent(value)}`);
  }

  function selectSearch(value) {
    setSearchTerm(value);
    setShowSuggestions(false);

    let updatedHistory = [
      value,
      ...searchHistory.filter(item => item.toLowerCase() !== value.toLowerCase())
    ].slice(0, 5);

    setSearchHistory(updatedHistory);
    localStorage.setItem('searchHistory', JSON.stringify(updatedHistory));

    navigate(`/?search=${encodeURIComponent(value)}`);
  }

  let filteredHistory = searchHistory.filter(item =>
    item.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function logOut() {
    localStorage.removeItem('userToken');
    setLogin(null);
    navigate('/login')
  }

  return (
    <nav className="bg-opacity-25 px-3 shadow-sm">
      <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center container">

        <ul className="d-flex flex-column flex-lg-row align-items-lg-center list-unstyled mb-0 py-3 gap-2">
          {isLogin ? (
            <>
              <li>
                <NavLink to={''} className="btn btn-primary border-1 border-opacity-25 text-white text-decoration-none">
                  Products
                </NavLink>
              </li>

              <li>
                <NavLink to={'brands'} className="btn btn-primary border border-light border-opacity-25 text-white text-decoration-none">
                  Brands
                </NavLink>
              </li>

              <li>
                <NavLink to={'allorders'} className="btn btn-primary border border-light border-opacity-25 text-white text-decoration-none">
                  Orders
                </NavLink>
              </li>

              <li>
                <NavLink to={'carts'} className="btn btn-primary border border-light border-opacity-25 text-white text-decoration-none position-relative">
                  Carts
                  <span className="text-dark badge bg-warning rounded-circle position-absolute top-0 start-100 translate-middle">
                    {cartNumber}
                  </span>
                </NavLink>
              </li>

              <li>
                <button onClick={logOut} className="btn btn-primary border border-light border-opacity-25 text-white">
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <NavLink to={'register'} className="btn btn-primary border border-light border-opacity-25 text-white text-decoration-none">
                  Register
                </NavLink>
              </li>

              <li>
                <NavLink to={'login'} className="btn btn-primary border border-light border-opacity-25 text-white text-decoration-none">
                  Login
                </NavLink>
              </li>
            </>
          )}
        </ul>

        {isLogin && (
          <form
            ref={searchRef}
            onSubmit={handleSearch}
            className="d-flex my-2 my-lg-0 position-relative"
            style={{ width: '350px', maxWidth: '100%' }}
          >
            <input
              type="text"
              className="form-control border border-2 border-primary shadow-sm"
              placeholder="Search products..."
              value={searchTerm}
              onFocus={() => setShowSuggestions(true)}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <button
              type="submit"
              className="btn btn-primary border border-2 border-light ms-2"
            >
              <i className="fas fa-search"></i>
            </button>

            {showSuggestions && filteredHistory.length > 0 && (
              <div className="position-absolute top-100 start-0 w-100 bg-white border border-2 border-primary rounded shadow mt-1 z-3">

                <p className="text-secondary small fw-bold px-3 pt-2 mb-1">
                  Recent Searches
                </p>

                {filteredHistory.map((item, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => selectSearch(item)}
                    className="btn btn-light w-100 text-start rounded-0 px-3"
                  >
                    <i className="fas fa-history text-secondary me-2"></i>
                    {item}
                  </button>
                ))}

              </div>
            )}
          </form>
        )}

        <div className="d-flex align-items-center pb-1 pb-lg-0 gap-3">
          <i className="fab fa-facebook text-primary fs-4"></i>
          <i className="fab fa-youtube text-info fs-4"></i>
          <i className="fab fa-instagram text-primary fs-4"></i>
        </div>

      </div>
    </nav>
  )
}
