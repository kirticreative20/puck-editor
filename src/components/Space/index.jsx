import React from "react";
import styles from "./styles.module.css";

// Simple className factory function
const getClassNameFactory = (baseName, stylesObj) => {
    return (modifier = {}) => {
        if (typeof modifier === "string") {
            const base = stylesObj?.[baseName] || baseName.toLowerCase();
            const mod = modifier && stylesObj ? stylesObj[`${baseName}-${modifier}`] || modifier : modifier;
            return mod ? `${base} ${mod}` : base;
        }
        // Handle object modifiers like { vertical: true, horizontal: false }
        if (typeof modifier === "object" && modifier !== null) {
            const base = stylesObj?.[baseName] || baseName.toLowerCase();
            const modifiers = Object.keys(modifier)
                .filter(key => modifier[key])
                .map(key => stylesObj?.[`${baseName}-${key}`] || `${baseName}-${key}`)
                .join(" ");
            return modifiers ? `${base} ${modifiers}` : base;
        }
        const base = stylesObj?.[baseName] || baseName.toLowerCase();
        return base;
    };
};

const getClassName = getClassNameFactory("Space", styles);

// Spacing options - matching Layout component
const spacingOptions = [
    { label: "8px", value: "8px" },
    { label: "16px", value: "16px" },
    { label: "24px", value: "24px" },
    { label: "32px", value: "32px" },
    { label: "48px", value: "48px" },
    { label: "64px", value: "64px" },
];

export function Space({
    direction = "",
    size = "24px",
    puck
}) {
    // Build className based on direction
    let classNameModifier = {};
    if (direction === "vertical") {
        classNameModifier = { vertical: true };
    } else if (direction === "horizontal") {
        classNameModifier = { horizontal: true };
    }
    
    // Add visual indicator for editor mode - matching the image style
    const isEditing = puck?.isEditing;
    const visualStyle = isEditing ? {
        backgroundColor: "rgba(0, 123, 255, 0.08)",
        border: "1px solid rgba(0, 123, 255, 0.4)",
        minWidth: direction === "vertical" ? "40px" : "auto",
        minHeight: direction === "horizontal" ? "40px" : "auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#333",
        fontSize: "12px",
        fontWeight: "500",
    } : {};
    
    return (
        <div
            ref={puck?.dragRef}
            className={getClassName(classNameModifier)}
            style={{ "--size": size, ...visualStyle }}
        >
            {isEditing && "Space"}
        </div>
    );
}

// Export spacingOptions for use in editor
export { spacingOptions };

