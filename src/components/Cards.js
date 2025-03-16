import { SWIGGY_IMG } from "../utilities/constants";

const Cards = (props) => {
  const { data } = props;

  const { name, cloudinaryImageId, locality, avgRating } = data.info;
  // const { link } = data.cta;

  return (
    <div className="card my-3" style={{ width: "18rem" }}>
      <div className="card-img">
        <img
          src={SWIGGY_IMG + cloudinaryImageId}
          className="card-img-top"
          alt="img"
          loading="lazy"
        />
      </div>
      <div className="card-body border-1">
        <h4 className="card-title">{name.slice(0, 16) + "..."}</h4>
        <p className="card-text">📌 {locality}</p>
        <p className="card-text">⭐ {avgRating}</p>
        <p className="card-text">
          Cuisines : {data.info.cuisines.slice(0, 1) + ", ..."}
        </p>
      </div>
    </div>
  );
};

export const withReview = (Cards) => {
  return (props) => {
    const { data } = props;
    const { totalRatingsString } = data.info;
    return (
      <>
        <div className="container">
          <label className="rating-label" htmlFor="reviews">
            review: {totalRatingsString}
          </label>
            <Cards {...props} />
        </div>
      </>
    );
  };
};

export default Cards;
