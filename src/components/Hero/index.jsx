import React from "react";
import styles from "./styles.module.css";
import { Button } from "../Button";
import { Section } from "../Section";

// Simple className factory function
const getClassNameFactory = (baseName, stylesObj) => {
    return (modifier = {}) => {
        if (typeof modifier === "string") {
            const base = stylesObj?.[baseName] || baseName.toLowerCase();
            const mod = modifier && stylesObj ? stylesObj[`${baseName}-${modifier}`] || modifier : modifier;
            return mod ? `${base} ${mod}` : base;
        }
        // Handle object modifiers like { left: true, center: false }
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

const getClassName = getClassNameFactory("Hero", styles);

export function Hero({
    quote,
    title = "",
    description = "",
    align = "center",
    padding = "64px",
    image,
    buttons = [],
    puck
}) {
    return (
        <Section
            className={getClassName({
                left: align === "left",
                center: align === "center",
                hasImageBackground: image?.mode === "background",
            })}
            style={{ paddingTop: padding, paddingBottom: padding }}
        >
            {image?.mode === "background" && image?.url && (
                <>
                    <div
                        className={getClassName("image")}
                        style={{
                            backgroundImage: `url("${image.url}")`,
                        }}
                    />
                    <div className={getClassName("imageOverlay")} />
                </>
            )}
            <div className={getClassName("inner")}>
                <div className={getClassName("content")}>
                    <h1>{title}</h1>
                    <p className={getClassName("subtitle")}>{description}</p>
                    {buttons && buttons.length > 0 && (
                        <div className={getClassName("actions")}>
                            {buttons.map((button, i) => (
                                <Button
                                    key={i}
                                    href={button.href}
                                    variant={button.variant || "primary"}
                                    size="large"
                                    text={button.label || ""}
                                />
                            ))}
                        </div>
                    )}
                </div>
                {align !== "center" && image?.mode === "inline" && image?.url && (
                    <div
                        className={getClassName("imageInline")}
                        style={{
                            backgroundImage: `url('${image.url}')`,
                            backgroundSize: "cover",
                            backgroundRepeat: "no-repeat",
                            backgroundPosition: "center",
                            borderRadius: 24,
                            height: 356,
                            marginLeft: "auto",
                            width: "100%",
                        }}
                    />
                )}
                {align !== "center" && image?.mode === "custom" && image?.content && (
                    <image.content
                        style={{
                            height: 356,
                            marginLeft: "auto",
                            width: "100%",
                        }}
                    />
                )}
            </div>
        </Section>
    );
}

