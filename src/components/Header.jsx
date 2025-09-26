import React from 'react';

const Header = ({ profile }) => {
  return (
    <div className="text-center text-white">
      {/* Avatar */}
      <div className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-white shadow-lg overflow-hidden bg-white">
        <img
          src={profile.avatar}
          alt={profile.name}
          className="w-full h-full object-cover"
        />
      </div>

     
      <h1 className="text-2xl font-bold mb-2">
        {profile.name}
      </h1>

     
      <p className="text-lg opacity-90">
        {profile.bio}
      </p>
    </div>
  );
};

export default Header;
