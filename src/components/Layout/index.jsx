import { forwardRef } from "react";
import styles from "./styles.module.css";

// Simple className factory function
const getClassNameFactory = (baseName, stylesObj) => {
    return (modifier = "") => {
        const base = stylesObj?.[baseName] || baseName.toLowerCase();
        const mod = modifier && stylesObj ? stylesObj[`${baseName}-${modifier}`] || modifier : modifier;
        return mod ? `${base} ${mod}` : base;
    };
};

const getClassName = getClassNameFactory("Layout", styles);

// Spacing options for padding
const spacingOptions = [
    { label: "8px", value: "8px" },
    { label: "16px", value: "16px" },
    { label: "24px", value: "24px" },
    { label: "32px", value: "32px" },
    { label: "48px", value: "48px" },
    { label: "64px", value: "64px" },
];

export const layoutField = {
    type: "object",
    objectFields: {
        spanCol: {
            label: "Grid Columns",
            type: "number",
            min: 1,
            max: 12,
        },
        spanRow: {
            label: "Grid Rows",
            type: "number",
            min: 1,
            max: 12,
        },
        grow: {
            label: "Flex Grow",
            type: "radio",
            options: [
                { label: "true", value: true },
                { label: "false", value: false },
            ],
        },
        padding: {
            type: "select",
            label: "Vertical Padding",
            options: [{ label: "0px", value: "0px" }, ...spacingOptions],
        },
    },
};

const Layout = forwardRef(
    ({ children, className, layout, style }, ref) => {
        return (
            <div
                className={className}
                style={{
                    gridColumn: layout?.spanCol
                        ? `span ${Math.max(Math.min(layout.spanCol, 12), 1)}`
                        : undefined,
                    gridRow: layout?.spanRow
                        ? `span ${Math.max(Math.min(layout.spanRow, 12), 1)}`
                        : undefined,
                    paddingTop: layout?.padding,
                    paddingBottom: layout?.padding,
                    flex: layout?.grow ? "1 1 0" : undefined,
                    ...style,
                }}
                ref={ref}
            >
                {children}
            </div>
        );
    }
);

Layout.displayName = "Layout";

export { Layout };

export function withLayout(componentConfig) {
    return {
        ...componentConfig,
        fields: {
            ...componentConfig.fields,
            layout: layoutField,
        },
        defaultProps: {
            ...componentConfig.defaultProps,
            layout: {
                spanCol: 1,
                spanRow: 1,
                padding: "0px",
                grow: false,
                ...(componentConfig.defaultProps?.layout || {}),
            },
        },
        resolveFields: (_, params) => {
            if (params.parent?.type === "Grid") {
                return {
                    ...componentConfig.fields,
                    layout: {
                        ...layoutField,
                        objectFields: {
                            spanCol: layoutField.objectFields.spanCol,
                            spanRow: layoutField.objectFields.spanRow,
                            padding: layoutField.objectFields.padding,
                        },
                    },
                };
            }
            if (params.parent?.type === "Flex") {
                return {
                    ...componentConfig.fields,
                    layout: {
                        ...layoutField,
                        objectFields: {
                            grow: layoutField.objectFields.grow,
                            padding: layoutField.objectFields.padding,
                        },
                    },
                };
            }

            return {
                ...componentConfig.fields,
                layout: {
                    ...layoutField,
                    objectFields: {
                        padding: layoutField.objectFields.padding,
                    },
                },
            };
        },
        inline: true,
        render: (props) => (
            <Layout
                className={getClassName()}
                layout={props.layout}
                ref={props.puck?.dragRef}
            >
                {componentConfig.render(props)}
            </Layout>
        ),
    };
}

