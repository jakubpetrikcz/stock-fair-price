import { useState } from 'react';
import { NavMenu } from '../NavMenu/NavMenu';
import classNames from 'classnames';
import { LogoContainer } from '../LogoContainer/LogoContainer';
import { useGetProfileQuery } from '../../stores/service/authApi';
import { Profile } from '../Profile/Profile';

export const Sidebar = () => {
  const { data: user } = useGetProfileQuery();
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div
      className={classNames(
        'w-full max-w-fit min-h-svh px-5 py-8 z-10 shadow-2xl bg-white flex flex-col justify-between',
        {
          'min-w-62.5': isOpen,
        },
      )}
    >
      <div>
        <LogoContainer isOpen={isOpen} setIsOpen={setIsOpen} />
        <NavMenu isOpen={isOpen} />
      </div>
      {user && <Profile user={user} isOpen={isOpen} />}
    </div>
  );
};
