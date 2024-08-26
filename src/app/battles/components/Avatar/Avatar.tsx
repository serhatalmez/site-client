import React from 'react';
import './Avatar.scss';

interface AvatarProps {
    avatar?: string;
    display_name?: string;
    won?: string;
    type?: string;
}

const Avatar: React.FC<AvatarProps> = ({ avatar, display_name, won, type }) => {
    return (
        <div className={`avatar-holder ${type}`}>
            <div>
                <div className="scoped-avatar">
                    <img src={avatar} alt="Avatar" className="avatar" />
                </div>
                <div className="info">
                    <span>{display_name}</span>
                    {
                        type !== 'drops-header' && (
                            <span className="gradient-primary price">
                                <img src="/assets/img/app/chips.svg" alt="Chips" />
                                {won}
                            </span>
                        )
                    }
                </div>
            </div>
            {
                type === 'drops-header' && (
                    <span className="gradient-primary price">
                        <img src="/assets/img/app/chips.svg" alt="Chips" />
                        {won}
                    </span>
                )
            }
        </div>
    );
};

export default Avatar;
