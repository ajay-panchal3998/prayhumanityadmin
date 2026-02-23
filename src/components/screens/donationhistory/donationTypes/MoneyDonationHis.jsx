import React, { useMemo, useState } from 'react'
import CustomSearchInput from '../../../custom/CustomSearchInput';
import CustomDownloadFile from '../../../custom/CustomDownloadFile';
import CustomPagination from '../../../custom/CustomPagination';
import { formatDateTimenumber, getIcon, getInitials, getStatusbgColor, getStatusValue, globalSearch, handlePageChange, imageUrl, paginateData, showPopUpImage } from '../../../helper/Helper';
import Nodatafound from '../../../custom/Nodatafound';
import { useNavigate } from 'react-router-dom';
import CustomStatusFilter from '../../../custom/CustomStatusFilter';

const MoneyDonationHis = ({
    data,
    userId,
    ngoId
}) => {
    const navigate = useNavigate();
    const [selectedStatus, setSelectedStatus] = useState('All');
    const [shortdate, setshortdate] = useState(false);
    const formatData = useMemo(() => data.map((row) => {
        const status = getStatusValue(row?.status);
        const date = formatDateTimenumber(row?.date);
        const userImage = row.profile_img && `${imageUrl()}${row.profile_img}`;
        const ngoImage = row.ngo_image && `${imageUrl()}${row.ngo_image}`;
        const SlipImage = row.slip_image && `${imageUrl()}${row.slip_image}`;
        return {
            DonationId: row.donation_id,
            UserName: row.full_name,
            UserId: row.user_id,
            NgoId: row.ngo_id,
            NgoName: row.ngo_name,
            UserImage: userImage,
            NgoImage: ngoImage,
            Amount: row.amount,
            TransectionId: row.transection_id,
            SlipImage: SlipImage,
            ReceiptNo: row.receipt_no,
            Status: status,
            Date: date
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
        let fields = ["DonationId", 'Amount', 'TransectionId', 'Status', 'Date'];
        if (!userId) fields.push('UserName');
        if (!ngoId) fields.push('NgoName');
        return fields;
    }, [userId, ngoId]);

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
    const statusArray = ['All', 'Pending', 'Approved', 'Reject'];

    return (
        <div className='bg-bg-container w-full h-full '>
            <div className='w-full p-3 rounded-xl bg-shade'>
                <div className="mb-4 flex flex-wrap items-center justify-end lg:gap-4 gap-2">
                    <CustomStatusFilter statusArray={statusArray} selectedStatus={selectedStatus} onStatusChange={setSelectedStatus} />
                    <CustomDownloadFile data={filteredData} filename="Donation-Money-List" />
                    <CustomSearchInput value={searchTerm} handleChange={(e) => setSearchTerm(e.target.value)} />
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className='w-full'>
                            <tr className="bg-primary text-white font-medium">
                                <th className="px-4 py-2.5 text-left text-sm font-medium xl:rounded-l-full">#</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium">Donation Id</th>
                                {!userId && <th className="px-4 py-2.5 text-left text-sm font-medium min-w-[130px]">Donor</th>}
                                {!ngoId && <th className="px-4 py-2.5 text-left text-sm font-medium min-w-[130px]">Ngo</th>}
                                <th className="px-4 py-2.5 text-left text-sm font-medium ">Amount</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium ">Tx Id</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium ">Slip</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium">Receipt No</th>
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
                                const initailName = getInitials(row.UserName);
                                const ngoinitailName = getInitials(row.NgoName);
                                const bgStatusColor = getStatusbgColor(row.Status);
                                return (
                                    <tr key={index} className="border-b text-table-text border-table-border" >
                                        <td className="px-4 py-2.5 text-sm">{index + 1}</td>
                                        <td className="px-4 py-2.5 text-sm font-mono">{row.DonationId}</td>
                                        {!userId && <td className="px-4 py-1.5 text-sm">
                                            <div className="flex items-center gap-3 " >
                                                {row.UserImage ? (
                                                    <img
                                                        onClick={() => showPopUpImage(row.UserImage)}
                                                        src={row.UserImage} alt={row.UserName}
                                                        className="w-8 h-8 rounded-full object-cover border cursor-pointer"
                                                    />
                                                ) : (
                                                    <span className="w-8 h-8 rounded-full border flex items-center justify-center text-primary bg-textInitial">
                                                        {initailName}
                                                    </span>
                                                )}
                                                <span className="capitalize cursor-pointer hover:text-primary"
                                                    onClick={() => navigate('/users/details', { state: { userId: row.UserId } })}
                                                >{row.UserName}</span>
                                            </div>
                                        </td>}
                                        {!ngoId && <td className="px-4 py-1.5 text-sm">
                                            <div className="flex items-center gap-3">
                                                {row.NgoImage != null ? (
                                                    <img
                                                        onClick={() => showPopUpImage(row.NgoImage)}
                                                        src={row.NgoImage}
                                                        alt={row.NgoName}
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
                                        <td className="px-4 py-2.5 text-sm capitalize">{row.Amount || '---'}</td>
                                        <td className="px-4 py-2.5 text-sm min-w-24">{row.TransectionId || '---'}</td>
                                        <td className="px-4 py-2.5 text-sm">
                                            {row.SlipImage ? (
                                                <img
                                                    src={row.SlipImage}
                                                    alt="SlipImage"
                                                    className="w-8 h-8 rounded-full object-cover border cursor-pointer"
                                                    onClick={() => showPopUpImage(row.SlipImage)}
                                                />
                                            ) : '---'}
                                        </td>
                                        <td className="px-4 py-2.5 text-sm ">{row.ReceiptNo || '---'}</td>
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
                <CustomPagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    handlePageChange={handlePageChange}
                    setCurrentPage={setcurrentPage}
                />
            </div>
        </div>
    );
}

export default MoneyDonationHis;