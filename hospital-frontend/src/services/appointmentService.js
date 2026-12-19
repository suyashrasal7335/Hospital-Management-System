import axios from "axios";

const API_URL = "http://localhost:8080/api/appointments";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    Authorization: `Bearer ${token}`,
  };
};

export const getAllAppointments = () => {
  return axios.get(API_URL, {
    headers: getAuthHeaders(),
  });
};

export const addAppointment = (appointment) => {
  return axios.post(API_URL, appointment, {
    headers: getAuthHeaders(),
  });
};

export const updateAppointment = (id, appointment) => {
  return axios.put(`${API_URL}/${id}`, appointment, {
    headers: getAuthHeaders(),
  });
};

export const deleteAppointment = (id) => {
  return axios.delete(`${API_URL}/${id}`, {
    headers: getAuthHeaders(),
  });
};
