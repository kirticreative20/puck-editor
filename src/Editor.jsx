import { Puck } from "@measured/puck";
import "@measured/puck/puck.css";
import {
    Button,
    Card,
    TextBlock,
    Image,
    Hero,
    Grid,
    Flex,
    Space,
    Stats,
    Header,
} from "./components";
import { Root } from "./components/Root";
import { puckDataToHtml, downloadPuckAsHtml } from "./utils/puckToHtml";

const conf = {
    root: Root,
    categories: {
        layout: {
            components: ["Grid", "Flex", "Space"],
        },
        typography: {
            components: ["Text"],
        },
        interactive: {
            title: "Actions",
            components: ["Button"],
        },
        media: {
            title: "Media",
            components: ["Image", "Hero"],
        },
        navigation: {
            title: "Navigation",
            components: ["Header"],
        },
        other: {
            title: "Other",
            components: ["Card", "Stats"],
        },
    },
    components: {
        Text: {
            fields: {
                text: { type: "text", label: "Text" },
                alignment: {
                    type: "select",
                    label: "Alignment",
                    options: [
                        { label: "Left", value: "left" },
                        { label: "Center", value: "center" },
                        { label: "Right", value: "right" },
                    ],
                },
                fontSize: {
                    type: "select",
                    label: "Font Size",
                    options: [
                        { label: "Small", value: "small" },
                        { label: "Medium", value: "medium" },
                        { label: "Large", value: "large" },
                        { label: "X-Large", value: "xlarge" },
                    ],
                },
                color: {
                    type: "select",
                    label: "Text Color",
                    options: [
                        { label: "Dark", value: "dark" },
                        { label: "Light", value: "light" },
                        { label: "Primary", value: "primary" },
                    ],
                },
                bold: {
                    type: "radio",
                    label: "Bold",
                    options: [
                        { label: "Yes", value: true },
                        { label: "No", value: false },
                    ],
                },
            },
            defaultProps: {
                text: "Your text here...",
                alignment: "left",
                fontSize: "medium",
                color: "dark",
                bold: false,
            },
            render: ({ text, alignment, fontSize, color, bold }) => (
                <TextBlock
                    text={text}
                    alignment={alignment}
                    fontSize={fontSize}
                    color={color}
                    bold={bold}
                />
            ),
        },

        Button: {
            fields: {
                text: { type: "text", label: "Button Text" },
                variant: {
                    type: "select",
                    label: "Variant",
                    options: [
                        { label: "Primary", value: "primary" },
                        { label: "Secondary", value: "secondary" },
                        { label: "Outline", value: "outline" },
                    ],
                },
                size: {
                    type: "select",
                    label: "Size",
                    options: [
                        { label: "Small", value: "small" },
                        { label: "Medium", value: "medium" },
                        { label: "Large", value: "large" },
                    ],
                },
                href: { type: "text", label: "Link URL (optional)" },
            },
            defaultProps: {
                text: "Click Me",
                variant: "primary",
                size: "medium",
            },
            render: ({ text, variant, size, href }) => (
                <Button text={text} variant={variant} size={size} href={href} />
            ),
        },

        Card: Card,

        Image: {
            fields: {
                src: { type: "text", label: "Image URL" },
                alt: { type: "text", label: "Alt Text" },
                width: { type: "text", label: "Width" },
                height: { type: "text", label: "Height" },
                rounded: {
                    type: "radio",
                    label: "Rounded Corners",
                    options: [
                        { label: "Yes", value: true },
                        { label: "No", value: false },
                    ],
                },
                objectFit: {
                    type: "select",
                    label: "Object Fit",
                    options: [
                        { label: "Cover", value: "cover" },
                        { label: "Contain", value: "contain" },
                        { label: "Fill", value: "fill" },
                        { label: "None", value: "none" },
                        { label: "Scale Down", value: "scale-down" },
                    ],
                },
                backgroundSize: {
                    type: "select",
                    label: "Background Size",
                    options: [
                        { label: "Cover", value: "cover" },
                        { label: "Contain", value: "contain" },
                        { label: "Auto", value: "auto" },
                        { label: "100%", value: "100%" },
                    ],
                },
                backgroundRepeat: {
                    type: "select",
                    label: "Background Repeat",
                    options: [
                        { label: "No Repeat", value: "no-repeat" },
                        { label: "Repeat", value: "repeat" },
                        { label: "Repeat X", value: "repeat-x" },
                        { label: "Repeat Y", value: "repeat-y" },
                    ],
                },
                caption: { type: "text", label: "Caption (optional)" },
            },
            defaultProps: {
                src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTISmXz6Gw3rab6fkp7142Uc_w8NRYwRHwWPty5saNEt-PISwTrbP-NHccGNBHYwIi2FCI&usqp=CAU",
                alt: "Image",
                width: "100%",
                height: "100px",
                rounded: false,
                objectFit: "contain",
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
            },
            render: ({ src, alt, width, height, rounded, caption, objectFit, backgroundSize, backgroundRepeat }) => (
                <Image
                    src={src}
                    alt={alt}
                    width={width}
                    height={height}
                    rounded={rounded}
                    caption={caption}
                    objectFit={objectFit}
                    backgroundSize={backgroundSize}
                    backgroundRepeat={backgroundRepeat}
                />
            ),
        },

        Hero: {
            fields: {
                title: { type: "text", label: "Title" },
                description: { type: "textarea", label: "Description" },
                align: {
                    type: "select",
                    label: "Alignment",
                    options: [
                        { label: "Center", value: "center" },
                        { label: "Left", value: "left" },
                    ],
                },
                padding: {
                    type: "select",
                    label: "Padding",
                    options: [
                        { label: "32px", value: "32px" },
                        { label: "48px", value: "48px" },
                        { label: "64px", value: "64px" },
                        { label: "80px", value: "80px" },
                        { label: "96px", value: "96px" },
                    ],
                },
                image: {
                    type: "object",
                    label: "Image",
                    objectFields: {
                        mode: {
                            type: "select",
                            label: "Image Mode",
                            options: [
                                { label: "None", value: "" },
                                { label: "Background", value: "background" },
                                { label: "Inline", value: "inline" },
                            ],
                        },
                        url: {
                            type: "text",
                            label: "Image URL",
                        },
                    },
                },
                buttons: {
                    type: "array",
                    label: "Buttons",
                    getItemSummary: (item, i) => item.label || `Button #${i + 1}`,
                    defaultItemProps: {
                        label: "Button",
                        href: "#",
                        variant: "primary",
                    },
                    arrayFields: {
                        label: {
                            type: "text",
                            label: "Label",
                        },
                        href: {
                            type: "text",
                            label: "Link URL",
                        },
                        variant: {
                            type: "select",
                            label: "Variant",
                            options: [
                                { label: "Primary", value: "primary" },
                                { label: "Secondary", value: "secondary" },
                            ],
                        },
                    },
                },
            },
            defaultProps: {
                title: "Welcome to Our Site",
                description: "This is a hero section description",
                align: "center",
                padding: "64px",
                buttons: [
                    {
                        label: "Get Started",
                        href: "#",
                        variant: "primary",
                    },
                ],
                image: {
                    mode: "",
                    url: "",
                },
            },
            render: ({ title, description, align, padding, image, buttons, puck }) => (
                <Hero
                    title={title}
                    description={description}
                    align={align}
                    padding={padding}
                    image={image}
                    buttons={buttons}
                    puck={puck}
                />
            ),
        },

        Grid: {
            fields: {
                numColumns: {
                    type: "number",
                    label: "Number of columns",
                    min: 1,
                    max: 12,
                },
                gap: {
                    type: "number",
                    label: "Gap",
                    min: 0,
                },
                items: {
                    type: "slot",
                },
            },
            defaultProps: {
                numColumns: 4,
                gap: 24,
                items: [],
            },
            render: ({ numColumns, gap, items: Items }) => (
                <Grid numColumns={numColumns} gap={gap} items={Items} />
            ),
        },

        Flex: {
            fields: {
                direction: {
                    type: "radio",
                    label: "Direction",
                    options: [
                        { label: "Row", value: "row" },
                        { label: "Column", value: "column" },
                    ],
                },
                justifyContent: {
                    type: "radio",
                    label: "Justify Content",
                    options: [
                        { label: "Start", value: "start" },
                        { label: "Center", value: "center" },
                        { label: "End", value: "end" },
                    ],
                },
                gap: {
                    type: "number",
                    label: "Gap",
                    min: 0,
                },
                wrap: {
                    type: "radio",
                    label: "Wrap",
                    options: [
                        { label: "Wrap", value: "wrap" },
                        { label: "No Wrap", value: "nowrap" },
                    ],
                },
                items: {
                    type: "slot",
                },
            },
            defaultProps: {
                direction: "row",
                justifyContent: "start",
                gap: 24,
                wrap: "wrap",
                items: [],
            },
            render: ({ direction, justifyContent, gap, wrap, items: Items }) => (
                <Flex
                    direction={direction}
                    justifyContent={justifyContent}
                    gap={gap}
                    wrap={wrap}
                    items={Items}
                />
            ),
        },

        Space: {
            label: "Space",
            fields: {
                size: {
                    type: "select",
                    options: [
                        { label: "8px", value: "8px" },
                        { label: "16px", value: "16px" },
                        { label: "24px", value: "24px" },
                        { label: "32px", value: "32px" },
                        { label: "48px", value: "48px" },
                        { label: "64px", value: "64px" },
                    ],
                },
                direction: {
                    type: "radio",
                    options: [
                        { value: "vertical", label: "Vertical" },
                        { value: "horizontal", label: "Horizontal" },
                        { value: "", label: "Both" },
                    ],
                },
            },
            defaultProps: {
                direction: "",
                size: "24px",
            },
            inline: true,
            render: ({ direction, size, puck }) => (
                <Space direction={direction} size={size} puck={puck} />
            ),
        },

        Stats: {
            fields: {
                items: {
                    type: "array",
                    label: "Stats Items",
                    getItemSummary: (item, i) => item.title || `Stat #${i + 1}`,
                    defaultItemProps: {
                        title: "Stat",
                        description: "1,000",
                    },
                    arrayFields: {
                        title: {
                            type: "text",
                            label: "Title",
                        },
                        description: {
                            type: "text",
                            label: "Description",
                        },
                    },
                },
            },
            defaultProps: {
                items: [
                    {
                        title: "Stat",
                        description: "1,000",
                    },
                ],
            },
            render: ({ items }) => (
                <Stats items={items || []} />
            ),
        },
        Header: {
            fields: {
                logo: {
                    type: "text",
                    label: "Logo Text",
                },
                navItems: {
                    type: "array",
                    label: "Navigation Items",
                    arrayFields: {
                        label: {
                            type: "text",
                            label: "Label",
                        },
                        href: {
                            type: "text",
                            label: "Link URL",
                        },
                    },
                    getItemSummary: (item) => item.label || "Navigation Item",
                },
                editMode: {
                    type: "radio",
                    label: "Edit Mode",
                    options: [
                        { label: "Yes", value: true },
                        { label: "No", value: false },
                    ],
                },
            },
            defaultProps: {
                logo: "LOGO",
                navItems: [
                    { label: "Home", href: "/" },
                    { label: "Pricing", href: "/pricing" },
                    { label: "About", href: "/about" },
                ],
                editMode: false,
            },
            render: ({ editMode, logo, navItems }) => (
                <Header editMode={editMode} logo={logo} navItems={navItems} />
            ),
        },
    },
};

// Start with an empty content array
const initialData = { content: [] };

const save = async (data) => {
    console.log("Saved data:", data);
    localStorage.setItem("puck-data", JSON.stringify(data));

    // Convert to HTML and log it
    try {
        const html = await puckDataToHtml(conf, data);
        console.log("HTML Output:", html);
        // Store HTML in localStorage for easy access
        localStorage.setItem("puck-html", html);
    } catch (error) {
        console.error("Error converting to HTML:", error);
    }
};

// Generate component key for cache busting
// Using btoa for browser compatibility (Buffer is Node.js only)
const componentKey = btoa(
    `${Object.keys(conf.components).join("-")}-${JSON.stringify(initialData)}`
);

export function Editor() {
    return <Puck config={conf} data={initialData} onPublish={save} />;
}

export default conf;
export { componentKey };

// Export HTML conversion utilities
export { exportToHtml, downloadAsHtml } from "./utils/exportHtml";
