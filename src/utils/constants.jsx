export const LOGO_URL =
  "https://www.logodesign.net/logo/smoking-burger-with-lettuce-3624ld.png";
export const CDN_URL = "https://media-assets.swiggy.com/swiggy/image/upload/";
export const CORSPROXY = "https://api.cors.lol/?";

// if this url doesn't work please go to the Swiggy Page and Use the latest api
export const SWIGGYAPI =
  "https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.38430&lng=78.45830&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING";

// Please update the format based on the updated URl
export const getRestaurants = (data) => {
  return data?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle
    ?.restaurants;
};
