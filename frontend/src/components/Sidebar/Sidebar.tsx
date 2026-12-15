import { useState } from 'react';
import { NavMenu } from '../NavMenu/NavMenu';
import classNames from 'classnames';
import { LogoContainer } from '../LogoContainer/LogoContainer';
import {
  useGetProfileQuery,
  useLogoutUserMutation,
} from '../../stores/service/authApi';
import { useNavigate } from 'react-router';
import { LOGOUT_ICON, USER_ICON } from '../../constants';

export const Sidebar = () => {
  const { data: user } = useGetProfileQuery();
  const [isOpen, setIsOpen] = useState(true);
  const navigate = useNavigate();

  const [logoutUser] = useLogoutUserMutation();

  const handleLogout = async () => {
    await logoutUser().unwrap();

    navigate('/');
  };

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
      <div
        className={classNames('flex flex-col items-center gap-2', {
          'flex-row justify-between': isOpen,
          'justify-center': !isOpen,
        })}
      >
        {user && (
          <div className='flex items-center gap-2'>
            <img src={USER_ICON} alt='profile' className='w-8 h-8' />
            {isOpen && user.name}
          </div>
        )}
        <button
          onClick={handleLogout}
          className='cursor-pointer p-1 hover:bg-purple-100 hover:rounded-2xl'
        >
          <img src={LOGOUT_ICON} alt='logout' className='w-8 h-8' />
        </button>
      </div>
    </div>
  );
};
