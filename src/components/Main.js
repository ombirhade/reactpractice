import Cards, { withReview } from "./Cards";
import Skeleton from "./Skeleton";
import { Link } from "react-router-dom";
import useNetworkStatus from "../utilities/useNetworkStatus";
import useFoodData from "../utilities/useFoodData";

const Main = () => {
  const { foods, filterFoods, searchText, setSearchText, setFilterFoods } =
    useFoodData();
  // const { user } = useContext(UserContext);

  const status = useNetworkStatus();
  const WithRatingCard = withReview(Cards);

  if (status === false)
    return (
      <div className="container my-5">
        <h4 className="text-danger">
          Opps your connection was offline!{" "}
          <strong>Please check your network...</strong>
        </h4>
      </div>
    );

  return (
    <div className="container">
      <div className="mt-3">
        <div className="container mt-5">
          <div className="row">
            <div className="col-md-8 offset-md-2 d-flex">
              <input
                id="searchbar"
                type="text"
                value={searchText}
                className="search-bar"
                placeholder="Search for Foods."
                onChange={(e) => {
                  setSearchText(e.target.value);
                }}
              />
              <button
                onClick={() => {
                  const FilteredData = foods.filter((data) =>
                    data.info.name
                      .toLowerCase()
                      .includes(searchText.toLowerCase())
                  );
                  setFilterFoods(FilteredData);
                }}
                className="btn-outline-dark search-btn"
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-6 col-md-2"> </div>
        <div className="col-6 col-md-8 text-center my-3">
          <button
            type="button"
            className="mx-3 btn btn-outline-dark rounded-0"
            onClick={() => {
              const filtedFoodsList = foods.filter(
                (highRate) => highRate.info.avgRating > 4.5
              );
              setFilterFoods(filtedFoodsList);
            }}
          >
            Top Rating
          </button>

          <button
            type="button"
            className="mx-3 btn btn-outline-dark rounded-0"
            onClick={() => {
              const LessRateFoods = foods.filter(
                (lowRate) => lowRate.info.avgRating < 4.5
              );
              setFilterFoods(LessRateFoods);
            }}
          >
            Less Rated
          </button>

          <button
            type="button"
            className="mx-3 btn btn-outline-dark rounded-0"
            onClick={() => {
              setFilterFoods(foods);
              setSearchText("");
            }}
          >
            Clear All
          </button>
        </div>
        <div className="col-6 col-md-2"> </div>
      </div>
      <div className="row">
        {foods.length === 0 ? (
          <Skeleton />
        ) : (
          filterFoods.map((data) => (
            <div key={data.info.id} className="col-md-4 mb-4">
              <Link
                className="text-decoration-none"
                key={data.info.id}
                to={"/foods/" + data.info.id}
              >
                {data.info.totalRatingsString ? (
                  <WithRatingCard data={data} />
                ) : (
                  <Cards data={data} />
                )}
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Main;
