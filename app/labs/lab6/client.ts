import axios from "axios";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const LAB6_API = `${HTTP_SERVER}/lab6`;
const TODOS_API = `${LAB6_API}/todos`;

export type Todo = {
  _id: string;
  title: string;
  completed: boolean;
};

export const fetchConnectionStatus = async () => {
  const response = await axios.get(`${LAB6_API}/connection`);
  return response.data;
};

export const findAllTodos = async () => {
  const response = await axios.get(TODOS_API);
  return response.data;
};

export const findCompletedTodos = async () => {
  const response = await axios.get(`${TODOS_API}?completed=true`);
  return response.data;
};

export const createTodo = async (todo: { title: string; completed: boolean }) => {
  const response = await axios.post(TODOS_API, todo);
  return response.data;
};

export const updateTodo = async (todo: Todo) => {
  const response = await axios.put(`${TODOS_API}/${todo._id}`, todo);
  return response.data;
};

export const deleteTodo = async (todoId: string) => {
  const response = await axios.delete(`${TODOS_API}/${todoId}`);
  return response.data;
};
