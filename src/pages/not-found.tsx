import { useLocation, Link } from 'react-router-dom';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';

/**
 * 404 Not Found page component
 */
const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    if (import.meta.env.DEV) {
      console.warn('404 Error: User attempted to access non-existent route:', location.pathname);
    }
  }, [location.pathname]);

  return (
    <div className='flex min-h-screen items-center justify-center bg-muted p-4'>
      <div className='text-center space-y-4'>
        <h1 className='text-6xl font-bold text-destructive'>404</h1>
        <h2 className='text-2xl font-semibold'>Page Not Found</h2>
        <p className='text-xl text-muted-foreground'>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to='/'>
          <Button className='mt-4'>Return to Home</Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
