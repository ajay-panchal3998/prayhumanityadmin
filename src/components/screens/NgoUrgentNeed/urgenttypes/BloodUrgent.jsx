import React, { useMemo, useState } from 'react'
import CustomSearchInput from '../../../custom/CustomSearchInput';
import CustomDownloadFile from '../../../custom/CustomDownloadFile';
import CustomPagination from '../../../custom/CustomPagination';
import { formatDateTimenumber, getIcon, getInitials, getUrgentbgColor, getUrgentStatus, globalSearch, handlePageChange, paginateData, showPopUpImage, truncateString } from '../../../helper/Helper';
import Nodatafound from '../../../custom/Nodatafound';
import { useNavigate } from 'react-router-dom';
import CustomStatusFilter from '../../../custom/CustomStatusFilter';

const BloodUrgent = ({
    data,
    ngoId
}) => {
    const navigate = useNavigate();
    const imgUrl = process.env.REACT_APP_ImgURI;
    const [selectedStatus, setSelectedStatus] = useState('All');
    const [shortdate, setshortdate] = useState(false);
    const formatData = useMemo(() => data.map((row) => {
        const date = formatDateTimenumber(row?.date);
        const urgentImg = row.urgent_img && `${imgUrl}${row.urgent_img}`;
        const ngoImg = row.ngo_image && `${imgUrl}${row.ngo_image}`;
        const status = getUrgentStatus(row?.delete_status);
        return {
            UrgentId: row.urgent_id,
            UrgentName: row.urgent_name,
            UrgentImage: urgentImg,
            NgoId: row.ngo_id,
            NgoName: row.ngo_name,
            NgoImage: ngoImg,
            BloodGroup: row.blood_group,
            Quantity: row.quantity,
            Description: row.description,
            Address: row.address,
            Date: date,
            Status: status
        };
    }), [data]);
    const statusFilteredData = useMemo(() => {
        if (selectedStatus === 'All') return formatData;
        const statusToFilter = selectedStatus;
        return formatData.filter(item => item.Status === statusToFilter);
    }, [formatData, selectedStatus]);

    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setcurrentPage] = useState(1);
    const itemsPerPage = 10;

    const searchFields = useMemo(() => {
        let fields = ['UrgentId', 'UrgentName', 'NgoName', 'BloodGroup', 'Quantity', 'Date', 'Status', 'Address'];
        if (!ngoId) fields.push('NgoName');
        return fields;
    }, [ngoId]);

    const filteredData = useMemo(
        () => globalSearch(statusFilteredData, searchTerm, searchFields),
        [statusFilteredData, searchTerm, searchFields]
    );
    const sortedData = useMemo(() => {
        let sorted = [...filteredData];
        if (shortdate) return sorted.reverse();
        return sorted;
    }, [filteredData, shortdate]);

    const { paginateData: currentData, totalPages } = useMemo(
        () => paginateData(sortedData, currentPage, itemsPerPage),
        [sortedData, currentPage, itemsPerPage]
    );
    const statusArray = ['All', 'Active', 'Deactive'];

    return (
        <div className='bg-bg-container w-full h-full '>
            <div className='w-full p-3 rounded-xl bg-shade'>
                <div className="mb-4 flex flex-wrap items-center justify-end lg:gap-4 gap-2">
                    <CustomStatusFilter statusArray={statusArray} selectedStatus={selectedStatus} onStatusChange={setSelectedStatus} />
                    <CustomDownloadFile data={filteredData} filename="Urgent-Blood-List" />
                    <CustomSearchInput value={searchTerm} placeholder="Search by Urgent Id, Blood Group or Others" handleChange={(e) => setSearchTerm(e.target.value)} />
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className='w-full'>
                            <tr className="bg-primary text-white font-medium">
                                <th className="px-4 py-2.5 text-left text-sm font-medium xl:rounded-l-full">#</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium">Urgent Id</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium">Urgent</th>
                                {!ngoId && <th className="px-4 py-2.5 text-left text-sm font-medium min-w-[130px]">Ngo</th>}
                                <th className="px-4 py-2.5 text-left text-sm font-medium ">Blood Group</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium ">Quantity</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium ">Description</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium ">Address</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium ">Status</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium min-w-36 rounded-r-full flex items-center gap-1 hover:cursor-pointer"
                                    onClick={() => setshortdate((prev) => !prev)}
                                >
                                    <span> Date</span>
                                    <span >{getIcon(shortdate ? 'TiArrowSortedDown' : 'TiArrowSortedUp', 'Ti Icons', 21, '#fff')}</span>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentData.map((row, index) => {
                                const initailName = getInitials(row.UrgentName);
                                const ngoinitailName = getInitials(row.NgoName);
                                const bgStatusColor = getUrgentbgColor(row.Status);
                                return (
                                    <tr key={index} className="border-b text-table-text border-table-border" >
                                        <td className="px-4 py-2.5 text-sm">{index + 1}</td>
                                        <td className="px-4 py-2.5 text-sm font-mono">{row.UrgentId}</td>
                                        <td className="px-4 py-1.5 text-sm">
                                            <div className="flex items-center gap-3 " >
                                                {row.UrgentImage ? (
                                                    <img
                                                        onClick={() => showPopUpImage(row.UrgentImage)} src={row.UrgentImage} alt={row.UrgentName}
                                                        className="w-8 h-8 rounded-full object-cover border cursor-pointer"
                                                    />
                                                ) : (
                                                    <span className="w-8 h-8 rounded-full border flex items-center justify-center text-primary bg-textInitial">
                                                        {initailName}
                                                    </span>
                                                )}
                                                <span className="capitalize cursor-pointer hover:text-primary"
                                                    onClick={() => navigate('/urgent/details', { state: { data: row } })}
                                                >{row.UrgentName}</span>
                                            </div>
                                        </td>
                                        {!ngoId && <td className="px-4 py-1.5 text-sm">
                                            <div className="flex items-center gap-3">
                                                {row.NgoImage != null ? (
                                                    <img onClick={() => showPopUpImage(row.NgoImage)} src={row.NgoImage} alt={row.NgoName}
                                                        className="w-8 h-8 rounded-full object-cover border cursor-pointer"
                                                    />
                                                ) : (
                                                    <span className="w-8 h-8 rounded-full border flex items-center justify-center text-primary bg-textInitial">
                                                        {ngoinitailName}
                                                    </span>
                                                )}
                                                <span className="capitalize cursor-pointer hover:text-primary"
                                                    onClick={() => navigate('/ngo/details', { state: { ngoId: row.NgoId } })}
                                                >{row.NgoName}</span>
                                            </div>
                                        </td>}
                                        <td className="px-4 py-2.5 text-sm capitalize">{row.BloodGroup || '---'}</td>
                                        <td className="px-4 py-2.5 text-sm capitalize">{row.Quantity || '---'}</td>
                                        <td className="px-4 py-2.5 text-sm capitalize relative group">
                                            <span className="cursor-pointer">
                                                {truncateString(row.Description) || '---'}
                                            </span>
                                            {row.Description && (
                                                <div className="absolute left-1/2 -translate-x-1/2 bottom-5 mb-2 w-max max-w-xs overflow-hidden p-2 bg-[#e2e7ffe8] text-gray-800 text-xs rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-50 border border-gray-200">
                                                    {row.Description}
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-4 py-2.5 text-sm capitalize relative group">
                                            <span className="cursor-pointer">
                                                {truncateString(row.Address) || '---'}
                                            </span>
                                            {row.Address && (
                                                <div className="absolute left-1/2 -translate-x-1/2 bottom-5 mb-2 w-max max-w-xs overflow-hidden p-2 bg-[#e2e7ffe8] text-gray-800 text-xs rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-50 border border-gray-200">
                                                    {row.Address}
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-4 py-2.5 text-sm">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${bgStatusColor}`}> {row.Status} </span>
                                        </td>
                                        <td className="px-4 py-2.5 text-sm min-w-24">{row.Date || '---'}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                    {currentData?.length === 0 && (<Nodatafound />)}
                </div>
                <CustomPagination currentPage={currentPage} totalPages={totalPages} handlePageChange={handlePageChange} setCurrentPage={setcurrentPage} />
            </div>
        </div>
    );
}
export default BloodUrgent;
