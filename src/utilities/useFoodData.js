import { useState, useEffect } from "react";
import { MAIN_API_URL } from "./constants";

const useFoodData = () => {
  const [foods, setFoods] = useState([]);
  const [filterFoods, setFilterFoods] = useState();
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const apiData = await fetch(MAIN_API_URL);

    const jsonData = await apiData.json();
    setFoods(
      jsonData?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants
    );
    setFilterFoods(
      jsonData?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants
    );
  };
  return {
    foods,
    filterFoods,
    setFilterFoods,
    searchText,
    setSearchText
  };
};

export default useFoodData;
