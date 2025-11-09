/**
 * Export Puck data to HTML and CSS
 * Iterates through content blocks and generates HTML/CSS strings
 */

// Component CSS Bundle - All component styles
const COMPONENT_CSS = `
/* Button */
.btn { display: inline-block; padding: 0.75rem 1.5rem; border: none; border-radius: 0.375rem; font-weight: 500; text-align: center; text-decoration: none; cursor: pointer; transition: all 0.2s ease-in-out; font-family: inherit; }
.btn-primary { background-color: #007bff; color: white; }
.btn-primary:hover { background-color: #0056b3; }
.btn-secondary { background-color: #6c757d; color: white; }
.btn-secondary:hover { background-color: #545b62; }
.btn-outline { background-color: transparent; border: 2px solid #007bff; color: #007bff; }
.btn-outline:hover { background-color: #007bff; color: white; }
.btn-small { padding: 0.5rem 1rem; font-size: 0.875rem; }
.btn-medium { padding: 0.75rem 1.5rem; font-size: 1rem; }
.btn-large { padding: 1rem 2rem; font-size: 1.125rem; }

/* Card (CSS Module) */
.Card { width: 100%; }
.Card-flat { background: transparent; border: none; }
.Card-card { background: white; border-radius: 0.5rem; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1); padding: 1.5rem; transition: transform 0.2s ease-in-out; }
.Card-card:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15); }
.Card-inner { display: flex; flex-direction: column; gap: 0.75rem; }
.Card-icon { width: 48px; height: 48px; display: flex; align-items: center; justify-content: center; color: #007bff; flex-shrink: 0; }
.Card-card .Card-icon { background: rgba(0, 123, 255, 0.1); border-radius: 0.5rem; }
.Card-title { font-size: 1.25rem; font-weight: 600; color: #333; margin: 0; line-height: 1.3; }
.Card-description { font-size: 0.875rem; color: #666; line-height: 1.6; margin: 0; }

/* Image */
.image-wrapper { margin: 1rem 0; display: inline-block; max-width: 100%; }
.image { display: block; max-width: 100%; height: auto; }
.image-rounded { border-radius: 0.5rem; overflow: hidden; }
.image-caption { margin-top: 0.5rem; font-size: 0.875rem; color: #666; text-align: center; font-style: italic; }

/* TextBlock */
.text-block { margin: 1rem 0; line-height: 1.6; }
.text-left { text-align: left; }
.text-center { text-align: center; }
.text-right { text-align: right; }
.text-small { font-size: 0.875rem; }
.text-medium { font-size: 1rem; }
.text-large { font-size: 1.25rem; }
.text-xlarge { font-size: 1.5rem; }
.text-dark { color: #333; }
.text-light { color: #666; }
.text-primary { color: #007bff; }
.text-bold { font-weight: 700; }

/* Hero (CSS Module) */
.Hero { width: 100%; position: relative; }
.Hero-left { text-align: left; }
.Hero-center { text-align: center; }
.Hero-hasImageBackground { position: relative; min-height: 500px; display: flex; align-items: center; }
.Hero-image { position: absolute; top: 0; left: 0; right: 0; bottom: 0; background-size: cover; background-position: center; background-repeat: no-repeat; z-index: 0; }
.Hero-imageOverlay { position: absolute; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(0, 0, 0, 0.3); z-index: 1; }
.Hero-inner { position: relative; z-index: 2; display: grid; grid-template-columns: 1fr; gap: 2rem; align-items: center; width: 100%; }
.Hero-left .Hero-inner { grid-template-columns: 1fr 1fr; }
.Hero-content { display: flex; flex-direction: column; gap: 1.5rem; }
.Hero-content h1 { font-size: 3rem; font-weight: 700; margin: 0; line-height: 1.2; color: #333; }
.Hero-hasImageBackground .Hero-content h1 { color: white; }
.Hero-subtitle { font-size: 1.25rem; margin: 0; line-height: 1.6; color: #666; }
.Hero-hasImageBackground .Hero-subtitle { color: rgba(255, 255, 255, 0.9); }
.Hero-actions { display: flex; gap: 1rem; flex-wrap: wrap; }
.Hero-center .Hero-actions { justify-content: center; }
.Hero-imageInline { border-radius: 24px; min-height: 356px; background-size: cover; background-position: center; background-repeat: no-repeat; }
@media (max-width: 768px) { .Hero-left .Hero-inner { grid-template-columns: 1fr; } .Hero-content h1 { font-size: 2rem; } .Hero-subtitle { font-size: 1rem; } .Hero-imageInline { min-height: 250px; } }

/* Space (CSS Module) */
.Space { display: inline-block; width: var(--size, 24px); height: var(--size, 24px); }
.Space-vertical { width: 0; height: var(--size, 24px); }
.Space-horizontal { width: var(--size, 24px); height: 0; }

/* Grid */
.grid-container { display: grid; width: 100%; min-height: 60px; padding: 0.5rem; }
@media (max-width: 768px) { .grid-container { grid-template-columns: 1fr !important; } }

/* Flex */
.flex-container { display: flex; width: 100%; min-height: 60px; padding: 0.5rem; }
@media (max-width: 768px) { .flex-container { flex-direction: column !important; } }

/* Stats (CSS Module) */
.Stats { width: 100%; }
.Stats-items { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 2rem; width: 100%; }
.Stats-item { display: flex; flex-direction: column; gap: 0.5rem; }
.Stats-label { font-size: 0.875rem; color: #666; font-weight: 500; line-height: 1.4; }
.Stats-value { font-size: 2rem; font-weight: 700; color: #007bff; line-height: 1.2; }
@media (max-width: 768px) { .Stats-items { grid-template-columns: 1fr; gap: 1.5rem; } .Stats-value { font-size: 1.5rem; } }

/* Root */
.puck-root { width: 100%; min-height: 100vh; }

/* Layout (CSS Module) */
.Layout { width: 100%; }

/* Header (CSS Module) */
.Header { background-color: white; position: sticky; top: 0; z-index: 2; }
.Header-inner { align-items: center; display: flex; margin-inline-start: auto; margin-inline-end: auto; max-width: 1280px; padding: 24px 16px; }
@media (min-width: 768px) { .Header-inner { padding: 24px; } }
.Header-logo { font-size: 24px; font-weight: 800; letter-spacing: 1.4; opacity: 0.8; }
.Header-items { display: flex; gap: 24px; margin-inline-start: auto; }
@media (min-width: 1024px) { .Header-items { gap: 32px; } }
`;

