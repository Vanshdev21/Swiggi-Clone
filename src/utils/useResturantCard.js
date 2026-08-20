import { useEffect, useState } from "react";

const useRestaurants = () => {
  const [allRes, setAllRes] = useState([]);

  const fetchData = async () => {
    try {
      const data = await fetch(
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9351929&lng=77.624480699999999&page_type=DESKTOP_WEB_LISTING",
      );

      const json = await data.json();

      const restaurants = json?.data?.cards?.flatMap((card) => {
        return card?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];
      });

      setAllRes(restaurants);
    } catch (error) {
      console.error("Failed to fetch restaurants:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return [allRes, setAllRes, fetchData];
};

export default useRestaurants;
