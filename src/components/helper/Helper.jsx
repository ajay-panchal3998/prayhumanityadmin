import axios from 'axios';
import React from 'react';
import { MdErrorOutline } from "react-icons/md";
import toast from "react-hot-toast";
import { ImWarning } from "react-icons/im";
import { GrInfo } from "react-icons/gr";
import { TbCopyCheckFilled, TbRosetteDiscountCheckFilled } from "react-icons/tb";
import { store } from '../../redux/store';
import Swal from "sweetalert2";
export const getIcon = (
    iconName,
    iconSet = "Ant Design Icons",
    size = 20,
    color = "#000",
) => {
    const iconProps = {
        size,
        color
    };
    switch (iconSet) {
        case "Ant Design Icons":
            const AntDesignIcon = require("react-icons/ai")[iconName];
            if (AntDesignIcon) {
                return React.createElement(AntDesignIcon, iconProps);
            }
            break;
        case "Bootstrap Icons":
            const BootstrapIcon = require("react-icons/fi")[iconName];
            if (BootstrapIcon) {
                return React.createElement(BootstrapIcon, iconProps);
            }
            break;
        case "Bootstrap Icons 1":
            const BootstrapIcon1 = require("react-icons/bi")[iconName];
            if (BootstrapIcon1) {
                return React.createElement(BootstrapIcon1, iconProps);
            }
            break;
        case "Bootstrap Icons 2":
            const BootstrapIcon2 = require("react-icons/bs")[iconName];
            if (BootstrapIcon2) {
                return React.createElement(BootstrapIcon2, iconProps);
            }
            break;
        case "MaterialIcons":
            const MaterialIcon = require("react-icons/md")[iconName];
            if (MaterialIcon) {
                return React.createElement(MaterialIcon, iconProps);
            }
            break;
        case "Font Awesome 5":
            const FontAwesome5 = require("react-icons/fa")[iconName];
            if (FontAwesome5) {
                return React.createElement(FontAwesome5, iconProps);
            }
            break;
        case "Font Awesome 6":
            const FontAwesome6 = require("react-icons/fa6")[iconName];
            if (FontAwesome6) {
                return React.createElement(FontAwesome6, iconProps);
            }
            break;
        case "Font Awesome 7":
            const FontAwesome7 = require("react-icons/lia")[iconName];
            if (FontAwesome7) {
                return React.createElement(FontAwesome7, iconProps);
            }
            break;
        case "Font Awesome 8":
            const FontAwesome8 = require("react-icons/lu")[iconName];
            if (FontAwesome8) {
                return React.createElement(FontAwesome8, iconProps);
            }
            break;
        case "Flat Color Icons":
            const FlatColorIcons = require("react-icons/fc")[iconName];
            if (FlatColorIcons) {
                return React.createElement(FlatColorIcons, iconProps);
            }
            break;
        case "Remix Icon":
            const RemixIcon = require("react-icons/ri")[iconName];
            if (RemixIcon) {
                return React.createElement(RemixIcon, iconProps);
            }
            break;
        case "Lucide":
            const Lucide = require("react-icons/lu")[iconName];
            if (Lucide) {
                return React.createElement(Lucide, iconProps);
            }
            break;
        case "Tabler Icons":
            const TablerIcons = require("react-icons/tb")[iconName];
            if (TablerIcons) {
                return React.createElement(TablerIcons, iconProps);
            }
            break;
        case "Themify Icons":
            const ThemifyIcons = require("react-icons/tfi")[iconName];
            if (ThemifyIcons) {
                return React.createElement(ThemifyIcons, iconProps);
            }
            break;
        case "Ti Icons":
            const TiIcons = require("react-icons/ti")[iconName];
            if (TiIcons) {
                return React.createElement(TiIcons, iconProps);
            }
            break;
        case "Ionicons":
            const Ionicons = require("react-icons/io")[iconName];
            if (Ionicons) {
                return React.createElement(Ionicons, iconProps);
            }
            break;
        case "Ionicons 5":
            const Ionicons5 = require("react-icons/io5")[iconName];
            if (Ionicons5) {
                return React.createElement(Ionicons5, iconProps);
            }
            break;
        case "Grommet-Icons":
            const GrommetIcons = require("react-icons/gr")[iconName];
            if (GrommetIcons) {
                return React.createElement(GrommetIcons, iconProps);
            }
            break;

        case "Game Icons":
            const GameIcons = require("react-icons/gi")[iconName];
            if (GameIcons) {
                return React.createElement(GameIcons, iconProps);
            }
            break;
        case "Github Octicons icons":
            const GithubOcticonsIcons = require("react-icons/go")[iconName];
            if (GithubOcticonsIcons) {
                return React.createElement(GithubOcticonsIcons, iconProps);
            }
            break;
        case "Phosphor Icons":
            const PhosphorIcons = require("react-icons/pi")[iconName];
            if (PhosphorIcons) {
                return React.createElement(PhosphorIcons, iconProps);
            }
            break;
        case "Circum Icons":
            const CircumIcons = require("react-icons/ci")[iconName];
            if (CircumIcons) {
                return React.createElement(CircumIcons, iconProps);
            }
            break;
        case "Cssgg":
            const Cssgg = require("react-icons/cg")[iconName];
            if (Cssgg) {
                return React.createElement(Cssgg, iconProps);
            }
            break;
        case "Heroicons":
            const Heroicons = require("react-icons/hi")[iconName];
            if (Heroicons) {
                return React.createElement(Heroicons, iconProps);
            }
            break;
        case "Heroicons2":
            const Heroicons2 = require("react-icons/hi2")[iconName];
            if (Heroicons2) {
                return React.createElement(Heroicons2, iconProps);
            }
            break;
        case "Simple Icons":
            const SimpleIcons = require("react-icons/si")[iconName];
            if (SimpleIcons) {
                return React.createElement(SimpleIcons, iconProps);
            }
            break;
        case "Radix Icons":
            const RadixIcons = require("react-icons/rx")[iconName];
            if (RadixIcons) {
                return React.createElement(RadixIcons, iconProps);
            }
            break;
        case "vscIcons":
            const vscIcons = require("react-icons/vsc")[iconName];
            if (vscIcons) {
                return React.createElement(vscIcons, iconProps);
            }
            break;
        default:
            return null;
    }
};