/**
 * Export Puck data to HTML and CSS
 * @param {Object} data - Puck data object with content array
 * @returns {Object} Object with html and css strings
 */
function exportToHtmlAndCss(data) {
    let html = "";
    const css = COMPONENT_CSS;

    if (!data || !data.content || !Array.isArray(data.content)) {
        return { html: "", css };
    }

    // Helper function to escape HTML
    const escapeHtml = (text) => {
        if (!text) return "";
        const div = document.createElement("div");
        div.textContent = text;
        return div.innerHTML;
    };

    // Process each content block
    for (const block of data.content) {
        if (!block || !block.type) continue;

        const props = block.props || {};
        const id = block.id ? ` id="${escapeHtml(block.id)}"` : "";

        switch (block.type) {
            case "Hero": {
                const {
                    title = "",
                    description = "",
                    align = "center",
                    padding = "64px",
                    image = {},
                    buttons = []
                } = props;

                const alignmentClass = align === "left" ? "Hero-left" : "Hero-center";
                const hasImageBackground = image?.mode === "background";
                const heroClass = `Hero ${alignmentClass}${hasImageBackground ? " Hero-hasImageBackground" : ""}`;
                const paddingStyle = `padding-top: ${padding}; padding-bottom: ${padding};`;

                html += `
        <div class="${heroClass}" style="${paddingStyle}">
          ${hasImageBackground && image?.url ? `
          <div class="Hero-image" style="background-image: url('${escapeHtml(image.url)}');"></div>
          <div class="Hero-imageOverlay"></div>` : ""}
          <div class="Hero-inner">
            <div class="Hero-content">
              <h1>${escapeHtml(title)}</h1>
              <p class="Hero-subtitle">${escapeHtml(description)}</p>
              ${buttons.length > 0 ? `
              <div class="Hero-actions">
                ${buttons.map(button => `
                <a href="${escapeHtml(button.href || "#")}" class="btn btn-${button.variant || "primary"} btn-large">${escapeHtml(button.label || "")}</a>
                `).join("")}
              </div>` : ""}
            </div>
            ${align !== "center" && image?.mode === "inline" && image?.url ? `
            <div class="Hero-imageInline" style="background-image: url('${escapeHtml(image.url)}'); background-size: cover; background-repeat: no-repeat; background-position: center; border-radius: 24px; height: 356px; margin-left: auto; width: 100%;"></div>` : ""}
          </div>
        </div>`;
                break;
            }

            case "Button": {
                const { text = "", variant = "primary", size = "medium", href = "" } = props;
                const buttonClass = `btn btn-${variant} btn-${size}`;
                const tag = href ? "a" : "button";
                html += `\n        <${tag} class="${buttonClass}"${href ? ` href="${escapeHtml(href)}"` : ""}>${escapeHtml(text)}</${tag}>`;
                break;
            }

            case "Card": {
                const { title = "", description = "", icon = "", mode = "flat" } = props;
                const cardClass = `Card Card-${mode}`;
                html += `
        <div class="${cardClass}">
          <div class="Card-inner">
            ${icon ? `<div class="Card-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg></div>` : ""}
            <div class="Card-title">${escapeHtml(title)}</div>
            <div class="Card-description">${escapeHtml(description)}</div>
          </div>
        </div>`;
                break;
            }

            case "Image": {
                const {
                    src = "",
                    alt = "Image",
                    width = "100%",
                    height = "auto",
                    rounded = false,
                    caption = "",
                    objectFit = "cover",
                    backgroundSize = "cover",
                    backgroundRepeat = "no-repeat"
                } = props;
                const roundedClass = rounded ? "image-rounded" : "";
                const imageStyle = `width: ${escapeHtml(width)}; height: ${escapeHtml(height)}; object-fit: ${escapeHtml(objectFit)}; background-size: ${escapeHtml(backgroundSize)}; background-repeat: ${escapeHtml(backgroundRepeat)}; background-position: center;`;
                html += `
        <figure class="image-wrapper ${roundedClass}">
          <img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" class="image" style="${imageStyle}" />
          ${caption ? `<figcaption class="image-caption">${escapeHtml(caption)}</figcaption>` : ""}
        </figure>`;
                break;
            }

            case "Text": {
                const { text = "", alignment = "left", fontSize = "medium", color = "dark", bold = false } = props;
                const textClass = `text-block text-${alignment} text-${fontSize} text-${color}${bold ? " text-bold" : ""}`;
                html += `\n        <div class="${textClass}">${escapeHtml(text)}</div>`;
                break;
            }

            case "Grid": {
                const { numColumns = 4, gap = 24 } = props;
                html += `
        <div class="grid-container" style="grid-template-columns: repeat(${numColumns}, 1fr); gap: ${gap}px;">
          <!-- Grid items would be rendered here by Puck -->
        </div>`;
                break;
            }

            case "Flex": {
                const { direction = "row", gap = 24, justifyContent = "start", wrap = "wrap" } = props;
                html += `
        <div class="flex-container" style="flex-direction: ${direction}; gap: ${gap}px; justify-content: ${justifyContent}; flex-wrap: ${wrap};">
          <!-- Flex items would be rendered here by Puck -->
        </div>`;
                break;
            }

            case "Space": {
                const { direction = "", size = "24px" } = props;
                const spaceClass = direction ? `Space Space-${direction}` : "Space";
                html += `\n        <div class="${spaceClass}" style="--size: ${escapeHtml(size)};"></div>`;
                break;
            }

            case "Stats": {
                const { items = [] } = props;
                const itemsArray = Array.isArray(items) ? items : [];

                html += `
        <div class="Stats">
          <div class="Stats-items">
            ${itemsArray.length > 0
                        ? itemsArray.map(item => `
              <div class="Stats-item">
                <div class="Stats-label">${escapeHtml(item.title || "")}</div>
                <div class="Stats-value">${escapeHtml(item.description || "")}</div>
              </div>`).join("")
                        : '<div class="Stats-item"><div class="Stats-label">No stats items</div></div>'
                    }
          </div>
        </div>`;
                break;
            }

            case "Header": {
                const { logo = "LOGO", navItems = [], editMode = false } = props;
                const navItemsArray = Array.isArray(navItems) ? navItems : [];
                html += `
        <div class="Header">
          <header class="Header-inner">
            <div class="Header-logo">${escapeHtml(logo)}</div>
            <nav class="Header-items">
              ${navItemsArray.map(item =>
                    `<a href="${editMode ? "#" : escapeHtml(item.href || "#")}" style="text-decoration: none; color: #666;">${escapeHtml(item.label || "")}</a>`
                ).join("")}
            </nav>
          </header>
        </div>`;
                break;
            }

            default:
                // Unknown component type - skip or add placeholder
                html += `\n        <!-- Unknown component: ${escapeHtml(block.type)} -->`;
                break;
        }
    }

    return { html, css };
}

/**
 * Export current Puck data to HTML and CSS
 * @returns {Object} Object with html and css strings, or null if no data
 */
export function exportToHtml() {
    try {
        const savedData = localStorage.getItem("puck-data");
        if (!savedData) {
            console.warn("No Puck data found in localStorage");
            return null;
        }

        const data = JSON.parse(savedData);
        return exportToHtmlAndCss(data);
    } catch (error) {
        console.error("Error exporting to HTML:", error);
        return null;
    }
}

/**
 * Export full HTML document with CSS included
 * @returns {Promise<string>} Complete HTML document string
 */
export async function exportFullHtml() {
    const result = exportToHtml();
    if (!result) return null;

    const { html, css } = result;

    const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Puck Page</title>
    <style>
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
                'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
        }
        ${css}
    </style>
</head>
<body>
    ${html}
</body>
</html>`;

    return fullHtml;
}

/**
 * Download Puck page as HTML file
 */
export async function downloadAsHtml() {
    const fullHtml = await exportFullHtml();
    if (!fullHtml) return;

    const blob = new Blob([fullHtml], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `puck-page-${Date.now()}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// Make functions available globally for console access
if (typeof window !== "undefined") {
    window.exportPuckToHtml = exportToHtml;
    window.exportPuckFullHtml = exportFullHtml;
    window.downloadPuckAsHtml = downloadAsHtml;
    window.exportToHtmlAndCss = exportToHtmlAndCss;
}
