"use client"

import './Toggle.scss';
import {Button} from "@/components/Button";

const Toggle: React.FC<{ toggle: boolean, handleToggle: () => void }> = ({ toggle, handleToggle }) => {
    return (
        <Button className={`toggle`}
            onClick={handleToggle}>
            {toggle ? 'ON' : 'OFF'}
            <div className={`switch ${toggle && 'active'}`}>
                <span></span>
            </div>
        </Button>
    );
}

export default Toggle;
