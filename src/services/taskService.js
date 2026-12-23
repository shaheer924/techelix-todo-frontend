import axiosInstance from "./axiosInstance";

export const createTask = async (data) => {
    const response = await axiosInstance.post("/tasks/create", data)
    return response
}

export const updateTask = async (id, data) => {
    const response = await axiosInstance.put(`/tasks/update/${id}`, data)
    return response?.data
}

export const getAllTasks = async (query = {}) => {
    const response = await axiosInstance.get("/tasks", {
        params: query
    });

    return response;
};

export const getById = async (id) => {
    const response = await axiosInstance.get(`/tasks/${id}`)
    return response?.data
}

export const deleteTask = async (id) => {
    const response = await axiosInstance.delete(`/tasks/delete/${id}`)
    return response?.data
}

export const completeTask = async (id) => {
    const response = await axiosInstance.put(`/tasks/complete/${id}`)
    return response?.data
}

export const dashboardStats = async () => {
    const response = await axiosInstance.get(`/tasks/dashboard`)
    return response?.data
}

export const clearCompletedTasks = async () => {
    const response = await axiosInstance.delete("/tasks/completed");
    return response.data;
};

export const updateTaskStatus = async () => {
    const response = await axiosInstance.patch("/tasks/status/update");
    return response.data;
};