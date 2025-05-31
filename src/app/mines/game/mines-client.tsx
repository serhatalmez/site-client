import React from 'react'
import MinesGameContainer from './mines-game-container';
import MinesHeader from './header/mines-header';
import MinesBetContainer from './bet-input/mines-bet-container';

function MinesClient() {
  return (
    <div className="relative gap-3 md:gap-6 flex size-full flex-col xl:px-24 px-0 transition-all">
      <MinesHeader />
    <div className="flex flex-1 items-center md:items-start flex-col  md:flex-row justify-center gap-0 md:gap-4  transition-all">
    <MinesBetContainer />
    <MinesGameContainer />
    </div>

    </div>
  );
}

export default MinesClient;
