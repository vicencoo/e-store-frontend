import { FloatingProductIcons } from '../floatingProductIcons/FloatingProductIcons';
import { AuthPageProps } from './types.js';

export const AuthPage = ({
  showFloatingIcons = true,
  children,
}: AuthPageProps) => {
  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden'>
      <div
        className={`grid ${
          showFloatingIcons ? 'lg:grid-cols-2' : 'lg:grid-cols-1'
        } min-h-screen`}
      >
        {showFloatingIcons && (
          <div className='relative hidden lg:flex items-center justify-center p-8'>
            <FloatingProductIcons />
          </div>
        )}

        {children}
      </div>
    </div>
  );
};
