import React from "react";
import styles from "./styles.module.css";
import { withLayout } from "../Layout";

// Simple className factory function
const getClassNameFactory = (baseName, stylesObj) => {
    return (modifier = "") => {
        if (typeof modifier === "string") {
            const base = stylesObj?.[baseName] || baseName.toLowerCase();
            const mod = modifier && stylesObj ? stylesObj[`${baseName}-${modifier}`] || modifier : modifier;
            return mod ? `${base} ${mod}` : base;
        }
        // Handle object modifiers like { flat: true, card: false }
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

const getClassName = getClassNameFactory("Card", styles);

// Simple icon component - can be replaced with lucide-react later
const Icon = ({ name }) => {
    // Simple SVG icon placeholder - replace with actual icon library
    return (
        <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
        </svg>
    );
};

// Icon options - simplified list
const iconOptions = [
    { label: "Feather", value: "Feather" },
    { label: "Star", value: "Star" },
    { label: "Heart", value: "Heart" },
    { label: "Check", value: "Check" },
    { label: "X", value: "X" },
    { label: "Arrow", value: "Arrow" },
    { label: "Plus", value: "Plus" },
    { label: "Minus", value: "Minus" },
];

const CardInner = {
    fields: {
        title: {
            type: "text",
            label: "Title",
        },
        description: {
            type: "textarea",
            label: "Description",
        },
        icon: {
            type: "select",
            label: "Icon",
            options: iconOptions,
        },
        mode: {
            type: "radio",
            label: "Mode",
            options: [
                { label: "Card", value: "card" },
                { label: "Flat", value: "flat" },
            ],
        },
    },
    defaultProps: {
        title: "Title",
        description: "Description",
        icon: "Feather",
        mode: "flat",
    },
    render: ({ title, icon, description, mode }) => {
        const modeClass = mode === "card" ? "card" : "flat";
        return (
            <div className={getClassName({ [modeClass]: true })}>
                <div className={getClassName("inner")}>
                    {icon && (
                        <div className={getClassName("icon")}>
                            <Icon name={icon} />
                        </div>
                    )}
                    <div className={getClassName("title")}>{title}</div>
                    <div className={getClassName("description")}>{description}</div>
                </div>
            </div>
        );
    },
};

// Export with layout HOC
export const Card = withLayout(CardInner);

// Export icon options for use in editor
export { iconOptions };

