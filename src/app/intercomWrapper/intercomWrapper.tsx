"use client";
import { useEffect } from 'react'; // useEffect ensures code runs only when component mounts
import Intercom from '@intercom/messenger-js-sdk'; // Intercom SDK
import { useAppContext } from "@/contexts/AppContext";

const IntercomWrapper = () => {
    const { me } = useAppContext(); // Get the logged-in user info

    useEffect(() => {
        Intercom({
            app_id: 'deg4xvvh',
            user_id: me?.id,
            name: me?.displayName,  
        });
    }); 

    return null;
};

export default IntercomWrapper;
