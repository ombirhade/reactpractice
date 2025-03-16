import { useState } from 'react'

const SearchBar = () => {
console.log("Re-rendered")
  const [ searchText , setSearchText ] = useState("");
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-8 offset-md-2 d-flex">
          <input
            type="text"
            value={searchText}
            className="search-bar"
            placeholder="Search for Foods."
            onChange={(e) => {setSearchText(e.target.value)}}
          />
          <button onClick={() => {console.log(searchText)}} className="btn-outline-dark search-btn">
            Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
