import { lazy, Suspense } from 'react';
import { Provider } from 'react-redux';
import { store } from './Store/store';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import PageLoader from './Components/PageLoader';
import App from './App';
import RoleProtectedRoute from './Components/RoleProtectedRoute';
import Unauthorized from './Components/unauthorized';
import NotFound from './Components/AdminComponents/PageNotFound';
import { createRoot } from 'react-dom/client';
import "./index.css"
import ProfilePgae from './Pages/UsersPages/ProfilePgae';

const AdminSettings = lazy(() => import('./Components/AdminComponents/AdminSettings'));
const AdminLogin = lazy(() => import('./Components/AdminComponents/AdminLogin'));
const AdminSignUp = lazy(() => import('./Components/AdminComponents/AdminSingUp'));
const AdminDashBoard = lazy(() => import('./Components/AdminComponents/AdminDashBoard'));

const Admin_Theatres = lazy(() => import('./Components/AdminComponents/Admin_Theatres'));
const TheatreApprovalRequest = lazy(() => import('./Components/AdminComponents/TheatreApprovalRequest '));
const Screens = lazy(() => import('./Components/AdminComponents/AdminScreens'));
const AdminMovies = lazy(() => import('./Components/AdminComponents/AdminMovies'));
const Shows = lazy(() => import('./Components/AdminComponents/Shows'));
const Bookings = lazy(() => import('./Components/AdminComponents/Bookings'));
const Customers = lazy(() => import('./Components/AdminComponents/Customers'));
const Revenue = lazy(() => import('./Components/AdminComponents/Revenue'));

const PlatformAdminDashboard = lazy(() => import('./Components/PlatFormAdminComponents/PlatformAdminDashboard'));

const Test = lazy(() => import('./Components/UserComponents/UserHome'));
const UserSignup = lazy(() => import('./Components/UserComponents/UserSignup'));
const UserSignin = lazy(() => import('./Components/UserComponents/UserSignin'));

const UserMovies = lazy(() => import('./Pages/UsersPages/UserMovies'));
const Theater = lazy(() => import('./Pages/UsersPages/Theater'));
const UserGroupBooking = lazy(() => import('./Pages/UsersPages/UserGroupBooking'));
const Booking = lazy(() => import('./Pages/UsersPages/Booking'));

createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>

        <Routes >
          <Route element={<RoleProtectedRoute allowedRoles={["User"]} />}>
            <Route path='/' element=

              {<App />}></Route>
            <Route path='/explore/home' element=

              {<Test />}></Route>
            <Route path='/explore/Movies' element=

              {<UserMovies />}></Route>
            <Route path='/explore/Theatres' element=

              {<Theater />}></Route>
            <Route path='/user/GroupBooking' element=

              {<UserGroupBooking />}></Route>
            <Route path='/user/Booking' element=

              {<Booking />}></Route>
            <Route path='/user/Profile' element=

              {<ProfilePgae />}></Route>



          </Route>







          <Route path='/unauthorized' element=

            {<Unauthorized />}></Route>
          <Route path='*' element=

            {<NotFound />}></Route>


          {/* PAdmin Routes*/}
          <Route element={<RoleProtectedRoute allowedRoles={["Admin"]} />}>
            <Route path='/PlatformAdminDashboard' element={<PlatformAdminDashboard></PlatformAdminDashboard>} ></Route>
          </Route>





          {/* Login Routes */}
          <Route path='/user/login' element={<UserSignin />} />
          <Route path='/user/register' element={<UserSignup />} />
          <Route path='/admin/login' element={<AdminLogin />} />
          <Route path='/admin/signup' element={<AdminSignUp />} />

          {/* Admin Routes */}
          <Route element={<RoleProtectedRoute allowedRoles={["Admin"]} />}>

            <Route path='/admin/Dashboard' element={<AdminDashBoard />} />
            <Route path='/admin/Settings' element={<AdminSettings />} />

            <Route path='/admin/Theatres' element={<Admin_Theatres />} />

            <Route path='/admin/TheatreApprovalStatus' element={<TheatreApprovalRequest />} />

            <Route path='/admin/Screens' element={<Screens />} />

            <Route path='/admin/Movies' element={<AdminMovies />} />

            <Route path='/admin/Shows' element={<Shows />} />

            <Route path='/admin/Bookings' element={<Bookings />} />

            <Route path='/admin/Customers' element={<Customers />} />

            <Route path='/admin/Revenue' element={<Revenue />} />

          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter >
  </Provider>

)
