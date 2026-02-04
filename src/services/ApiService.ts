import axios from "axios";
import type { ApiResponseDTO } from "../DTOs/ApiResponseDTO";
import type { LogDTO } from "../DTOs/LogDTO";

export const api = axios.create({
    baseURL: 'http://127.0.0.1:8000/api'
})

export async function searchChar(name: string): Promise<ApiResponseDTO> {
    const response = await api.get<ApiResponseDTO>('/personagens/', {
        params: { name }
    });

    return response.data;
}

export async function searchNextOrPrev(name: string, page: string): Promise<ApiResponseDTO> {
    const response = await api.get<ApiResponseDTO>('/personagens/', {
        params: { name, page }
    });

    return response.data;
}

export async function getAllLogs(): Promise<LogDTO[]> {
    const response = await api.get<LogDTO[]>(`/logs`);

    return response.data;
}