import React from "react";
import FoodAccordion from "./FoodAccordion";

const SingleFoods = ({data}) => {

  return (
    <div>
      <div className="accordion mt-2" id="accordionPanelsStayOpenExample">
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#panelsStayOpen-collapseOne"
              aria-expanded="true"
              aria-controls="panelsStayOpen-collapseOne"
            >
              {data.title} ({data.itemCards.length})
            </button>
          </h2>
          <div
            id="panelsStayOpen-collapseOne"
            className="accordion-collapse collapse show"
          >
            <div className="accordion-body">
              <div className="card-body mb-5">
                <FoodAccordion data={data?.itemCards} showEatBtn={true}/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleFoods;
