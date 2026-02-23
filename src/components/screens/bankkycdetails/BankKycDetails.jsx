import React, { useEffect, useMemo, useState } from 'react'
import CustomSearchInput from '../../custom/CustomSearchInput';
import CustomDownloadFile from '../../custom/CustomDownloadFile';
import CustomPagination from '../../custom/CustomPagination';
import { formatDateTimenumber, getInitials, getStatusbgColor, getStatusValue, globalSearch, handlePageChange, paginateData, showPopUpImage, imageUrl, truncateString, getIcon } from '../../helper/Helper';
import Nodatafound from '../../custom/Nodatafound';
import { useNavigate } from 'react-router-dom';
import { editbankKycStatus, getbankKycDetails } from '../../helper/CallApis';
import CustomHeading from '../../custom/CustomHeading';
import { useDispatch } from 'react-redux';
import { setTitle } from '../../../redux/themeSlice';
import CustomStatusFilter from '../../custom/CustomStatusFilter';

const BankKycDetails = ({
    ngoId
}) => {

    const dispatch = useDispatch();
    const [selectedStatus, setSelectedStatus] = useState('All');
    const [shortdate, setshortdate] = useState(false);
    const [data, setdata] = useState([]);
    const navigate = useNavigate();
    const formatData = useMemo(() => data.map((row) => {
        const status = getStatusValue(row?.status);
        const date = formatDateTimenumber(row?.created_at);
        const ngoImg = row.ngo_image ? `${imageUrl()}${row.ngo_image}` : "";
        const QRImg = row.qr_code ? `${imageUrl()}${row.qr_code}` : "";

        return {
            NgoId: row.ngo_id,
            NgoName: row.ngo_name,
            NgoImage: ngoImg,
            AccountHolder: row.acc_holder,
            AccountNumber: row.acc_no,
            BankName: row.bank_name,
            Branch: row.bank_branch,
            IfscCode: row.ifsc,
            PanNo: row.pan_no,
            Address: row.bank_add,
            UpiId: row.upi_id,
            QrCode: QRImg,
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
        let fields = ["AccountNumber", 'AccountHolder', 'BankName', 'Branch', 'IfscCode', 'PanNo', 'Address', 'Status', 'Date', 'UpiId', 'QrCode'];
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

    const KycStatusArray = [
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
        },
    ];

    const handleChangeStatus = async (status, ngoId, accountNo) => {
        const data = { status, ngoId, accountNo };
        const res = await editbankKycStatus(data, navigate);
        if (res) {
            await callapifunc();
            setselectedRowIndex(null);
        }
    }

    const [selectedRowIndex, setselectedRowIndex] = useState(null);
    const handleRowClick = (index) => setselectedRowIndex((prev) => index === prev ? null : index);

    const callapifunc = async () => {
        if (ngoId) return setdata((await getbankKycDetails(navigate)).filter((data) => data.ngo_id === ngoId));
        setdata(await getbankKycDetails(navigate));
    }

    useEffect(() => {
        if (!ngoId) {
            dispatch(setTitle({ title: "Bank Kyc Details" }));
        }
        callapifunc();
    }, []);

    const statusArray = ['All', 'Pending', 'Approved', 'Reject'];

    return (
        <div className={`bg-bg-container w-full h-full ${!ngoId ? 'md:px-7 md:py-5' : ''} `}>
            {!ngoId ? <CustomHeading title={`Total Bank Details: ${data?.length}`} /> : ''}
            <div className='w-full p-3 rounded-xl bg-shade'>
                <div className="mb-4 flex flex-wrap items-center justify-end lg:gap-4 gap-2">
                    <CustomStatusFilter statusArray={statusArray} selectedStatus={selectedStatus} onStatusChange={setSelectedStatus} />
                    <CustomDownloadFile data={filteredData} filename="Bank-Kyc-Details" />
                    <CustomSearchInput value={searchTerm} placeholder="Search by Account No, Bank Name or Others" handleChange={(e) => setSearchTerm(e.target.value)} />
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className='w-full'>
                            <tr className="bg-primary text-white font-medium">
                                <th className="px-4 py-2.5 text-left text-sm font-medium xl:rounded-l-full">#</th>
                                {!ngoId && <th className="px-4 py-2.5 text-left text-sm font-medium ">Ngo</th>}
                                <th className="px-4 py-2.5 text-left text-sm font-medium min-w-40">Account Holder</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium ">Account Number</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium ">Bank Name</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium ">Branch </th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium ">Ifsc Code</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium ">Pan No</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium ">Address</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium ">Status</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium min-w-36  flex items-center gap-1 hover:cursor-pointer"
                                    onClick={() => setshortdate((prev) => !prev)}
                                >
                                    <span> Date</span>
                                    <span >{getIcon(shortdate ? 'TiArrowSortedDown' : 'TiArrowSortedUp', 'Ti Icons', 21, '#fff')}</span>
                                </th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium min-w-32">Upi ID</th>
                                <th className="px-4 py-2.5 text-left text-sm font-medium min-w-24 rounded-r-full">Qr Code</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentData.map((row, index) => {
                                const ngoinitailName = getInitials(row.NgoName);
                                const bgStatusColor = getStatusbgColor(row.Status);
                                return (
                                    <tr key={index} className="border-b text-table-text border-table-border" >
                                        <td className="px-4 py-2.5 text-sm">{index + 1}</td>
                                        {!ngoId && <td className="px-4 py-1.5 text-sm">
                                            <div className="flex items-center gap-3">
                                                {row.NgoImage != '' ? (
                                                    <img
                                                        onClick={() => showPopUpImage(row.NgoImage)}
                                                        src={row.NgoImage} alt={row.NgoName}
                                                        className="w-8 h-8 rounded-full object-cover border cursor-pointer"
                                                    />
                                                ) : (
                                                    <span className="w-8 h-8 rounded-full border flex items-center justify-center text-primary bg-textInitial">
                                                        {ngoinitailName}
                                                    </span>
                                                )}
                                                <span className="capitalize cursor-pointer hover:text-primary min-w-36"
                                                    onClick={() => navigate('/ngo/details', { state: { ngoId: row.NgoId } })}
                                                >{row.NgoName}</span>
                                            </div>
                                        </td>}
                                        <td className="px-4 py-2.5 text-sm capitalize">{row.AccountHolder || '---'}</td>
                                        <td className="px-4 py-2.5 text-sm min-w-24">{row.AccountNumber || '---'}</td>
                                        <td className="px-4 py-2.5 text-sm min-w-44">{row.BankName || '---'}</td>
                                        <td className="px-4 py-2.5 text-sm min-w-40">{row.Branch || '---'}</td>
                                        <td className="px-4 py-2.5 text-sm min-w-24">{row.IfscCode || '---'}</td>
                                        <td className="px-4 py-2.5 text-sm min-w-24">{row.PanNo || '---'}</td>
                                        <td className="px-4 py-2.5 text-sm capitalize relative group min-w-64">
                                            <span className="cursor-pointer">
                                                {truncateString(row.Address) || '---'}
                                            </span>
                                            {row.Address && (
                                                <div className="absolute left-1/2 -translate-x-1/2 bottom-5 mb-2 w-max max-w-xs overflow-hidden p-2 bg-[#e2e7ffe8] text-gray-800 text-xs rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-50 border border-gray-200">
                                                    {row.Address}
                                                </div>
                                            )}
                                        </td>
                                        <td className={`px-4 py-2.8 text-sm relative`}  >
                                            <span className={`max-w-24 pl-2 pr-[2px] py-1 rounded-full text-xs font-semibold cursor-pointer flex items-center gap-1  justify-center border ${bgStatusColor} ${selectedRowIndex === index ? ' border-primary border-dashed' : 'border-transparent'}`}
                                                onClick={() => handleRowClick(index)}
                                            >
                                                {row.Status} {getIcon('IoIosArrowDown', 'Ionicons', 13, '')}
                                            </span>
                                            {selectedRowIndex === index && <div className='w-40 p-1 rounded-lg shadow-xl bg-bg-main border border-ngo-border absolute top-10 -right-6 z-10 flex flex-col gap-1'>
                                                {
                                                    KycStatusArray.map((item) => (
                                                        <div className={`w-full h-10 rounded-md hover:bg-slate-100 flex items-center px-3 ${item.disable ? 'opacity-80' : ''}`}
                                                            onClick={() => !item.disable && handleChangeStatus(item?.status, row?.NgoId, row?.AccountNumber)}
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
                                        <td className="px-4 py-2.5 text-sm min-w-36">{row.Date || '---'}</td>
                                        <td className="px-4 py-2.5 text-sm ">{row.UpiId || '---'}</td>
                                        <td className=" text-sm ">
                                            {row.QrCode != '' ? (
                                                <img
                                                    onClick={() => showPopUpImage(row.QrCode)}
                                                    src={row.QrCode} alt={row.NgoName}
                                                    className="w-8 h-8 rounded-full object-cover border cursor-pointer"
                                                />
                                            ) : (
                                                <p>----</p>
                                            )}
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
        </div>
    );
}
export default BankKycDetails;