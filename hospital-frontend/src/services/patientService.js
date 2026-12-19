import axios from "axios";

const API_URL = "http://localhost:8080/api/patients";

// Get JWT token from localStorage
const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    Authorization: `Bearer ${token}`,
  };
};

export const getAllPatients = () => {
  return axios.get(API_URL, {
    headers: getAuthHeaders(),
  });
};

export const addPatient = (patient) => {
  return axios.post(API_URL, patient, {
    headers: getAuthHeaders(),
  });
};

export const updatePatient = (id, patient) => {
  return axios.put(`${API_URL}/${id}`, patient, {
    headers: getAuthHeaders(),
  });
};

export const deletePatient = (id) => {
  return axios.delete(`${API_URL}/${id}`, {
    headers: getAuthHeaders(),
  });
};
