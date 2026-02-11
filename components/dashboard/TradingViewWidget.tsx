"use client";
import { useEffect, useRef, memo } from 'react';

interface TradingViewWidgetProps {
    symbol: string;
    theme?: "light" | "dark";
}

export const TradingViewWidget = memo(function TradingViewWidget({ symbol, theme = "dark" }: TradingViewWidgetProps) {
    const container = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!container.current) return;

        // Clear previous widget if it exists to handle strict mode or re-renders
        container.current.innerHTML = "";

        const script = document.createElement("script");
        script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
        script.type = "text/javascript";
        script.async = true;
        script.innerHTML = JSON.stringify({
            "autosize": true,
            "symbol": symbol, // Passing the dynamic symbol here
            "interval": "D",
            "timezone": "Asia/Kolkata",
            "theme": theme,
            "style": "1",
            "locale": "in",
            "enable_publishing": false,
            "backgroundColor": "rgba(5, 5, 17, 1)", // Matching our app background
            "gridColor": "rgba(255, 255, 255, 0.05)",
            "hide_top_toolbar": false,
            "hide_legend": false,
            "save_image": false,
            "calendar": false,
            "hide_volume": true,
            "support_host": "https://www.tradingview.com"
        });

        container.current.appendChild(script);

    }, [symbol, theme]); // Re-run effect when symbol changes

    return (
        <div className="tradingview-widget-container" ref={container} style={{ height: "100%", width: "100%" }}>
            <div className="tradingview-widget-container__widget" style={{ height: "100%", width: "100%" }}></div>
        </div>
    );
});
