import React from 'react';
import './Avatar.scss';
import {IBattleUser} from "@/features/battles/types";
import Image from 'next/image';
import ChipsIcon from '@/assets/icons/chips.svg';

interface AvatarProps {
    user?: IBattleUser;
    type?: string;
    won?: string;
}

const Avatar: React.FC<AvatarProps> = ({ user, type }) => {
    return (
        <div className={`avatar-holder ${type}`}>
            {
                user ? (
                    <>
                        <div>
                            <div className="scoped-avatar">
                                <Image src={user.avatar ? user.avatar : ''} alt="Avatar" className="avatar" width={32} height={32}/>
                            </div>
                            <div className="info">
                                <span>{user.display_name}</span>
                                {
                                    type !== 'drops-header' && (
                                        <span className="gradient-primary price">
                                            <ChipsIcon />
                                            {user.total_won}
                                        </span>
                                    )
                                }
                            </div>
                        </div>
                        {
                            type === 'drops-header' && (
                                <span className="gradient-primary price">
                                    <ChipsIcon />
                                    {user.total_won}
                                </span>
                            )
                        }
                    </>
                ) : (
                    <div className="loading">
                        <div className="scoped-avatar">
                            <div className="loader"></div>
                        </div>
                        <div className="info">
                            <span>Waiting for player...</span>
                            {
                                type !== 'drops-header' && (
                                    <span className="price gradient-primary">
                                        <ChipsIcon />
                                        0.00
                                    </span>
                                )
                            }
                        </div>
                    </div>
                )
            }
        </div>
    );
};

export default Avatar;
