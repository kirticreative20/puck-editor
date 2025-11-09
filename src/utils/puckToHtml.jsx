import React from "react";
import { Render } from "@measured/puck";
import { createRoot } from "react-dom/client";

/**
 * Component CSS Bundle - All component styles embedded
 * This ensures all component styles are included in the export
 */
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

/* Hero */
.hero { position: relative; padding: 4rem 2rem; text-align: center; background-size: cover; background-position: center; min-height: 400px; display: flex; align-items: center; justify-content: center; }
.hero-overlay { position: absolute; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(0, 0, 0, 0.3); z-index: 1; }
.hero-content { position: relative; z-index: 2; max-width: 800px; margin: 0 auto; }
.hero-title { font-size: 3rem; font-weight: 700; margin: 0 0 1rem 0; color: white; }
.hero-subtitle { font-size: 1.25rem; margin: 0 0 2rem 0; color: rgba(255, 255, 255, 0.9); line-height: 1.6; }
.hero-light .hero-title, .hero-light .hero-subtitle { color: #333; }
.hero-light .hero-overlay { background-color: rgba(255, 255, 255, 0.5); }
.hero-cta { display: inline-block; padding: 0.75rem 2rem; background-color: #007bff; color: white; text-decoration: none; border-radius: 0.375rem; font-weight: 500; transition: background-color 0.2s ease-in-out; }
.hero-cta:hover { background-color: #0056b3; }
@media (max-width: 768px) { .hero-title { font-size: 2rem; } .hero-subtitle { font-size: 1rem; } }

/* Container */
.container { width: 100%; margin: 0 auto; }
.container-small { max-width: 640px; }
.container-medium { max-width: 768px; }
.container-large { max-width: 1024px; }
.container-xlarge { max-width: 1280px; }
.container-padding { padding: 2rem 1rem; }
@media (min-width: 640px) { .container-padding { padding: 2rem; } }

/* Grid */
.grid-container { display: grid; width: 100%; min-height: 60px; padding: 0.5rem; }
@media (max-width: 768px) { .grid-container { grid-template-columns: 1fr !important; } }

/* Flex */
.flex-container { display: flex; width: 100%; min-height: 60px; padding: 0.5rem; }
@media (max-width: 768px) { .flex-container { flex-direction: column !important; } }

/* Space */
.space { display: inline-block; }
.space-horizontal { width: 1rem; height: 1px; }
.space-vertical { width: 1px; height: 1rem; }

/* Stats */
.stats-container { display: grid; gap: 1.5rem; width: 100%; }
.stats-item { background: white; padding: 1.5rem; border-radius: 8px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1); display: flex; align-items: flex-start; gap: 1rem; transition: transform 0.2s, box-shadow 0.2s; }
.stats-item:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15); }
.stats-icon { font-size: 2rem; line-height: 1; flex-shrink: 0; }
.stats-content { flex: 1; }
.stats-value { font-size: 2rem; font-weight: 700; color: #007bff; line-height: 1.2; margin-bottom: 0.25rem; }
.stats-label { font-size: 0.875rem; color: #666; font-weight: 500; margin-bottom: 0.25rem; }
.stats-description { font-size: 0.75rem; color: #999; line-height: 1.4; }
.stats-empty { padding: 2rem; text-align: center; color: #999; font-size: 0.875rem; }
@media (max-width: 768px) { .stats-container { grid-template-columns: 1fr !important; } .stats-value { font-size: 1.5rem; } }

/* Root */
.puck-root { width: 100%; min-height: 100vh; }

/* Section (CSS Module) */
.Section { width: 100%; }
.Section-inner { width: 100%; margin: 0 auto; }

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
 * Extract all CSS from the document's stylesheets
 * @returns {string} Combined CSS string
 */
function extractAllCSS() {
    let css = "";

    // Extract CSS from all stylesheets
    for (let i = 0; i < document.styleSheets.length; i++) {
        try {
            const sheet = document.styleSheets[i];

            // Skip stylesheets from other origins (CORS)
            if (!sheet.cssRules) continue;

            for (let j = 0; j < sheet.cssRules.length; j++) {
                try {
                    css += sheet.cssRules[j].cssText + "\n";
                } catch (e) {
                    // Skip rules that can't be accessed
                }
            }
        } catch (e) {
            // Skip stylesheets that can't be accessed (CORS)
            try {
                // Try to get CSS via href if available
                if (document.styleSheets[i].href) {
                    css += `/* @import url("${document.styleSheets[i].href}"); */\n`;
                }
            } catch (e2) {
                // Skip if can't access
            }
        }
    }

    return css;
}

/**
 * Convert Puck data to HTML string (client-side)
 * @param {Object} config - Puck configuration
 * @param {Object} data - Puck data
 * @returns {Promise<string>} HTML string
 */
export async function puckDataToHtml(config, data) {
    return new Promise((resolve, reject) => {
        try {
            // Create a temporary container
            const tempDiv = document.createElement("div");
            tempDiv.style.position = "absolute";
            tempDiv.style.left = "-9999px";
            tempDiv.style.top = "-9999px";
            document.body.appendChild(tempDiv);

            // Render the Puck component
            const root = createRoot(tempDiv);
            root.render(<Render config={config} data={data} />);

            // Wait for React to render, then get HTML
            setTimeout(() => {
                const html = tempDiv.innerHTML;
                document.body.removeChild(tempDiv);
                root.unmount();
                resolve(html);
            }, 100);
        } catch (error) {
            reject(error);
        }
    });
}

/**
 * Convert Puck data to HTML string synchronously (simpler but less reliable)
 * @param {Object} config - Puck configuration
 * @param {Object} data - Puck data
 * @returns {string} HTML string
 */
export function puckDataToHtmlSync(config, data) {
    try {
        const tempDiv = document.createElement("div");
        tempDiv.style.position = "absolute";
        tempDiv.style.left = "-9999px";
        tempDiv.style.top = "-9999px";
        document.body.appendChild(tempDiv);

        const root = createRoot(tempDiv);
        root.render(<Render config={config} data={data} />);

        // Force synchronous render (may not work perfectly)
        const html = tempDiv.innerHTML;
        document.body.removeChild(tempDiv);
        root.unmount();
        return html;
    } catch (error) {
        console.error("Error converting to HTML:", error);
        return "";
    }
}

/**
 * Convert Puck data to full HTML document with CSS
 * @param {Object} config - Puck configuration
 * @param {Object} data - Puck data
 * @returns {Promise<string>} Complete HTML document string
 */
export async function puckDataToFullHtml(config, data) {
    try {
        const html = await puckDataToHtml(config, data);

        // Get component CSS (guaranteed to include all component styles)
        const componentCSS = COMPONENT_CSS;

        // Also extract CSS from document (for any additional styles)
        const extractedCSS = extractAllCSS();

        // Create a complete HTML document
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
        /* Component Styles */
        ${componentCSS}
        /* Additional Styles */
        ${extractedCSS}
    </style>
</head>
<body>
    ${html}
</body>
</html>`;

        return fullHtml;
    } catch (error) {
        console.error("Error converting to full HTML:", error);
        return null;
    }
}

/**
 * Download Puck data as HTML file
 * @param {Object} config - Puck configuration
 * @param {Object} data - Puck data
 * @param {string} filename - Output filename
 */
export async function downloadPuckAsHtml(config, data, filename = "page.html") {
    try {
        const fullHtml = await puckDataToFullHtml(config, data);
        if (!fullHtml) return;

        // Create download link
        const blob = new Blob([fullHtml], { type: "text/html" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    } catch (error) {
        console.error("Error downloading HTML:", error);
    }
}

