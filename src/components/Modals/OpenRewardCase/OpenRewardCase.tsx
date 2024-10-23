"use client";

import React, { useEffect, useMemo, useState } from "react";

import { Modal } from "@/components/Modal";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";

import "@/components/Modals/OpenRewardCase/OpenRewardCase.scss";
import Image from "next/image";
// import Spinner from "@/app/battles/components/Spinner/Spinner";
import { Button } from "@/components/Button";
import ItemCard from "@/app/battles/components/ItemCard/ItemCard";
import Spinner from "@/app/battles/components/Spinner/Spinner";
import { IBattleUser, ICase } from "@/features/battles/types";
import { useAppContext } from "@/contexts/AppContext";
import {redeemRakeCase} from "@/features/reward/domains";



const chipsItems = [
  {
    odds: 0,
    ticketEnd: 0,
    ticketStart: 0,
    id: 0,
    name: "GOLD",
    imageUrl:
      "https://s3.amazonaws.com/cdn.csgold.bet/assets/img/app/chips-large.png",
    rarity: "rare",
    price: 0.5,
  },
  {
    odds: 0,
    ticketEnd: 0,
    ticketStart: 0,
    id: 1,
    name: "GOLD",
    imageUrl:
      "https://s3.amazonaws.com/cdn.csgold.bet/assets/img/app/chips-large.png",
    rarity: "rare",
    price: 1,
  },
  {
    odds: 0,
    ticketEnd: 0,
    ticketStart: 0,
    id: 2,
    name: "GOLD",
    imageUrl:
      "https://s3.amazonaws.com/cdn.csgold.bet/assets/img/app/chips-large.png",
    rarity: "rare",
    price: 2.5,
  },
  {
    odds: 0,
    ticketEnd: 0,
    ticketStart: 0,
    id: 3,
    name: "GOLD",
    imageUrl:
      "https://s3.amazonaws.com/cdn.csgold.bet/assets/img/app/chips-large.png",
    rarity: "rare",
    price: 5,
  },
  {
    odds: 0,
    ticketEnd: 0,
    ticketStart: 0,
    id: 4,
    name: "GOLD",
    imageUrl:
      "https://s3.amazonaws.com/cdn.csgold.bet/assets/img/app/chips-large.png",
    rarity: "rare",
    price: 10,
  },
];

const OpenRewardCase = () => {
  const { openedModals, toggleModal, data } = useModalContext();
  const [caseId, setCaseId] = useState(1);
  const { me } = useAppContext();
  const [currentRound, setCurrentRound] = useState(-1);
  // const {
  //   redeemRakeCaseForUser,
  //   redeemRakeCaseForUserResponse,
  //
  // } = redeemRakeCase();
  const redeemRakeCaseForUser = async () => {
    // setLoading(true);
    redeemRakeCase().then((res) => {
        console.log("Rakeback case opened", res);
    })
    // setLoading(false);
  };

  const [winningItem, setWinningItem] = useState(  {});
  const [crate, setCrate] = useState<ICase>();
  // Maybe use this for switching between rakeback and rank cases
  const [type, setType] = useState("rakeback");
  //
  // const useFillDummyItems = useMemo(() => {
  //
  // })


  // const useCaseItems = useMemo(() => {
  // }, []);
  // console.log("data", data);
  //
  // const openRewardCase = () => {
  //
  // }
  // useEffect(() => {
  //
  // }, []);

  useEffect(() => {

    if (data[EModalType.OPEN_REWARD_CASE]) {
      setCrate(data[EModalType.OPEN_REWARD_CASE].response.data.rakeCase)

    }
  }, [data]);

  const openRewardCase = (caseId: number) => {
    // open case here and update the data for the spinner
    setCurrentRound(0)

    // setWinningItem()
  }

  // const handleRedeemRakeCase = async () => {
  //   await redeemRakeCaseForUser();
  //   // setRakebackOpened(false);
  // };

  // const openRakebackCase = () => {
  //   handleRedeemRakeCase().then(() => {
  //     console.log("Rakeback case opened");
  //   })
  // }

  // useEffect(() => {
  //   console.log(redeemRakeCaseForUserResponse)
  // }, [redeemRakeCaseForUserResponse]);



  // useEffect(() => {
  //   console.log(crate)
  // }, [crate]);

  return (
    <Modal
      className="scoped-class-modal-open-reward-case"
      isOpen={openedModals.OPEN_REWARD_CASE === true}
      onClose={() => toggleModal(EModalType.OPEN_REWARD_CASE, "close")}
      showHeader={false}
    >
      <div className="rewards-container">
        <div className="header">
          <div className="ellipse" />
          <div className="content">
            <h2>RAKEBACK CASE</h2>
            <Image
              src="/assets/img/rewards/rakeback-case.png"
              alt="Rakeback Case"
              width={200}
              height={150}
            />
          </div>
          <div className="gradient-bg" />
        </div>
        <Spinner
          type="normal"
          state="FINISHED"
          seat={0}
          winning_item={winningItem}
          user={{
            id: "0",
            displayName: "a",
            avatar:
              "",
            xp: 1,
            team: 0,
            drops: [],
          } as IBattleUser}
          currentCrate={crate as ICase}
          currentRound={currentRound}
          useRoundElapseTime={10000}
        />
        <Button type="primary"
                onClick={() => redeemRakeCaseForUser()}
        >OPEN RANK CASE</Button>
        <span className="drops-info">
          You have a chance at unboxing one of the items listed below
        </span>
        <div className="drops-holder">
          {
            crate && crate.items.map((item, index) => (
                <React.Fragment key={index}>
                  <ItemCard item={item} />
                </React.Fragment>
            ))
          }
        </div>
      </div>
    </Modal>
  );
};

export { OpenRewardCase };