export function handleChange(e, setformData) {
    const { name, checked, type } = e.target;
    let value;
    if (type === 'checkbox') {
        value = checked ? 1 : 0;
    } else {
        value = e.target.value
    }
    setformData((prevData) => ({
        ...prevData,
        [name]: value
    }))
};

const BaseURI = process.env.REACT_APP_BaseURI;
export const ApiCall = async (
    header,
    subUri,
    body = null,
    navigate,
    method = 'POST',
    base = BaseURI,
) => {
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
        if (error?.response?.data?.message === 'Unauthorize request' || error?.message === 'Request failed with status code 404' || error.message === 'Network Error') {
            return navigate('/login')
        }
        throw error?.response?.data?.error ||
        error?.response?.data?.message ||
        error?.message ||
        "An error occured"
    }
};
export const showToast = (
    type,
    message,
    position = "top-center",
    duration = 1500
) => {
    const options = {
        position,
        duration,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
    };
    const mode = store.getState().Theme.themeMode;
    switch (type) {
        case "success":
            toast(message, {
                ...options,
                icon: <TbRosetteDiscountCheckFilled size={20} color="#00db6a" />,
                style: {
                    color: mode === 'dark' ? '#fff' : '#000',
                    fontFamily: "sans-serif",
                    backgroundColor: mode === 'dark' ? '#363636' : '#fff'
                },
            });
            break;
        case "error":
            toast(message, {
                ...options,
                icon: <MdErrorOutline size={25} color="red" />,
                style: {
                    color: mode === 'dark' ? '#fff' : '#000',
                    fontFamily: "sans-serif",
                    backgroundColor: mode === 'dark' ? '#363636' : '#fff'
                },
            });
            break;
        case "warning":
            toast(message, {
                ...options,
                icon: <ImWarning size={24} color="#facc15" />,
                style: {
                    color: mode === 'dark' ? '#fff' : '#000',
                    fontFamily: "sans-serif",
                    backgroundColor: mode === 'dark' ? '#363636' : '#fff'
                },
            });
            break;
        case "info":
            toast(message, {
                ...options,
                icon: <GrInfo size={24} color="#2FB26E" />,
                style: {
                    color: "#000",
                    fontFamily: "sans-serif",
                },
            });
            break;
        default:
            toast(message, options);
    }
};
export const delayFuncation = (ms, callback) => setTimeout(callback, ms);
export const globalSearch = (users, searchTerm, searchFields) => {
    return users.filter((user) => {
        const matchesSearch =
            searchFields.some((field) => {
                try {
                    const value = user[field];
                    if (typeof value === "string") {
                        return value.toLowerCase().includes(searchTerm.toLowerCase());
                    } else {
                        return value.toString().includes(searchTerm);
                    }
                } catch (error) {
                    console.error(`Error processing field ${field}:`, error);
                    return false;
                }
            })
        return matchesSearch;
    });
};
export const paginateData = (data, currentPage, itemsPerPage) => {
    const totalPages = Math.ceil(data.length / itemsPerPage);
    const paginateData = data.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
    return { paginateData, totalPages };
};
export const handlePageChange = (page, setCurrentPage) => {
    setCurrentPage(page);
};
export const CopyValue = async (value) => {
    try {
        const mode = store.getState().Theme.themeMode;
        await navigator.clipboard.writeText(value);
        toast("copied!", {
            icon: <TbCopyCheckFilled size={20} color={mode === 'dark' ? '#6AD900' : '#3043fc'} />,
            style: {
                color: mode === 'dark' ? '#fff' : '#000',
                fontFamily: "sans-serif",
                backgroundColor: mode === 'dark' ? '#363636' : '#fff'
            },
            duration: 1500,
        });
        return true;
    } catch (err) {
        console.error("Failed to copy:", err);
        return false;
    }
};
export const fixedAmount = (data, number = 2) => {
    try {
        if (data === null || data === undefined) return "0.00";
        const num = Number(data);

        if (isNaN(num)) return "0.00";

        const formattedData = num.toFixed(number);
        return formattedData;
    } catch (error) {
        return "0.00";
    }
};
export const formatDateTime = (timestamp) => {
    try {
        if (timestamp == null) return "Invalid Date"

        const options = { month: "short", day: "2-digit", year: "numeric" };
        const formattedDate = new Date(timestamp).toLocaleDateString(
            "en-US",
            options
        );
        return formattedDate
    } catch (error) {
        return "Invalid Date"
    }
};
export const formatDateTimenumber = (timestamp) => {
    try {
        if (timestamp === null || timestamp === 0) return "Invalid Date"

        // Convert timestamp to number and multiply by 1000 if it's in seconds
        const dateObj = new Date(Number(timestamp) * 1000);
        const formattedDate = dateObj.toLocaleDateString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
        });

        return formattedDate
    } catch (error) {
        return "Invalid Date"
    }
};
export const getInitials = (name) => {
    return name
        ?.split(" ")
        .slice(0, 4)
        .map((n) => n[0])
        .join("")
        .toUpperCase();
};
export const showPopUpImage = (image) => {
    Swal.fire({
        imageUrl: image,
        imageAlt: "",

        showConfirmButton: false
    });
};
export const getStatusValue = (status) => {
    switch (status) {
        case 0:
            return 'Pending'
        case 1:
            return 'Approved'
        case 2:
            return 'Reject'
        default:
            return "Unknown"
    }
};
export const getBlockStatusValue = (status) => {
    switch (status) {
        case 0:
            return 'unblock'
        case 1:
            return 'block'
        default:
            return "Unknown"
    }
};
export const getStatusbgColor = (status) => {
    status = status.toLowerCase();
    switch (status) {
        case 'pending':
            return "bg-[#fff8b1] text-yellow-600"
        case 'approved':
            return "bg-green-100 text-green-600"
        case 'reject':
            return "bg-red-100 text-red-600"
        default:
            return "Unknown"
    }
};
export const getBlockStatusbgColor = (status) => {
    status = status.toLowerCase();
    switch (status) {
        case 'block':
            return "bg-orange-100 text-orange-600"
        case 'unblock':
            return "bg-emerald-100 text-emerald-600"
        default:
            return "Unknown"
    }
};
export const getUrgentStatus = (status) => {
    switch (status) {
        case 0:
            return 'Active'
        case 1:
            return 'Deactive'
        default:
            return "Unknown"
    }
};
export const getUrgentbgColor = (status) => {
    status = status.toLowerCase();
    switch (status) {
        case 'active':
            return "bg-green-100 text-green-600"
        case 'deactive':
            return "bg-orange-100 text-orange-600"
        default:
            return "Unknown"
    }
};
export const truncateString = (string, length = 30) => {
    let outputString;
    if (string.length > length) {
        outputString = string.substring(0, length) + "...";
    } else {
        outputString = string;
    }
    return outputString;
};
export const imageUrl = () => process.env.REACT_APP_ImgURI;

