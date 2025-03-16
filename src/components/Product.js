import React from "react";
import useFoodData from "../utilities/useFoodData";
import Cards from "./Cards";
import Skeleton from "./Skeleton";
import { Link } from "react-router-dom";

const Product = () => {
  const { filterFoods , foods } = useFoodData();
  return (
    <div className="container">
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
                <Cards data={data} />
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Product;
