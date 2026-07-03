import api from "./api";

export const authService = {
  login: (email, password) =>
    api.post("auth/login/", { email, password }),
  register: (data) => api.post("auth/register/", data),
  refresh: (refreshToken) =>
    api.post("auth/refresh/", { refresh: refreshToken }),
  logout: (refreshToken) =>
    api.post("auth/logout/", { refresh: refreshToken }),
  me: () => api.get("auth/me/"),
};

export const productService = {
  getAll: (params = {}) => api.get("products/", { params }),
  getById: (id) => api.get(`products/${id}/`),
  getCategories: () => api.get("products/categories/"),
};

export const cartService = {
  get: () => api.get("orders/cart/"),
  add: (productId, quantity = 1) =>
    api.post("orders/cart/", { product: productId, quantity }),
  update: (itemId, quantity) =>
    api.patch("orders/cart/", { item_id: itemId, quantity }),
  remove: (itemId) => api.delete(`orders/cart/remove/${itemId}/`),
};

export const orderService = {
  place: () => api.post("orders/place/"),
  getMyOrders: () => api.get("orders/my/"),
  getById: (id) => api.get(`orders/${id}/`),
};

export const communityService = {
  getPosts: () => api.get("community/posts/"),
  createPost: (data) => {
    const formData = new FormData();
    Object.keys(data).forEach((key) => {
      if (data[key] !== undefined && data[key] !== null && data[key] !== "") {
        formData.append(key, data[key]);
      }
    });
    return api.post("community/posts/", formData);
  },
  likePost: (postId) => api.post(`community/like/${postId}/`),
  commentOnPost: (postId, text) =>
    api.post(`community/comment/${postId}/`, { text }),
};

export const recipeService = {
  getAll: () => api.get("recipes/"),
  getById: (id) => api.get(`recipes/${id}/`),
  create: (data) => api.post("recipes/create/", data),
};

export const aiService = {
  generateRecipe: (prompt) => api.post("ai/generate/", { prompt }),
  getCookingSteps: (recipe) => api.post("ai/cooking-steps/", { recipe }),
};

export const mediaUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  const base =
    import.meta.env.VITE_MEDIA_BASE_URL || "http://127.0.0.1:8000";
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
};

export const extractApiError = (err) => {
  const data = err.response?.data;
  if (!data) return err.message || "Something went wrong";
  if (typeof data === "string") return data;
  if (data.detail) return data.detail;
  if (data.error) return data.error;
  const firstKey = Object.keys(data)[0];
  const value = data[firstKey];
  if (Array.isArray(value)) return value[0];
  if (typeof value === "string") return value;
  return "Something went wrong";
};
