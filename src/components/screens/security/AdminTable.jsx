import React, { useEffect, useMemo, useState } from 'react';
import CustomSearchInput from '../../custom/CustomSearchInput';
import CustomDownloadFile from '../../custom/CustomDownloadFile';
import CustomPagination from '../../custom/CustomPagination';
import { formatDateTime, getBlockStatusbgColor, getBlockStatusValue, getIcon, getStatusbgColor, getStatusValue, globalSearch, handlePageChange, paginateData } from '../../helper/Helper';
import CustomHeading from '../../custom/CustomHeading';
import Nodatafound from '../../custom/Nodatafound';
import { editAdminBlockStatus, editAdminStatus, getAdminList } from '../../helper/CallApis';
import { setTitle } from '../../../redux/themeSlice';
import { useDispatch } from 'react-redux';
import AssignTabs from './AssignTabs';
import { useNavigate } from 'react-router-dom';
import { FiPlusCircle } from 'react-icons/fi';

const AdminUsers = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [tableData, settableData] = useState([]);
    const formatData = useMemo(() => tableData.map((row) => {
        const status = getStatusValue(row?.status);
        const blockStatus = getBlockStatusValue(row?.block);
        const date = formatDateTime(row?.created_at);
        return {
            AdminId: row.admin_id,
            Name: row.name,
            Email: row.email,
            Role: row.role,
            Status: status,
            BlockStatus: blockStatus,
            Routes: row.routes,
            Date: date
        };
    }), [tableData]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setcurrentPage] = useState(1);
    const itemsPerPage = 10;
    const searchFields = ['AdminId', 'Name', 'Email', 'Role', 'Status', 'BlockStatus', 'Date'];

    const statusArray = [
        {
            title: 'Pending',
            bg: 'bg-[#fff8b1] text-yellow-600',
            titlebg: 'bg-yellow-600',
            disable: true
        },
        {
            title: 'Approved',
            bg: 'bg-green-100 text-green-600',
            titlebg: 'bg-green-600',
            status: 1
        },
        {
            title: 'Reject',
            bg: 'bg-red-100 text-red-600',
            titlebg: 'bg-red-600',
            status: 2
        }
    ];

    const blockStatusArray = [
        {
            title: 'unblock',
            bg: 'bg-emerald-100 text-emerald-600',
            titlebg: 'bg-emerald-600',
            status: 0
        },
        {
            title: 'block',
            bg: 'bg-orange-100 text-orange-600',
            titlebg: 'bg-red-600',
            status: 1
        }
    ];

    const filteredData = useMemo(
        () => globalSearch(formatData, searchTerm, searchFields),
        [formatData, searchTerm, searchFields]
    );

    const { paginateData: currentData, totalPages } = useMemo(
        () => paginateData(filteredData, currentPage, itemsPerPage),
        [filteredData, currentPage, itemsPerPage]
    );

    // Consolidated state for managing active dropdowns
    const [activeDropdown, setActiveDropdown] = useState({
        status: null,
        blockStatus: null,
        assigntab: null
    });

    const toggleDropdown = (type, index) => {
        setActiveDropdown((prev) => ({
            ...prev,
            [type]: prev[type] === index ? null : index,
        }));
    };

    const callapi = async () => {
        const res = await getAdminList(navigate);
        if (res) return settableData(res);
        settableData([]);
    };

    const handleChangeStatus = async (status, admin_id) => {
        const data = { status, admin_id };
        const res = await editAdminStatus(data, navigate);
        if (res) { await callapi(); setActiveDropdown({ ...activeDropdown, status: null }) }
    }

    const handleChangeBlockStatus = async (status, admin_id) => {
        const data = { status, admin_id };
        const res = await editAdminBlockStatus(data, navigate);
        if (res) { await callapi(); setActiveDropdown({ ...activeDropdown, blockStatus: null }); }
    }

    useEffect(() => {
        callapi();
        dispatch(setTitle({ title: "Security", subTitle: "Admins" }))
    }, []);
    const adminName = activeDropdown?.assigntab?.Name;
    const routes = activeDropdown?.assigntab?.Routes;
    const asstabadminid = activeDropdown?.assigntab?.AdminId;
    return (
        <div className='bg-bg-container w-full h-full md:px-7 md:py-5'>
            <CustomHeading title={`Total Admin: ${tableData?.length}`} />
            <div className='w-full p-3 rounded-xl bg-shade'>
                <div className="mb-4 flex flex-wrap items-center justify-end lg:gap-4 gap-2">
                    {activeDropdown.assigntab &&
                        <AssignTabs admin_id={asstabadminid} routes={routes} restartapi={() => callapi()} onclick={() => toggleDropdown('assigntab', activeDropdown?.assigntab)} name={adminName} />
                    }
                    <CustomDownloadFile data={filteredData} filename="Admin-List-Data" />
                    <CustomSearchInput value={searchTerm} placeholder="Search by Admin Id, Name or Others" handleChange={(e) => setSearchTerm(e.target.value)} />
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className='w-full'>
                            <tr className="bg-primary text-white font-medium">
                                <th className="px-4 py-2.5 text-left text-sm font-medium rounded-l-full">#</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium">Admin ID</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium">Name</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium">Email</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium">Role</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium">Status</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium">Block Status</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium">Registered Date</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium rounded-r-full">Assign Tabs</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentData.map((row, index) => {
                                const bgStatusColor = getStatusbgColor(row.Status);
                                const bgBlockStatusColor = getBlockStatusbgColor(row.BlockStatus);
                                return (
                                    <tr key={index} className="border-b text-table-text border-table-border" >
                                        <td className="px-4 py-2.5 text-sm">{index + 1}</td>
                                        <td className="px-4 py-2.5 text-sm font-mono">{row.AdminId}</td>
                                        <td className="px-4 py-1.5 text-sm capitalize"> {row.Name}</td>
                                        <td className="px-4 py-2.5 text-sm">{row.Email}</td>
                                        <td className="px-4 py-2.5 text-sm">{row.Role}</td>
                                        <td className={`px-4 py-2.8 text-sm relative`}  >
                                            <span className={`max-w-24 pl-2 pr-[2px] py-1 rounded-full text-xs font-semibold cursor-pointer flex items-center gap-1  justify-center border ${bgStatusColor} ${activeDropdown.status === index ? ' border-primary border-dashed' : 'border-transparent'}`}
                                                onClick={() => toggleDropdown('status', index)}
                                            >
                                                {row.Status} {getIcon('IoIosArrowDown', 'Ionicons', 13, '')}
                                            </span>
                                            {activeDropdown.status === index && <div className='w-40 p-1 rounded-lg shadow-xl bg-bg-main border border-ngo-border absolute top-9 right-16 z-10 flex flex-col gap-1'>
                                                {
                                                    statusArray.map((item, i) => (
                                                        <div key={i} className={`w-full h-10 rounded-md hover:bg-slate-100 flex items-center px-3 ${item.disable ? 'opacity-80' : ''}`}
                                                            onClick={() => !item.disable && handleChangeStatus(item?.status, row?.AdminId)}
                                                        >
                                                            <span className={`w-24 pl-2 pr-[2px] py-1 rounded-full text-xs font-semibold cursor-pointer flex items-center gap-2 justify-center ${item?.bg}`}>
                                                                {item.title} <span className={`w-1 h-1 rounded-full ${item?.titlebg}`}></span>
                                                            </span>
                                                            {item.title === row.Status && <span className='text-primary pl-4'>{getIcon('FaCheck', 'Font Awesome 5', 16, '')}</span>}
                                                        </div>
                                                    ))
                                                }
                                            </div>}
                                        </td>
                                        <td className={`px-4 py-2.8 text-sm relative`}  >
                                            <span className={`max-w-24 pl-2 pr-[2px] py-1 rounded-full text-xs font-semibold cursor-pointer flex items-center gap-1 justify-center border capitalize ${bgBlockStatusColor} ${activeDropdown.blockStatus === index ? ' border-primary border-dashed' : 'border-transparent'}`}
                                                onClick={() => toggleDropdown('blockStatus', index)}
                                            >
                                                {row.BlockStatus} {getIcon('IoIosArrowDown', 'Ionicons', 13, '')}
                                            </span>
                                            {activeDropdown.blockStatus === index && <div className='w-40 p-1 rounded-lg shadow-xl bg-bg-main border border-ngo-border absolute top-9 right-16  z-10 flex flex-col gap-1'>
                                                {
                                                    blockStatusArray.map((item, i) => (
                                                        <div key={i} className={`w-full h-10 rounded-md hover:bg-slate-100 flex items-center px-3 capitalize ${item.disable ? 'opacity-80' : ''}`}
                                                            onClick={() => !item.disable && handleChangeBlockStatus(item?.status, row?.AdminId)}
                                                        >
                                                            <span className={`w-24 pl-2 pr-[2px] py-1 rounded-full text-xs font-semibold cursor-pointer flex items-center gap-2 justify-center ${item?.bg}`}>
                                                                {item.title} <span className={`w-1 h-1 rounded-full ${item?.titlebg}`}></span>
                                                            </span>
                                                            {item.title === row.BlockStatus && <span className='text-primary pl-4'>{getIcon('FaCheck', 'Font Awesome 5', 16, '')}</span>}
                                                        </div>
                                                    ))
                                                }
                                            </div>}
                                        </td>
                                        <td className="px-4 py-2.5 text-sm">{row.Date}</td>
                                        <td className="px-4 py-2.5 text-sm min-w-24 relative cursor-pointer"
                                            onClick={() => toggleDropdown('assigntab', row)} >
                                            <FiPlusCircle size={20} />
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                    {currentData?.length === 0 && (<Nodatafound />)}
                </div>
                <CustomPagination currentPage={currentPage} totalPages={totalPages} handlePageChange={handlePageChange} setCurrentPage={setcurrentPage} />
            </div>
        </div >
    );
};
export default AdminUsers;