import RestaurantCard from "./Restuarant";
import restaurantList from "../utils/restuarantData";
import { useEffect, useState } from "react";
import { SWIGGYAPI, getRestaurants, CORSPROXY } from "../utils/constants";
import Shimmer from "./Shimmer";

const Body = () => {
  const [listOfRestuarants, setlistOfRestuarants] = useState([]);
  const [filteredRestuarant, setFilteredRestuarant] = useState([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    console.log("useEffect");
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(SWIGGYAPI);
    const json = await data.json();
    const result = getRestaurants(json);
    console.log("", result);
    setlistOfRestuarants(result);
    setFilteredRestuarant(result);
  };
  return listOfRestuarants.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="filter">
        <div className="search">
          <input
            type="text"
            className="search-box"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
            }}
          />
          <button
            className="search-filter"
            onClick={() => {
              // const filtereListOfRestuarants = listOfRestuarants.filter(
              //   (res) => {
              //     console.log(" res.info.name:::", res.info.name);
              //     console.log("searchText:::", searchText);
              //     return res.info.name
              //       .toLowerCase()
              //       .includes(searchText.toLowerCase());
              //   }
              // );
              const filtereListOfRestuarants = listOfRestuarants.filter((res) =>
                res.info.name.toLowerCase().includes(searchText.toLowerCase())
              );

              console.log(
                "filtereListOfRestuarants:::",
                filtereListOfRestuarants
              );
              setFilteredRestuarant(filtereListOfRestuarants);
            }}
          >
            Search
          </button>
        </div>
        <button
          className="filter-btn"
          onClick={() => {
            const filtereList = listOfRestuarants.filter((res) => {
              console.log("res;;;", res);
              console.log("res.info.avgRating;;;", res.info.avgRating);
              return res.info.avgRating > 4;
            });
            // console.log("filtereList;;;", filtereList.length);
            setFilteredRestuarant(filtereList);
          }}
        >
          Top Rated Restuarants
        </button>
      </div>
      <div className="res-container">
        {filteredRestuarant.map((restuarant) => (
          <RestaurantCard
            key={restuarant.info.id}
            restaurantData={restuarant}
          />
        ))}
      </div>
    </div>
  );
};
export default Body;
