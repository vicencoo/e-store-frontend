import { Route, Routes, useNavigate } from 'react-router-dom';
import { useLayoutEffect } from 'react';
import { setUpInterceptors } from '../api/axios';
import { Login } from '../pages/auth/login';
import { Signup } from '../pages/auth/signup';
import { ForgotPassword } from '../pages/auth/forgotPassword';
import { ResetPassword } from '../pages/auth/resetPassword';
import { About } from '../pages/client/about';
import { Contact } from '../pages/client/contact';
import { HowToOrder } from '../pages/client/howToOrder';
import { Payment } from '../pages/client/paymentInfo';
import { ProtectedRoute } from '../router/ProtectedRoute';
import { HomePage } from '../pages/client/homePage';
import { FilteredProducts } from '../pages/client/filteredProducts';
import { Cart } from '../pages/client/cart';
import { SuccessfulOrder } from '../pages/client/successful';
import { ProductManager } from '../pages/admin/productManager';
import { CategoryManager } from '../pages/admin/categoryManager';
import { ManageBrands } from '../pages/admin/brands';
import { ManageBanners } from '../pages/admin/banners';
import { AttributesManager } from '../pages/admin/attributes';
import { ProductPage } from '../pages/client/product';
import { UserProfilePage } from '../pages/client/userProfile';
import { Layout } from '../layouts/Layout';
import { PageNotFound } from '../pages/client/pageNotFound';
import { Categories } from '../pages/admin/categoriesPage';
import { Products } from '../pages/admin/productsPage';

export const AppRoutes = () => {
  const navigate = useNavigate();

  useLayoutEffect(() => {
    setUpInterceptors(navigate);
  }, [navigate]);

  return (
    <Routes>
      {/* Auth Routes */}
      <Route path='/login' element={<Login />} />
      <Route path='/sign-up' element={<Signup />} />
      <Route path='/forgot-password' element={<ForgotPassword />} />
      <Route path='/reset-password/:token' element={<ResetPassword />} />

      {/* Page Not Found */}
      <Route path='*' element={<PageNotFound />} />

      {/* Success Order */}
      <Route path='/success' element={<SuccessfulOrder />} />

      {/* Admin Routes */}
      <Route element={<Layout />}>
        <Route element={<ProtectedRoute />}>
          <Route path='/add-product' element={<ProductManager />} />
          <Route path='/manage-products' element={<Products />} />
          <Route
            path='/manage-products/edit-product/:id'
            element={<ProductManager />}
          />
          <Route path='/add-category' element={<CategoryManager />} />
          <Route path='/manage-categories' element={<Categories />} />
          <Route
            path='/manage-categories/edit-category/:id'
            element={<CategoryManager />}
          />
          <Route path='/manage-brands' element={<ManageBrands />} />
          <Route path='/manage-banners' element={<ManageBanners />} />
          <Route path='/manage-attributes' element={<AttributesManager />} />
        </Route>

        {/* User Routes */}
        <Route element={<ProtectedRoute role='user' />}>
          <Route path='/profile' element={<UserProfilePage />} />
        </Route>

        {/* Public Routes */}
        <Route path='/cart' element={<Cart />} />
        <Route path='/' element={<HomePage />} />
        <Route path='/view-product/:id' element={<ProductPage />} />
        <Route path='/products' element={<FilteredProducts />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/how-to-order' element={<HowToOrder />} />
        <Route path='/payment-info' element={<Payment />} />
      </Route>
    </Routes>
  );
};
