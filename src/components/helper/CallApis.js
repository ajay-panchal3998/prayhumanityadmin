import { ApiCall, showToast } from "./Helper";
import { store } from '../../redux/store';
const getAuthHeaders = async () => {
    const token = await store?.getState()?.Token?.token;
    return {
        "Content-Type": "application/json",
        "x-access-token": token,
    };
};
export const getDashdata = async (navigate) => {
    try {
        const header = await getAuthHeaders();
        const uri = '/admin/dashboard';
        const body = {};
        const method = 'post';
        const res = await ApiCall(header, uri, body, navigate, method);
        return res?.data?.data
    } catch (error) {
        showToast("error", error);
    }
}
export const getUserList = async (navigate) => {
    try {
        const header = await getAuthHeaders();
        const uri = '/admin/usersList';
        const body = {};
        const method = 'post';
        const res = await ApiCall(header, uri, body, navigate, method);
        return res?.data?.data
    } catch (error) {
        showToast("error", error);
    }
}
export const getNgoList = async (navigate) => {
    try {
        const header = await getAuthHeaders();
        const uri = '/admin/ngoList';
        const body = {};
        const method = 'post';
        const res = await ApiCall(header, uri, body, navigate, method);
        return res?.data?.data
    } catch (error) {
        showToast("error", error);
    }
}
export const getDonationHistory = async (navigate) => {
    try {
        const header = await getAuthHeaders();
        const uri = '/admin/donationHistory';
        const body = {};
        const method = 'post';
        const res = await ApiCall(header, uri, body, navigate, method);
        return res?.data?.data
    } catch (error) {
        showToast("error", error);
    }
}
export const getUrgentList = async (navigate) => {
    try {
        const header = await getAuthHeaders();
        const uri = '/admin/urgentList';
        const body = {};
        const method = 'post';
        const res = await ApiCall(header, uri, body, navigate, method);
        return res?.data?.data
    } catch (error) {
        showToast("error", error);
    }
}
export const getSuccessStories = async (navigate) => {
    try {
        const header = await getAuthHeaders();
        const uri = '/admin/successStories';
        const body = {};
        const method = 'post';
        const res = await ApiCall(header, uri, body, navigate, method);
        return res?.data?.data
    } catch (error) {
        showToast("error", error);
    }
}
export const getbankKycDetails = async (navigate) => {
    try {
        const header = await getAuthHeaders();
        const uri = '/admin/bank_kyc_list';
        const body = {};
        const method = 'post';
        const res = await ApiCall(header, uri, body, navigate, method);
        return res?.data?.data
    } catch (error) {
        showToast("error", error);
    }
}
export const editNgoVerifyStatus = async (ngoId, status, navigate) => {
    try {
        const header = await getAuthHeaders();
        const uri = '/admin/verify_ngo';
        const body = { status, ngoId };
        const method = 'post';
        const res = await ApiCall(header, uri, body, navigate, method);
        if (res?.data?.success) showToast("success", res.data.message);
        return res?.data?.success
    } catch (error) {
        showToast("error", error);
    }
}
export const editPrivacyPolicy = async (data, navigate) => {
    try {
        const header = await getAuthHeaders();
        const uri = '/admin/update_privacy';
        const body = data;
        const method = 'post';
        const res = await ApiCall(header, uri, body, navigate, method);
        if (res?.data?.success) showToast("success", res.data.message);
        return res?.data?.success
    } catch (error) {
        showToast("error", error);
    }
}
export const getPrivacyData = async (navigate) => {
    try {
        const header = await getAuthHeaders();
        const uri = '/website/static_data';
        const body = {};
        const method = 'get';
        const res = await ApiCall(header, uri, body, navigate, method);
        return res.data.result
    } catch (error) {
        showToast("error", error);
    }
}
export const editbankKycStatus = async (data, navigate) => {
    try {
        const header = await getAuthHeaders();
        const uri = '/admin/verify_bank_kyc';
        const body = data;
        const method = 'post';
        const res = await ApiCall(header, uri, body, navigate, method);
        if (res?.data?.success) showToast("success", res.data.message);
        return res?.data?.success
    } catch (error) {
        showToast("error", error);
    }
}
export const getAdminList = async (navigate) => {
    try {
        const header = await getAuthHeaders();
        const uri = '/admin/admin_list';
        const body = {};
        const method = 'post';
        const res = await ApiCall(header, uri, body, navigate, method);
        return res?.data?.data
    } catch (error) {
        showToast("error", error);
    }
}
export const editAdminStatus = async (data, navigate) => {
    try {
        const header = await getAuthHeaders();
        const uri = '/admin/admin_approve';
        const body = data;
        const method = 'post';
        const res = await ApiCall(header, uri, body, navigate, method);
        if (res?.data?.success) showToast("success", res.data.message);
        return res?.data?.success
    } catch (error) {
        showToast("error", error);
    }
}
export const editAdminBlockStatus = async (data, navigate) => {
    try {
        const header = await getAuthHeaders();
        const uri = '/admin/admin_block';
        const body = data;
        const method = 'post';
        const res = await ApiCall(header, uri, body, navigate, method);
        if (res?.data?.success) showToast("success", res.data.message);
        return res?.data?.success
    } catch (error) {
        showToast("error", error);
    }
}
export const getFilesRoutes = async (navigate) => {
    try {
        const header = await getAuthHeaders();
        const uri = '/admin/routes_list';
        const body = {};
        const method = 'post';
        const res = await ApiCall(header, uri, body, navigate, method);
        return res?.data?.data
    } catch (error) {
        console.log(error, 'error')
        showToast("error", error);
    }
}
export const assignRoutes = async (data, navigate) => {
    try {
        const header = await getAuthHeaders();
        const uri = '/admin/routes_add';
        const body = data;
        const method = 'post';
        const res = await ApiCall(header, uri, body, navigate, method);
        if (res?.data?.success) showToast("success", "Routes assign successfully.");
        return res?.data?.success;
    } catch (error) {
        console.log(error, 'error')
        showToast("error", error);
    }
}
export const getDonationLimitApi = async (navigate) => {
    try {
        const header = await getAuthHeaders();
        const uri = '/admin/get_donation_limit';
        const body = {};
        const method = 'post';
        const res = await ApiCall(header, uri, body, navigate, method);
        return res?.data?.data
    } catch (error) {
        showToast("error", error);
    }
}

