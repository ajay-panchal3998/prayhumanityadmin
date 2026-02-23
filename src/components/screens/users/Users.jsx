import React, { useEffect, useMemo, useState } from 'react';
import CustomSearchInput from '../../custom/CustomSearchInput';
import CustomDownloadFile from '../../custom/CustomDownloadFile';
import CustomPagination from '../../custom/CustomPagination';
import { formatDateTimenumber, getIcon, getInitials, globalSearch, handleChange, handlePageChange, imageUrl, paginateData, showPopUpImage } from '../../helper/Helper';
import CustomHeading from '../../custom/CustomHeading';
import { getUserList } from '../../helper/CallApis';
import { setTitle } from '../../../redux/themeSlice';
import { useDispatch } from 'react-redux';
import Nodatafound from '../../custom/Nodatafound';
import { useNavigate } from 'react-router-dom';

const DonerList = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [tableData, settableData] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setcurrentPage] = useState(1);
    const [shortdate, setshortdate] = useState(false);
    const itemsPerPage = 10;

    let formatData = useMemo(() => {
        return tableData?.map((item, index) => ({
            'id': item.id,
            "S.No": index + 1,
            "UserId": item?.user_id || "---",
            "UserName": item?.full_name || "---",
            "Email": item?.email || "---",
            'ProfileImage': item.profile_img ? `${imageUrl()}${item.profile_img}` : null,
            "PhoneNo": item?.phone || "---",
            "Address": item.address || "---",
            "City": item.city || '---',
            "State": item.state || '---',
            "Country": item.country || '---',
            "RegistrationDate": formatDateTimenumber(item.registration_date) || "---",

        }));
    }, [tableData]);

    const searchFields = ["UserId", "UserName", 'Email', 'PhoneNo', 'Address', 'City', "State", 'Country', "RegistrationDate"];

    const filteredData = useMemo(
        () => globalSearch(formatData, searchTerm, searchFields),
        [formatData, searchTerm, searchFields]
    );

    // New useMemo for sorting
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
        const fetchData = async () => {
            const data = await getUserList(navigate);
            settableData(data);
            dispatch(setTitle({ title: "Users Details" }));
        };
        fetchData();
    }, []);

    return (
        <div className='bg-bg-container w-full h-full md:px-7 md:py-5'>
            <CustomHeading title={`Total Users: ${tableData?.length}`} />
            <div className='w-full p-3 rounded-xl bg-shade'>
                <div className="mb-4 flex flex-wrap items-center justify-end lg:gap-4 gap-2">
                    <CustomDownloadFile data={currentData} filename="Users-Data" />
                    <CustomSearchInput value={searchTerm} handleChange={(e) => setSearchTerm(e.target.value)} />
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className='w-full'>
                            <tr className="bg-primary text-white font-medium">
                                <th className="px-4 py-2.5 text-left text-sm font-medium rounded-l-full">#</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium">User ID</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium">User</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium">Email</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium">Address</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium min-w-36 rounded-r-full flex items-center gap-1 hover:cursor-pointer"
                                    onClick={() => setshortdate((prev) => !prev)}
                                >
                                    <span> Registration Date</span>
                                    <span >{getIcon(shortdate ? 'TiArrowSortedDown' : 'TiArrowSortedUp', 'Ti Icons', 21, '#fff')}</span>
                                </th>

                            </tr>
                        </thead>
                        <tbody>
                            {currentData.map((row, index) => {
                                const initailName = getInitials(row.UserName);
                                return (
                                    <tr
                                        key={index}
                                        className="border-b text-table-text border-table-border"
                                    >
                                        <td className="px-4 py-2.5 text-sm">{index + 1}</td>
                                        <td className="px-4 py-2.5 text-sm font-mono">{row.UserId}</td>
                                        <td className="px-4 py-1.5 text-sm">
                                            <div className="flex items-center gap-3">
                                                {row.ProfileImage != null ? (
                                                    <img
                                                        onClick={() => showPopUpImage(row.ProfileImage)}
                                                        src={row.ProfileImage}
                                                        alt={row.UserName}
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
                                        </td>
                                        <td className="px-4 py-2.5 text-sm">{row.Email}</td>
                                        <td className="px-4 py-2.5 text-sm">{row.Address}</td>
                                        <td className="px-4 py-2.5 text-sm">{row.RegistrationDate}</td>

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
};
export default DonerList;