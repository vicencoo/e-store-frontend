import { Outlet } from 'react-router-dom';
import { SIDEBAR_ITEMS } from '../utils/index';
import { Footer } from './Footer';
import { Header } from './header/Header';
import { Sidebar } from './sidebar/Sidebar';
import FavoritesProvider from '../context/favoriteContext/FavoritesProvider';
import CartProvider from '../context/cartContext/CartProvider';
import BannerBrandProvider from '../context/bannerBrandsContext/BannerBrandProvider';

export const Layout = () => {
  return (
    <FavoritesProvider>
      <CartProvider>
        <BannerBrandProvider>
          <div className='flex flex-col min-h-screen'>
            <Header />

            <div className='flex flex-1'>
              <Sidebar items={SIDEBAR_ITEMS} />

              <main className='flex-1'>
                <Outlet />
              </main>
            </div>

            <Footer />
          </div>
        </BannerBrandProvider>
      </CartProvider>
    </FavoritesProvider>
  );
};
