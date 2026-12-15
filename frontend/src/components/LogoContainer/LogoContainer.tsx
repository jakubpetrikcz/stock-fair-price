import { Link } from 'react-router';
import type { Dispatch, SetStateAction } from 'react';
import { SidebarToggleButton } from '../SidebarToggleButton/SidebarToggleButton';
import { FAVICON } from '../../constants';

type LogoContainerProps = {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
};

export const LogoContainer = ({ isOpen, setIsOpen }: LogoContainerProps) => {
  const toggleSidebar = () => {
    setIsOpen((prevState) => !prevState);
  };

  return (
    <div className='flex items-center justify-between mb-5'>
      {isOpen && (
        <Link to='/' className='p-2.5'>
          <img src={FAVICON} alt='logo' className='w-5 h-5' />
        </Link>
      )}
      <SidebarToggleButton isOpen={isOpen} onClick={toggleSidebar} />
    </div>
  );
};
