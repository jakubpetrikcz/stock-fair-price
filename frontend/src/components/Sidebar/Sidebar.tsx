import { useState } from 'react';
import { NavMenu } from '../NavMenu/NavMenu';
import classNames from 'classnames';
import { LogoContainer } from '../LogoContainer/LogoContainer';
import { useGetProfileQuery } from '../../stores/service/authApi';
import { Profile } from '../Profile/Profile';

export const Sidebar = () => {
  const { data: user } = useGetProfileQuery();
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => {
    setIsOpen((previousIsOpen) => !previousIsOpen);
  };

  return (
    <div className='w-20 shrink-0 md:w-auto'>
      <div
        className={classNames(
          'fixed inset-y-0 left-0 z-20 min-h-svh shrink-0 overflow-hidden px-5 py-8 shadow-2xl bg-white flex flex-col justify-between transition-[width] duration-300 ease-in-out md:static md:z-10',
          {
            'w-62.5': isOpen,
            'w-20': !isOpen,
          },
        )}
      >
        <div>
          <LogoContainer isOpen={isOpen} onToggle={toggleSidebar} />
          <NavMenu isOpen={isOpen} />
        </div>
        {user && <Profile user={user} isOpen={isOpen} />}
      </div>
    </div>
  );
};
