import axios from "axios";

const api = axios.create({
  baseURL: "ec2-13-223-48-108.compute-1.amazonaws.com:8080/mood",
});


export const getPost = async () => {
  try {
    const result = await api.get('/getDecision');
    return result.data; // 🔥 return only data
  } catch (error) {
    console.log(error);
    return {};
  }
};


export const createPost  = async (data) => {

    try {
        const result = await api.post('/createDecision', data);
        console.log(result)
        return result
    } catch (error) {
        return error
    }
}





