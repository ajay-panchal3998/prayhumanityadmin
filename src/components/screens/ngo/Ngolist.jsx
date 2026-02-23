import React, { useEffect, useMemo, useState } from 'react'
import CustomSearchInput from '../../custom/CustomSearchInput';
import CustomDownloadFile from '../../custom/CustomDownloadFile';
import CustomPagination from '../../custom/CustomPagination';
import { formatDateTimenumber, getIcon, getInitials, globalSearch, handlePageChange, imageUrl, paginateData, showPopUpImage } from '../../helper/Helper';
import CustomHeading from '../../custom/CustomHeading';
import { getNgoList } from '../../helper/CallApis';
import { setTitle } from '../../../redux/themeSlice';
import { useDispatch } from 'react-redux';
import Nodatafound from '../../custom/Nodatafound';
import { useNavigate } from 'react-router-dom';
import CustomStatusFilter from '../../custom/CustomStatusFilter';

const DonerList = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [tableData, settableData] = useState([]);
    const [shortdate, setshortdate] = useState(false);
    const [selectedStatus, setSelectedStatus] = useState('All');

    const formatData = useMemo(() => {
        return tableData?.map((item, index) => ({
            'S.No': index + 1,
            'NgoId': item.ngo_id || '---',
            'NgoName': item?.ngo_name || '---',
            'Email': item.email || '---',
            'PhoneNo': item.phone || '---',
            'RegisteredNo': item.registered_no || '---',
            'NgoImage': item.ngo_image ? `${imageUrl()}${item.ngo_image}` : null,
            'Address': item.address || '---',
            'City': item.city || '---',
            'State': item.state || '---',
            'Country': item.country || '---',
            'ContactName': item.contact_name || '---',
            'Designation': item.designation || '---',
            'Description': item.description || '---',
            'GstNo': item.gst_no || '---',
            'PanCard': item.pan_card || '---',
            'RegisteredDate': formatDateTimenumber(item.registration_date) || '---',
            'Review': item.review || '---',
            'TotalDonation': item.total_donation || '---',
            'Type': item.type || '---',
            'Status': item?.is_verified === 1 ? "verified" : "unverified"
        }));
    }, [tableData]);

    // Apply status filter first
    const statusFilteredData = useMemo(() => {
        if (selectedStatus === 'All') return formatData;
        const statusToFilter = selectedStatus.toLowerCase();
        return formatData.filter(item => item.Status === statusToFilter);
    }, [formatData, selectedStatus]);

    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setcurrentPage] = useState(1);
    const itemsPerPage = 10;
    const searchFields = ['NgoId', 'NgoName', 'Email', 'RegisteredNo', 'Status', 'RegisteredDate'];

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

    useEffect(() => {
        (async () => {
            const data = await getNgoList(navigate);
            settableData(data);
            dispatch(setTitle({ title: "Ngo's Details" }));
        })();
    }, [dispatch, navigate])
    const statusArray = ['All', 'Verified', 'Unverified'];
    return (
        <div className='bg-bg-container w-full h-full md:px-7 md:py-5'>
            <CustomHeading title={`Total Ngo's: ${filteredData.length}`} />
            <div className='w-full p-3 rounded-xl bg-shade'>
                <div className="mb-4 flex flex-wrap items-center justify-end lg:gap-4 gap-2">
                    <CustomStatusFilter statusArray={statusArray} selectedStatus={selectedStatus} onStatusChange={setSelectedStatus} />
                    <CustomDownloadFile data={filteredData} filename="Ngo's-Data" />
                    <CustomSearchInput value={searchTerm} handleChange={(e) => setSearchTerm(e.target.value)} />
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className='w-full'>
                            <tr className="bg-primary text-white font-medium">
                                <th className="px-4 py-2.5 text-left text-sm font-medium rounded-l-full">#</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium">Ngo Id</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium">Ngo Name</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium">Email</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium">Registration No</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium">Status</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium min-w-36 rounded-r-full flex items-center gap-1 hover:cursor-pointer"
                                    onClick={() => setshortdate((prev) => !prev)}
                                >
                                    <span> Registration Date</span>
                                    <span >{getIcon(shortdate ? 'TiArrowSortedDown' : 'TiArrowSortedUp', 'Ti Icons', 21, '#fff')}</span>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentData.length > 0 && (
                                currentData.map((row, index) => {
                                    const initailName = getInitials(row.NgoName);
                                    const bgCondition = row?.Status === 'verified' ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600";
                                    return (
                                        <tr key={index}
                                            className="border-b text-table-text border-table-border" >
                                            <td className="px-4 py-2.5 text-sm">{index + 1}</td>
                                            <td className="px-4 py-2.5 text-sm font-mono">{row.NgoId}</td>
                                            <td className="px-4 py-1.5 text-sm">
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
                                                            {initailName}
                                                        </span>
                                                    )}
                                                    <span className="capitalize cursor-pointer hover:text-primary"
                                                        onClick={() => navigate('/ngo/details', { state: { ngoId: row.NgoId } })}
                                                    >{row?.NgoName}</span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-2.5 text-sm">{row?.Email}</td>
                                            <td className="px-4 py-2.5 text-sm">{row?.RegisteredNo}</td>
                                            <td className="px-4 py-2.5 text-sm">
                                                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${bgCondition}`}> {row.Status} </span>
                                            </td>
                                            <td className="px-4 py-2.5 text-sm">{row.RegisteredDate}</td>
                                        </tr>
                                    );
                                }))}
                        </tbody>
                    </table>
                    {currentData.length === 0 && <Nodatafound />}
                </div>
                <CustomPagination currentPage={currentPage} totalPages={totalPages} handlePageChange={handlePageChange} setCurrentPage={setcurrentPage} />
            </div>
        </div>
    );
}
export default DonerList;