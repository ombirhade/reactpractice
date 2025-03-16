import React from "react";
import { SWIGGY_IMG } from "../utilities/constants";
import { useDispatch } from "react-redux";
import { addItem } from "../utilities/cardSlice";

const FoodAccordion = ({ data, showEatBtn }) => {
  const dispatch = useDispatch();
  const handleDispatch = (item) => {
    dispatch(addItem(item));
  };
  // console.log(data);
  return (
    <div>
      <div className="row">
        <div className="col-md-12">
          {data?.map((item, index) => {
            const { name, description, price, defaultPrice, imageId } =
              item.card?.info;
            return (
              <div className="row accordian-row-body" key={index}>
                <div className="col-md-10 text-start mb-5">
                  <h6>{name}</h6>
                  <p>{description}</p>
                  <h5 className="text-success">
                    &#8377;
                    {price ? price / 100 : defaultPrice / 100}
                  </h5>
                </div>
                <div className="col-md-2 text-start mb-5">
                  {showEatBtn && (
                    <button
                      className="btn btn-dark buy-btn"
                      onClick={() => handleDispatch(item)}
                    >
                      Eat
                    </button>
                  )}
                  {imageId ? (
                    <img
                      src={`${SWIGGY_IMG}${imageId}`}
                      className="acco-image"
                      alt="Food Item"
                    />
                  ) : (
                    <img
                      src="https://cdn-icons-png.flaticon.com/128/3658/3658186.png"
                      className="acco-image"
                      alt="Food Item"
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FoodAccordion;
