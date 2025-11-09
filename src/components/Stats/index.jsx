import React from "react";
import styles from "./styles.module.css";
import { Section } from "../Section";

// Simple className factory function
const getClassNameFactory = (baseName, stylesObj) => {
    return (modifier = "") => {
        const base = stylesObj?.[baseName] || baseName.toLowerCase();
        const mod = modifier && stylesObj ? stylesObj[`${baseName}-${modifier}`] || modifier : modifier;
        return mod ? `${base} ${mod}` : base;
    };
};

const getClassName = getClassNameFactory("Stats", styles);

export function Stats({ items = [] }) {
    return (
        <Section className={getClassName()} maxWidth="916px">
            <div className={getClassName("items")}>
                {items.map((item, i) => (
                    <div key={i} className={getClassName("item")}>
                        <div className={getClassName("label")}>{item.title || ""}</div>
                        <div className={getClassName("value")}>{item.description || ""}</div>
                    </div>
                ))}
            </div>
        </Section>
    );
}

