import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router';
import { lazy, Suspense } from 'react';

import { CitiesProvider } from './contexts/CitiesContext';
import FackAuthProvider from './contexts/FackAuth';
import RequierdAuth from './pages/RequierdAuth';

// import AppLayout from './pages/AppLayout';
// import Homepage from './pages/Homepage';
// import Login from './pages/Login';
// import PageNotFound from './pages/PageNotFound';
// import Pricing from './pages/Pricing';
// import Product from './pages/Product';

const Homepage = lazy(() => import('./pages/Homepage'));
const Product = lazy(() => import('./pages/Product'));
const Pricing = lazy(() => import('./pages/Pricing'));
const Login = lazy(() => import('./pages/Login'));
const AppLayout = lazy(() => import('./pages/AppLayout'));
const PageNotFound = lazy(() => import('./pages/PageNotFound'));

import AppNav from './components/AppNav';
import City from './components/City';
import CityList from './components/CityList';
import CountryList from './components/CountryList';
import Form from './components/Form';
import Logo from './components/Logo';
import Map from './components/Map';
import Sidebar from './components/Sidebar';
import SpinnerFullPage from './components/SpinnerFullPage';

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <FackAuthProvider>
          <Suspense fallback={<SpinnerFullPage />}>
            <Routes>
              <Route path="/" element={<Homepage />} />
              <Route path="pricing" element={<Pricing />} />
              <Route path="product" element={<Product />} />
              <Route path="login" element={<Login />} />
              <Route
                path="app"
                element={
                  <RequierdAuth>
                    <CitiesProvider>
                      <AppLayout>
                        <Sidebar>
                          <Logo />
                          <AppNav />
                          <Outlet />
                        </Sidebar>
                        <Map />
                      </AppLayout>
                    </CitiesProvider>
                  </RequierdAuth>
                }
              >
                <Route index element={<Navigate replace to="cities" />} />
                <Route path="cities" element={<CityList />} />
                {/* shoulde but the / before the :  */}
                <Route path="cities/:cityId" element={<City />} />
                <Route path="countries" element={<CountryList />} />
                <Route path="form" element={<Form />} />
              </Route>
              <Route path="*" element={<PageNotFound />} />
            </Routes>
          </Suspense>
        </FackAuthProvider>
      </BrowserRouter>
    </div>
  );
};

export default App;
