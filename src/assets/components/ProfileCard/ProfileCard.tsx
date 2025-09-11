import React from 'react';
import style from './ProfileCard.module.css';

interface ProfileCardProps {
  avatar: string;
  name: string;
  description: string;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ avatar, name, description }) => {
  return (
    <div className={style.container}>
      <img src={avatar} alt={"Benutzerbild von " + name} />
      <h2>{name}</h2>
      <p>{description}</p>
    </div>
  );
};

export default ProfileCard;

