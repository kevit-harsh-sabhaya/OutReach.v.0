// Replace these values with the exact endpoints and query parameters from your API documentation.
export const API_CONFIG = {
  BASE_URL: "http://localhost:2468",
  ENDPOINTS: {
    login: "/login",
    logout: "/logout",
    contacts: "/contacts"
  },
  PAGINATION: {
    pageParam: "page",
    limitParam: "limit",
    sortByParam: "sortBy",
    sortOrderParam: "sortOrder",
    defaultLimit: 10,
    defaultSortBy: "name",
    defaultSortOrder: "asc"
  }
};
