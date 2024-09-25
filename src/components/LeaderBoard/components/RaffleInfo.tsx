import React from "react";

import "@/components/LeaderBoard/components/RaffleInfo.scss";

interface RaffleInfoProps {
  onFetchRaffle: () => void;
}

const RaffleInfo: React.FC<RaffleInfoProps> = ({ onFetchRaffle }) => {
  return (
    <div className="raffle-info">
      <h2>RAFFLE LEADERBOARD</h2>
      <div className="raffle-box">
        <img src="/path/to/raffle-box-image.png" alt="Raffle box" />
      </div>
      <button className="view-ticket-info">VIEW TICKET INFO</button>
      <div className="timer">
        <span>24</span>
        <span>Days</span>
        <span>0</span>
        <span>Hours</span>
        <span>48</span>
        <span>Minutes</span>
        <span>18</span>
        <span>Seconds</span>
      </div>
      <button className="fetch-raffle" onClick={onFetchRaffle}>
        VIEW LAST RAFFLE
      </button>
    </div>
  );
};

export default RaffleInfo;
