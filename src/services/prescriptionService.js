import API from "./axiosInstance";

const path = "/prescriptions";

const prescriptionService = {
  list: () => API.get(path).then(res => res.data),
  get: (id) => API.get(`${path}/${id}`).then(res => res.data),
  
  // Updated method to match Spring backend: /prescriptions/doctor/{doctorId}/patient/{patientId}
  createDoctorPatient: (doctorId, patientId, data) =>
    API.post(`${path}/doctor/${doctorId}/patient/${patientId}`, data).then(res => res.data),
  
  update: (id, data) => API.put(`${path}/${id}`, data).then(res => res.data),
  remove: (id) => API.delete(`${path}/${id}`).then(res => res.data)
};

export default prescriptionService;
