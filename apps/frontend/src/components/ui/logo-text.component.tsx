import React from 'react';
import clsx from 'clsx';

const imageClass = 'h-[33px] w-auto';

export const LogoTextComponent = ({
  variant = 'auto',
}: {
  variant?: 'auto' | 'white' | 'black';
} = {}) => {
  const white = '/brand/socialmkt/socialmkt-horizontal-blanco.png';
  const black = '/brand/socialmkt/socialmkt-horizontal-negro.png';

  if (variant === 'white') {
    return (
      <img
        src={white}
        width={101}
        height={33}
        alt="SocialMKT"
        className={imageClass}
      />
    );
  }

  if (variant === 'black') {
    return (
      <img
        src={black}
        width={101}
        height={33}
        alt="SocialMKT"
        className={imageClass}
      />
    );
  }

  return (
    <span className="inline-flex items-center">
      <img
        src={black}
        width={101}
        height={33}
        alt="SocialMKT"
        className={clsx(imageClass, 'block dark:hidden')}
      />
      <img
        src={white}
        width={101}
        height={33}
        alt="SocialMKT"
        className={clsx(imageClass, 'hidden dark:block')}
      />
    </span>
  );
};
