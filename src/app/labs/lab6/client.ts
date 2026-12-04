import axios from "axios";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const TODOS_API = `${HTTP_SERVER}/lab6/todos`;

export const fetchTodos = async () => {
  const response = await axios.get(TODOS_API);
  return response.data;
};

export const fetchCompletedTodos = async () => {
  const response = await axios.get(`${TODOS_API}/completed`);
  return response.data;
};

export const createTodo = async (todo: {
  name: string;
  completed: boolean;
}) => {
  const response = await axios.post(TODOS_API, todo);
  return response.data;
};

export const deleteTodo = async (todo: { id: string }) => {
  const response = await axios.delete(`${TODOS_API}/${todo.id}`);
  return response.data;
};

export const updateTodo = async (todo: {
  id: string;
  name: string;
  completed: boolean;
}) => {
  const response = await axios.put(`${TODOS_API}/${todo.id}`, {
    name: todo.name,
    completed: todo.completed,
  });
  return response.data;
};

export const getConnectionStatus = async () => {
  const response = await axios.get(`${HTTP_SERVER}/api/lab6/connection`);
  return response.data;
};
