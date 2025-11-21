import API from "./axiosInstance";

const path = "/admins";

const adminService = {
  list: () => API.get(path),
  get: (id) => API.get(`${path}/${id}`),
  create: (data) => API.post(path, data),
  update: (id, data) => API.put(`${path}/${id}`, data),
  remove: (id) => API.delete(`${path}/${id}`)
};

export default adminService;
