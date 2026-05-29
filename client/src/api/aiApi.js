import axios
from "axios";

const API_URL =
  "http://localhost:5000/api";

export async function
analyzeSituation(message) {

  const response =
    await axios.post(

      `${API_URL}/ai/analyze`,

      { message }

    );

  return response.data;
}