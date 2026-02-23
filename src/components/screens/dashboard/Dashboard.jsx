import React, { useEffect, useState } from 'react'
import CustomDashCard from '../../custom/CustomDashCard'
import { useDispatch } from 'react-redux'
import { setTitle } from '../../../redux/themeSlice'
import Chart from '../../chart/Chart'
import MyPieChart from '../../chart/PieChart'
import BarChart from '../../chart/BarChart'
import { getDashdata } from '../../helper/CallApis'
import { useNavigate } from 'react-router-dom'

// Access the Redux store state directly

const Dashboard = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [dashData, setdashData] = useState({});
    useEffect(() => {
        const fetchData = async () => {
            const data = await getDashdata(navigate);
            setdashData(data);
            dispatch(setTitle({ title: "Dashboard" }));
        };
        fetchData();
    }, []);

    const TotalNgos = dashData?.totalNgo;
    const TotalDonation = dashData?.totalDonation;
    const TotalUsers = dashData?.totalUsers;
    const totalUrgent = dashData?.totalUrgent;
    const userData = dashData?.user_data;
    const ngoData = dashData?.ngo_data;
    const donationdata = dashData?.donation;
    return (
        <div className='w-full h-full bg-bg-container md:px-7 md:py-5 overflow-auto'>
            <div className="w-full py-5 flex justify-between gap-4 flex-wrap m-auto ">
                <CustomDashCard
                    title="Total NGO's"
                    numberdata={TotalNgos}
                    icName="BsBuildings"
                    icName2="Bootstrap Icons 2"
                    bgColor="#00C689"
                    iColor='#00C689'
                    iconSize='23'
                />
                <CustomDashCard
                    title="Total Donation"
                    numberdata={TotalDonation}
                    icName="LuIndianRupee"
                    icName2="Font Awesome 8"
                    bgColor="#00C689"
                    iColor='#00C689'
                    iconSize='25'
                />
                <CustomDashCard
                    title="Total Users"
                    numberdata={TotalUsers}
                    icName="LuUsers"
                    icName2="Lucide"
                    bgColor="#00C689"
                    iColor='#00C689'
                    iconSize='23'
                />
                <CustomDashCard
                    title="Total Urgents"
                    numberdata={totalUrgent}
                    icName="MdEvent"
                    icName2="MaterialIcons"
                    bgColor="#3B82F6"
                    iColor="#FFFFFF"
                    iconSize="22"
                />
            </div>
            <div className='w-full flex items-center justify-between flex-wrap gap-3 mb-5 box-border'>
                <div className='rounded-xl p-3 lg:w-[48%] w-full m-auto bg-shade' >
                    <Chart dates={userData} ngosData={ngoData} />
                </div>
                <div className='bg-shade rounded-xl p-7 lg:w-[48%] w-full m-auto h-[420px]'>
                    <MyPieChart piedata={dashData} />
                </div>
                <div className='rounded-xl p-3 mt-2 lg:w-[98%] w-full m-auto bg-shade' >
                    <BarChart dates={donationdata} />
                </div>
            </div>
        </div>
    )
}

export default Dashboard