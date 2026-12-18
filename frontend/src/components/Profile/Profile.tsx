import { useRef, useState } from 'react';
import { LOGOUT_ICON, USER_ICON } from '../../constants';
import type { User } from '../../types/auth';
import { useLogoutUserMutation } from '../../stores/service/authApi';
import { useNavigate } from 'react-router';
import { Portal } from '../ui/Portal/Portal';
import classNames from 'classnames';

type ProfileProps = {
  user: User;
  isOpen: boolean;
};

export const Profile = ({ user, isOpen }: ProfileProps) => {
  const [position, setPosition] = useState<{
    top: number;
    left: number;
    height: number;
  }>({ top: 0, left: 0, height: 0 });
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const [logoutUser] = useLogoutUserMutation();

  const handleLogout = async () => {
    await logoutUser().unwrap();

    navigate('/');
  };

  const openDetail = () => {
    if (ref.current) {
      const position = ref.current.getBoundingClientRect();
      setPosition({
        top: position.top,
        left: position.left,
        height: position.height,
      });
    }

    setIsDetailOpen(true);
  };

  return (
    <div className='relative'>
      <div
        className={classNames(
          'flex items-center hover:bg-purple-100 hover:rounded-2xl cursor-pointer p-2.5',
          {
            'gap-2': isOpen,
          },
        )}
        onClick={openDetail}
        ref={ref}
      >
        <img src={USER_ICON} alt='profile' className='w-5 h-5' />
        <p className='text-sm'>{isOpen && user.name}</p>
      </div>
      {isDetailOpen && (
        <Portal>
          <div
            className='fixed top-0 left-0 w-full h-full z-50'
            onClick={() => setIsDetailOpen(false)}
          ></div>
          <div
            style={{
              top: position.top - position.height,
              left: position.left,
            }}
            className='absolute min-w-56 rounded-2xl p-2 shadow-2xl z-50 -mt-4 bg-white'
          >
            <button
              onClick={handleLogout}
              className='cursor-pointer p-2.5 hover:bg-purple-100 hover:rounded-2xl flex items-center gap-2 w-full'
            >
              <img src={LOGOUT_ICON} alt='logout' className='w-5 h-5' />
              <p className='text-sm'>Logout</p>
            </button>
          </div>
        </Portal>
      )}
    </div>
  );
};
