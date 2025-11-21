import API from "./axiosInstance";

const path = "/doctors";

const doctorService = {
  list: () => API.get(path).then(res => res.data),
  get: (id) => API.get(`${path}/${id}`).then(res => res.data),
  create: (data) => API.post(path, data).then(res => res.data),
  update: (id, data) => API.put(`${path}/${id}`, data).then(res => res.data),
  remove: (id) => API.delete(`${path}/${id}`).then(res => res.data),

  // optional alias
  getAll: () => API.get(path).then(res => res.data)
};

export default doctorService;
