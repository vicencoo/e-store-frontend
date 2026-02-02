import { BrowserRouter } from 'react-router-dom';
import { ScrollToTop } from '../utils/ScrollToTop';
import { AppRoutes } from './AppRoutes';

export const App = () => (
  <BrowserRouter>
    <ScrollToTop />
    <AppRoutes />
  </BrowserRouter>
);
