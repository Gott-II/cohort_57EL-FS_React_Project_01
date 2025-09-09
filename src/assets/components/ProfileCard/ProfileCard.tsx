import React from 'react';

interface ProfileCardProps {
  avatar: string;
  name: string;
  description: string;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ avatar, name, description }) => {
  return (
    <div className="profile-card">
      <img src={avatar} alt="User avatar" />
      <h2>{name}</h2>
      <p>{description}</p>
    </div>
  );
};

export default ProfileCard;
