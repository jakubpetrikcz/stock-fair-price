import { useState } from 'react';
import {
  FAVICON,
  SIDEBAR_COLLAPSE_ICON,
  SIDEBAR_EXPAND_ICON,
} from '../../constants';

type SidebarToggleButtonProps = {
  isOpen: boolean;
  onClick: () => void;
};

export const SidebarToggleButton = ({
  isOpen,
  onClick,
}: SidebarToggleButtonProps) => {
  const [isHovering, setIsHovering] = useState(false);

  const handleClick = () => {
    setIsHovering(false);
    onClick();
  };

  return (
    <button
      onClick={handleClick}
      className='cursor-pointer border-0 p-2.5 hover:bg-purple-100 hover:rounded-2xl'
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <img
        src={
          isOpen
            ? SIDEBAR_EXPAND_ICON
            : isHovering
              ? SIDEBAR_COLLAPSE_ICON
              : FAVICON
        }
        alt='sidebar toggle icon'
        className='w-5 h-5'
      />
    </button>
  );
};
