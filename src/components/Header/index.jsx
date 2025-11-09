import React from "react";
import styles from "./styles.module.css";

// Simple className factory function
const getClassNameFactory = (baseName, stylesObj) => {
    return (modifier = "") => {
        const base = stylesObj?.[baseName] || baseName.toLowerCase();
        const mod = modifier && stylesObj ? stylesObj[`${baseName}-${modifier}`] || modifier : modifier;
        return mod ? `${base} ${mod}` : base;
    };
};

const getClassName = getClassNameFactory("Header", styles);

const NavItem = ({ label, href, editMode = false }) => {
    const navPath =
        typeof window !== "undefined"
            ? window.location.pathname.replace("/edit", "") || "/"
            : "/";

    const isActive = !editMode && navPath === (href.replace("/edit", "") || "/");

    const El = href ? "a" : "span";

    return (
        <El
            href={editMode ? "#" : (href || "/")}
            onClick={(e) => {
                if (editMode) {
                    e.preventDefault();
                }
            }}
            style={{
                textDecoration: "none",
                color: isActive
                    ? "var(--puck-color-grey-02)"
                    : "var(--puck-color-grey-06)",
                fontWeight: isActive ? "600" : "400",
            }}
        >
            {label}
        </El>
    );
};

export const Header = ({
    editMode = false,
    logo = "LOGO",
    navItems = [
        { label: "Home", href: "/" },
        { label: "Pricing", href: "/pricing" },
        { label: "About", href: "/about" },
    ]
}) => (
    <div className={getClassName()}>
        <header className={getClassName("inner")}>
            <div className={getClassName("logo")}>{logo}</div>
            <nav className={getClassName("items")}>
                {navItems && navItems.map((item, index) => (
                    <NavItem
                        key={index}
                        label={item.label || `Item ${index + 1}`}
                        href={item.href || "#"}
                        editMode={editMode}
                    />
                ))}
            </nav>
        </header>
    </div>
);
