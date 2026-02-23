import { useNavigate } from "react-router-dom";

export const ApiCall = async (
    header,
    subUri,
    body = null,
    method = 'POST',
    base = BaseURI
) => {
    const navigate = useNavigate();
    const config = {
        method,
        url: `${base}${subUri}`,
        headers: header,
        data: method.toLowerCase() !== "get" ? body : undefined,
    };
    try {
        const response = await axios(config);
        return response;
    } catch (error) {
        if (error?.response?.data?.message === 'Unauthorize request') {
            navigate('/login')
        }
        throw error?.response?.data?.error ||
        error?.response?.data?.message ||
        error?.message ||
        "An error occured"
    }
};