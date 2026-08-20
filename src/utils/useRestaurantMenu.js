import { useEffect, useState } from "react";

const useRestaurantMenu = () => {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    try {
      const response = await fetch("https://dummyjson.com/recipes");

      const json = await response.json();

      console.log(json);

      setRecipes(json.recipes);
    } catch (error) {
      console.error("Failed to fetch recipes:", error);
    }
  };
  return recipes;
};

export default useRestaurantMenu;
