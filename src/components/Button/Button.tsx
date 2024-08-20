import React, {ReactNode} from "react";

import "@/components/Button/Button.scss";

const Button = ({
                    type,
                    size,
                    height,
                    width,
                    loading,
                    className,
                    onClick,
                    children,
                    key
                }: ButtonProps) => {
    return (
        <button
            className={`button ${type ? type : ""} ${size ? size : ""}${
                className ? ` ${className}` : ""
            }`}
            style={{height: `${height}px`, width: `${width}px`}}
            onClick={onClick}
        >
            {!loading ? children : <div/>}
        </button>
    );
};

interface ButtonProps {
    type?: string,
    size?: string,
    height?: number,
    width?: number,
    loading?: boolean,
    className?: string,
    onClick: () => void,
    children?: ReactNode,
    key?: string
}

export {Button};