export const updateDonationLimit = async (obj, navigate) => {
    try {
        const header = await getAuthHeaders();
        const uri = '/admin/change_donation_limit';
        const method = 'put';
        const body = {
            obj
        }
        const res = await ApiCall(header, uri, body, navigate, method);
        return res?.data
    } catch (error) {
        showToast("error", error);
    }
}

export const get_donation_subtype = async (navigate) => {
    try {
        const header = await getAuthHeaders();
        const uri = '/admin/get_donation_subtype';
        const body = {};
        const method = 'post';
        const res = await ApiCall(header, uri, body, navigate, method);
        return res?.data?.data
    } catch (error) {
        showToast("error", error);
    }
}


export const updateDonationSubtype = async (payload, navigate) => {
    try {
        const header = await getAuthHeaders();
        const uri = '/admin/update_donation_subtype';
        const body = { donationLimits: payload };
        const method = 'post';
        const res = await ApiCall(header, uri, body, navigate, method);
        return res?.data;
    } catch (error) {
        console.error("API call failed:", error);
        showToast("error", "An unexpected error occurred while updating.");
        return { success: false, message: 'An unexpected error occurred.' };
    }
};


export const updateDeactiveStatus = async (body, navigate) => {
    try {
        const header = await getAuthHeaders();
        const uri = '/admin/deactive_accounts';
        const method = 'post';
        const res = await ApiCall(header, uri, body, navigate, method);
        return res?.data;
    } catch (error) {
        console.error("API call failed:", error);
        showToast("error", error);
        return { success: false, message: 'An unexpected error occurred.' };
    }
};



