import React from "react";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import SingleFoods from "./SingleFoods";

const FoodMenus = () => {
  const [food, setFood] = useState([]);
  const [filterFood, setFilterFoods] = useState([]);
  const { foodConf } = useParams();
  const id = foodConf;

  useEffect(() => {
    fetchAPI();
  }, []);

  const fetchAPI = async () => {
    const api = await fetch(
      `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=20.00240&lng=73.79450&restaurantId=${id}&catalog_qa=undefined&submitAction=ENTER`
    );
    const jsonFormat = await api.json();
    setFood(jsonFormat.data.cards[0].card.card);
    setFood(
      jsonFormat.data.cards[4].groupedCard.cardGroupMap.REGULAR.cards[3].card
        .card
    );
    setFilterFoods(jsonFormat);
    // console.log(jsonFormat);
  };

  const accordiansData =
    filterFood?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.filter(
      (f) =>
        f?.card?.card?.["@type"] ===
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
    );
  // console.log(accordiansData);

  // const { items, title } = food;

  return (
    <div className="container">
      <div className="col-md-12 text-center">
        {/* <h1>{title}</h1> */}
        {accordiansData?.length > 0 &&
          accordiansData.map((c) => <SingleFoods key={c.card.card.title} data={c?.card?.card} />)}
      </div>
    </div>
  );
};

export default FoodMenus;
