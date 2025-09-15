import { CDN_URL } from "../utils/constants";

const styleCard = {
  backgroundColor: "#f0f0f0",
};
const RestaurantCard = (props) => {
  const { restaurantData } = props;
  if (!restaurantData) return null;
  const { cloudinaryImageId, name, cuisines, avgRating, costForTwo } =
    restaurantData.info;

  return (
    <div className="res-card" style={styleCard}>
      <img
        className="res-logo"
        alt="res-logo"
        src={CDN_URL + cloudinaryImageId}
      />
      <h3>{name}</h3>
      <h4 className="cuisine">{cuisines.join(", ")}</h4>
      <h4>
        {avgRating}
        {avgRating ? <span>⭐</span> : ""}
      </h4>
      <h4>{costForTwo}</h4>
      <h4>{restaurantData.info.sla.slaString}</h4>
    </div>
  );
};
export default RestaurantCard;
