import React from 'react'
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom'
import Layout from '../layout/Layout'
import Dashboard from '../screens/dashboard/Dashboard'
import Users from '../screens/users/Users'
import Login from '../authentication/Login'
import SignUp from '../authentication/SignUp'
import Forgot from '../authentication/Forgot'
import UpdatePassword from '../authentication/UpdatePassword'
import UserLinks from '../screens/users/UsersDetails/UserLinks'
import PrivacyPolicy from '../screens/settings/PrivacyPolicy'
import AdminTable from '../screens/security/AdminTable'
import Ngolist from '../screens/ngo/Ngolist'
import DonationLinks from '../screens/donationhistory/donationlinks/Donationlinks'
import Ngolinks from '../screens/ngo/ngodetails/Ngolinks'
import UrgentLinks from '../screens/NgoUrgentNeed/urgentlinks/Urgentlinks'
import BankKycDetails from '../screens/bankkycdetails/BankKycDetails'
import UrgentProfilelinks from '../screens/NgoUrgentNeed/urgentprofilelinks/UrgentProfilelinks'
import { isTabAssign } from '../helper/Helper'
import { useSelector } from 'react-redux'
import DataNotFound from '../screens/datanotfound/DataNotFound'
import ProtectedRoute from './ProtectRoute'
import DonationLimit from '../screens/settings/DonationLimit'
import DonationSubtypes from '../screens/settings/DonationSubtype'

const MainNavigation = () => {
    const assignedRoutes = useSelector((state) => {
        const routesArray = state?.Token?.userRoutes;
        return Array.isArray(routesArray) && routesArray[0]?.routes
            ? routesArray[0].routes
            : [];
    });
    const adminRole = useSelector((state) => state?.Token?.userDetails?.role || "");

    const Layouts = () => {
        return (
            <>
                <div>
                    <Layout >
                        <Outlet />
                    </Layout>
                </div>
            </>
        )
    }

    return (
        <>
            <BrowserRouter basename='/prayhumanityadmin'>
                <Routes>
                    <Route element={<ProtectedRoute />}>
                        <Route element={<Layouts />} >
                            {isTabAssign(assignedRoutes, adminRole, 1) ? <Route path='/' element={<Dashboard />} /> : <Route path='/' element={<DataNotFound />} />}
                            {isTabAssign(assignedRoutes, adminRole, 2) ? <Route path='/users' element={<Users />} /> : <Route path='/users' element={<DataNotFound />} />}
                            {isTabAssign(assignedRoutes, adminRole, 2) ? <Route path='/users/details' element={<UserLinks />} /> : <Route path='/users/details' element={<DataNotFound />} />}
                            {isTabAssign(assignedRoutes, adminRole, 3) ? <Route path='/ngo' element={<Ngolist />} /> : <Route path='/ngo' element={<DataNotFound />} />}
                            {isTabAssign(assignedRoutes, adminRole, 3) ? <Route path='/ngo/details' element={<Ngolinks />} /> : <Route path='/ngo/details' element={<DataNotFound />} />}
                            {isTabAssign(assignedRoutes, adminRole, 4) ? <Route path='/urgent/details' element={<UrgentProfilelinks />} /> : <Route path='/urgent/details' element={<DataNotFound />} />}
                            {isTabAssign(assignedRoutes, adminRole, 4) ? <Route path='/urgent' element={<UrgentLinks />} /> : <Route path='/urgent' element={<DataNotFound />} />}
                            {isTabAssign(assignedRoutes, adminRole, 5) ? <Route path='/donationhistory' element={<DonationLinks />} /> : <Route path='/donationhistory' element={<DataNotFound />} />}
                            {isTabAssign(assignedRoutes, adminRole, 6) ? <Route path='/bankkycdetail' element={<BankKycDetails />} /> : <Route path='/bankkycdetail' element={<DataNotFound />} />}
                            {isTabAssign(assignedRoutes, adminRole, 7) ? <Route path='/settings/privacy' element={<PrivacyPolicy />} /> : <Route path='/settings/privacy' element={<DataNotFound />} />}
                            {isTabAssign(assignedRoutes, adminRole, 9) ? <Route path='/settings/donationlimit' element={<DonationLimit />} /> : <Route path='/settings/donationlimit' element={<DataNotFound />} />}
                            {isTabAssign(assignedRoutes, adminRole, 10) ? <Route path='/settings/donationsubtype' element={<DonationSubtypes />} /> : <Route path='/settings/donationlimit' element={<DataNotFound />} />}
                            {isTabAssign(assignedRoutes, adminRole, 8) ? <Route path='/security/adminusers' element={<AdminTable />} /> : <Route path='/security/adminusers' element={<DataNotFound />} />}
                        </Route>
                    </Route>
                    <Route path='/login' element={<Login />} />
                    <Route path='/signup' element={<SignUp />} />
                    <Route path='/forgot' element={<Forgot />} />
                    <Route path='/updatepassword' element={<UpdatePassword />} />
                </Routes>
            </BrowserRouter>
        </>
    )
}

export default MainNavigation