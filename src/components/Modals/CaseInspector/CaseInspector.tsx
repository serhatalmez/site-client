"use client";

import "@/components/Modals/CaseInspector/CaseInspector.scss";
import {Modal} from "@/components/Modal";
import React from "react";
import {useModalContext} from "@/contexts/ModalContext";
import {EModalType} from "@/contexts/ModalContext/constants";
import Image from "next/image";
import ChipsIcon from "@/assets/icons/chips.svg";
import ItemCard from "@/app/battles/components/ItemCard/ItemCard";

const CaseInspector = () => {
    const { openedModals, toggleModal, data } = useModalContext();
    return (
        <Modal
            className="scoped-class-modal-case-inspector"
            isOpen={openedModals.CASE_INSPECTOR === true}
            onClose={() => toggleModal(EModalType.CASE_INSPECTOR, "close")}
            showHeader={false}
        >
            {
                openedModals.CASE_INSPECTOR === true && (
                    <div className="case-inspector">
                        {/*{data.CASE_INSPECTOR.crate.amount}*/}
                        <div className="case-inspector-header">
                            <Image src={data.CASE_INSPECTOR.crate.imageUrl} alt="Cases" width={90} height={54} />
                            <div className="case-inspector-header-info">
                                <span className="title">{data.CASE_INSPECTOR.crate.name}</span>
                                <span className="description gradient-primary price">
                                    <ChipsIcon />
                                    {data.CASE_INSPECTOR.crate.price}
                                </span>
                            </div>
                        </div>
                        <div className="case-inspector-items">
                            {data.CASE_INSPECTOR.crate.items.map((item, index) => (
                                <React.Fragment key={index}>
                                    <ItemCard item={item} />
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                )
            }
        </Modal>
    )
}

export { CaseInspector };
