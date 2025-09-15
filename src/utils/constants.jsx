export const LOGO_URL =
  "https://www.logodesign.net/logo/smoking-burger-with-lettuce-3624ld.png";
export const CDN_URL = "https://media-assets.swiggy.com/swiggy/image/upload/";
export const CORSPROXY = "https://api.cors.lol/?";
export const SWIGGYAPI =
  "https://www.swiggy.com/dapi/restaurants/list/v5?lat=21.99740&lng=79.00110&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING";
export const getRestaurants = (data) => {
  return data?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle
    ?.restaurants;
};
