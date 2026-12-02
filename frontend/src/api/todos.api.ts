import { api } from '@/lib/axios';

const getTodos = async () => {
   const { data } = await api('/todos?limit=5');
   console.log(data);
   return data;
};

