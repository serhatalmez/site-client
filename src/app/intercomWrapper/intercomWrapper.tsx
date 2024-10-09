"use client";
import { useEffect } from 'react'; // useEffect ensures code runs only when component mounts
import Intercom from '@intercom/messenger-js-sdk'; // Intercom SDK
import { useAppContext } from "@/contexts/AppContext";

const IntercomWrapper = () => {
    const { me } = useAppContext(); // Get the logged-in user info

    useEffect(() => {
        console.log(me)
        if (me) {
            Intercom({
                app_id: 'deg4xvvh',
                user_id: me.steamId, // Assign Intercom user ID from 'me'
                name: me.displayName,  // Assign the user name from 'me'
                email: 'test mail', // Optional: add if email is available
                created_at: 1234567890,
                // created_at: Math.floor(new Date(me.createdAt).getTime() / 1000), // Optional: Add creation timestamp if available
            });
        }
    }, [me]); // Re-run this effect if 'me' changes

    return null; // No need to render any DOM elements
};

export default IntercomWrapper;
