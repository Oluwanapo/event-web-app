import axios from "axios";

// Replace this with the real endpoint they gave you
const BASE_URL = "https://my-json-server.typicode.com/Code-Pop/Touring-Vue-Router/events"; 

// Fetch all events
export const fetchEvents = async () => {
  const response = await axios.get(BASE_URL);
  return response.data;
};

// Fetch a single event by ID
export const fetchEventById = async (id: string | number) => {
  const response = await axios.get(`${BASE_URL}/${id}`);
  return response.data;
};
