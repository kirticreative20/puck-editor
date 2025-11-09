import { useState, useEffect, useRef, useCallback } from 'react';
import './Canvas.css';

const VIEWPORT_PRESETS = {
    desktop: { width: 1920, height: 1080, label: 'Desktop' },
    laptop: { width: 1440, height: 900, label: 'Laptop' },
    tablet: { width: 768, height: 1024, label: 'Tablet' },
    mobile: { width: 375, height: 667, label: 'Mobile' },
};

export function CustomCanvas({ children, className = '' }) {
    const [zoom, setZoom] = useState(1);
    const [viewport, setViewport] = useState(VIEWPORT_PRESETS.desktop);
    const [autoZoom, setAutoZoom] = useState(true);
    const [showTransition, setShowTransition] = useState(false);
    const frameRef = useRef(null);
    const containerRef = useRef(null);

    // Calculate frame dimensions
    const getFrameDimensions = useCallback(() => {
        if (frameRef.current && containerRef.current) {
            const container = containerRef.current;
            const containerWidth = container.clientWidth;
            const containerHeight = container.clientHeight;

            return {
                width: containerWidth,
                height: containerHeight
            };
        }
        return { width: 0, height: 0 };
    }, []);

    // Auto zoom calculation
    const calculateAutoZoom = useCallback(() => {
        if (!autoZoom || !frameRef.current || !containerRef.current) return;

        const { width: containerWidth, height: containerHeight } = getFrameDimensions();
        const { width: viewportWidth, height: viewportHeight } = viewport;

        // Calculate zoom to fit viewport in container
        const widthZoom = containerWidth / (viewportWidth + 40); // +40 for padding
        const heightZoom = containerHeight / (viewportHeight + 40);
        const newZoom = Math.min(widthZoom, heightZoom, 1); // Cap at 1 (100%)

        setZoom(newZoom);
    }, [autoZoom, viewport, getFrameDimensions]);

    // Auto zoom on mount and when dependencies change
    useEffect(() => {
        calculateAutoZoom();
    }, [calculateAutoZoom, viewport, autoZoom]);

    // Handle window resize
    useEffect(() => {
        const handleResize = () => {
            if (autoZoom) {
                calculateAutoZoom();
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [autoZoom, calculateAutoZoom]);

    // Handle zoom change
    const handleZoomChange = (newZoom) => {
        setShowTransition(true);
        setAutoZoom(false);
        setZoom(newZoom);
    };

    // Handle viewport change
    const handleViewportChange = (newViewport) => {
        setShowTransition(true);
        setViewport(newViewport);
        if (autoZoom) {
            setTimeout(() => calculateAutoZoom(), 150);
        }
    };

    // Reset auto zoom
    const resetAutoZoom = () => {
        setAutoZoom(true);
        calculateAutoZoom();
    };

    return (
        <div className={`custom-canvas ${className}`} ref={containerRef}>
            {/* Viewport Controls */}
            <div className="custom-canvas-controls">
                <div className="custom-canvas-viewports">
                    {Object.entries(VIEWPORT_PRESETS).map(([key, preset]) => (
                        <button
                            key={key}
                            className={`custom-canvas-viewport-btn ${viewport.width === preset.width ? 'active' : ''
                                }`}
                            onClick={() => handleViewportChange(preset)}
                        >
                            {preset.label}
                        </button>
                    ))}
                </div>

                <div className="custom-canvas-zoom-controls">
                    <button
                        className="custom-canvas-zoom-btn"
                        onClick={() => handleZoomChange(Math.max(0.25, zoom - 0.25))}
                        disabled={zoom <= 0.25}
                    >
                        −
                    </button>
                    <span className="custom-canvas-zoom-value">
                        {Math.round(zoom * 100)}%
                    </span>
                    <button
                        className="custom-canvas-zoom-btn"
                        onClick={() => handleZoomChange(Math.min(2, zoom + 0.25))}
                        disabled={zoom >= 2}
                    >
                        +
                    </button>
                    {!autoZoom && (
                        <button
                            className="custom-canvas-zoom-reset"
                            onClick={resetAutoZoom}
                        >
                            Fit
                        </button>
                    )}
                </div>
            </div>

            {/* Canvas Frame */}
            <div className="custom-canvas-frame" ref={frameRef}>
                <div
                    className="custom-canvas-root"
                    style={{
                        width: `${viewport.width}px`,
                        height: viewport.height === 'auto' ? 'auto' : `${viewport.height}px`,
                        transform: `scale(${zoom})`,
                        transformOrigin: 'top center',
                        transition: showTransition
                            ? 'width 150ms ease-out, height 150ms ease-out, transform 150ms ease-out'
                            : '',
                        minHeight: viewport.height === 'auto' ? '400px' : undefined,
                    }}
                    onTransitionEnd={() => setShowTransition(false)}
                >
                    {children}
                </div>
            </div>
        </div>
    );
}

