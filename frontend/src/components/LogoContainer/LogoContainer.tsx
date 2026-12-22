import { Link } from 'react-router';
import { SidebarToggleButton } from '../SidebarToggleButton/SidebarToggleButton';
import { FAVICON } from '../../constants';

type LogoContainerProps = {
  isOpen: boolean;
  onToggle: () => void;
};

export const LogoContainer = ({ isOpen, onToggle }: LogoContainerProps) => {
  return (
    <div className='flex items-center justify-between mb-5'>
      {isOpen && (
        <Link to='/' className='p-2.5'>
          <img src={FAVICON} alt='logo' className='w-5 h-5' />
        </Link>
      )}
      <SidebarToggleButton isOpen={isOpen} onClick={onToggle} />
    </div>
  );
};
