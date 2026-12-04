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

export const fetchTodoById = async (id: string) => {
  const response = await axios.get(`${TODOS_API}/${id}`);
  return response.data;
};

export const createTodo = async (todo: {
  title: string;
  completed: boolean;
}) => {
  const response = await axios.post(TODOS_API, todo);
  return response.data;
};

export const updateTodo = async (todo: {
  _id: string;
  title: string;
  completed: boolean;
}) => {
  const response = await axios.put(`${TODOS_API}/${todo._id}`, {
    title: todo.title,
    completed: todo.completed,
  });
  return response.data;
};

export const deleteTodo = async (id: string) => {
  const response = await axios.delete(`${TODOS_API}/${id}`);
  return response.data;
};

export const getConnectionStatus = async () => {
  const response = await axios.get(`${HTTP_SERVER}/lab6/status`);
  return response.data;
};
