import axios from 'axios';
import type { Item } from '../types/Item';

const API_URL = 'http://localhost:5000/api/items';

export const getItems = () =>
    axios.get<Item[]>(API_URL);

export const createItem = (data: FormData) =>
    axios.post<Item>(API_URL, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });

export const updateItem = (id: string, data: FormData) =>
    axios.put<Item>(`${API_URL}/${id}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });

export const deleteItem = (id: string) =>
    axios.delete(`${API_URL}/${id}`);
