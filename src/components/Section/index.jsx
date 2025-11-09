import React from "react";

export function Section({ children, className = "", maxWidth = "1280px", style = {} }) {
    return (
        <div
            className={className}
            style={{
                width: "100%",
                margin: "0 auto",
                maxWidth,
                ...style
            }}
        >
            {children}
        </div>
    );
}

