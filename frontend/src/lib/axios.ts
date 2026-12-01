import axios from 'axios';

const api = axios.create({
   baseURL: 'https://dummyjson.com/todos?limit=5',
});

export { api };