export const getTabNames = (page) => {
    switch (page) {
        case 1:
            return {
                tabName: "Dashboard",
                tabRoute: "",
            }
        case 2:
            return {
                tabName: "Users Details",
                tabRoute: "users",
            };
        case 3:
            return {
                tabName: "Ngo's Details",
                tabRoute: "ngo",
            };
        case 4:
            return {
                tabName: "Ngo urgent Need",
                tabRoute: "urgent",
            };
        case 5:
            return {
                tabName: "Donation History",
                tabRoute: "donationhistory",
            };
        case 6:
            return {
                tabName: "Bank Kyc Details",
                tabRoute: "bankkycdetail",
            };
        case 7:
            return {
                tabName: "Settings",
                tabRoute: "settings/privacy",
            };
        case 8:
            return {
                tabName: "Admins",
                tabRoute: "security/adminusers",
            };
        case 9:
            return {
                tabName: "Settings",
                tabRoute: "settings/donationlimit",
            };
        case 10:
            return {
                tabName: "Settings",
                tabRoute: "settings/donationsubtype",
            };
        default:
            return {
                tabName: "Profile",
                tabRoute: "adminProfileHome",
            };
    }
};
export const isTabAssign = (assignedRoutes, adminRole, ...page) => {
    const isSubAdmin = adminRole === "Team" || adminRole === "Support"
    const superAdmin = adminRole === "Admin";
    const isTabAccess = isSubAdmin && page?.some(p => assignedRoutes?.includes(p)) || superAdmin;
    if (isTabAccess) {
        return true
    } else {
        return false
    }
};