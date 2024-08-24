import React from 'react';
import './Avatar.scss';

interface AvatarProps {
    avatar: string;
}

const Avatar: React.FC<AvatarProps> = ({ avatar }) => {
    return (
        <div className="scoped-avatar">
            <img src={avatar} alt="Avatar" className="avatar" />
        </div>
    );
};

export default Avatar;
