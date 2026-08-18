import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getRuns = async () => {
  const response = await API.get("/runs");
  return response.data;
};

export const getRun = async (runId) => {
  const response = await API.get(`/runs/${runId}`);
  return response.data;
};

export const runAgent = async (message) => {
  const response = await API.post("/agent/run", {
    message,
  });

  return response.data;
};