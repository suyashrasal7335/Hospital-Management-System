import axios from "axios";

const API_URL = "http://localhost:8080/api/doctors";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    Authorization: `Bearer ${token}`,
  };
};

export const getAllDoctors = () => {
  return axios.get(API_URL, {
    headers: getAuthHeaders(),
  });
};

export const addDoctor = (doctor) => {
  return axios.post(API_URL, doctor, {
    headers: getAuthHeaders(),
  });
};

export const updateDoctor = (id, doctor) => {
  return axios.put(`${API_URL}/${id}`, doctor, {
    headers: getAuthHeaders(),
  });
};

export const deleteDoctor = (id) => {
  return axios.delete(`${API_URL}/${id}`, {
    headers: getAuthHeaders(),
  });
};
