import { useState } from 'react';

const AvatarUpload = () => {
  const [avatar, setAvatar] = useState(null);

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (file) setAvatar(URL.createObjectURL(file));
  };

  return (
    <div className="text-center mt-4">
      <input type="file" accept="image/*" onChange={handleChange} className="hidden" id="avatar" />
      <label htmlFor="avatar" className="cursor-pointer">
        <img
          src={avatar || 'https://via.placeholder.com/120'}
          alt="User Avatar"
          className="rounded-full w-28 h-28 mx-auto object-cover border-4 border-blue-400"
        />
        <p className="text-sm text-gray-500 mt-2">Click to upload</p>
      </label>
    </div>
  );
};

export default AvatarUpload;
