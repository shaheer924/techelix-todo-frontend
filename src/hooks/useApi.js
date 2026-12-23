import { useState, useCallback } from "react";
import { toast } from "react-toastify";

function useApi(service) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const request = useCallback(async (...args) => {
        setLoading(true);
        setError(null);

        try {
            const response = await service(...args);

            setData(response?.data);
            return response.data;

        } catch (error) {
            const message =
                error.response?.data?.message ||
                "Something went wrong";

            setError(message);

            toast.error(message, {
                toastId: message
            });

            throw error;

        } finally {
            setLoading(false);
        }
    }, [service]);

    return {
        data,
        loading,
        error,
        request
    };
}

export default useApi;