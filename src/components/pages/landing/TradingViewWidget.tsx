"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useRef, memo } from "react";

const defaultStyle = {
  height: "100%",
  width: "100%",
};

const defaultWidgetStyle = {
  height: "calc(100% - 32px)",
  width: "100%",
};

const TradingViewWidget = ({
  style = defaultStyle,
  className = "",
  widgetStyle = defaultWidgetStyle,
  children,
}: {
  style?: React.CSSProperties;
  className?: string;
  widgetStyle?: React.CSSProperties;
  children?: React.ReactElement
}) => {
  const container = useRef<HTMLDivElement>(null);

  const mergedStyle = { ...defaultStyle, ...style } as React.CSSProperties;
  const mergedWidgetStyle = { ...defaultWidgetStyle, ...widgetStyle } as React.CSSProperties;

  useEffect(() => {

    function createScript() {
      const script = document.createElement("script");
      script.src =
        "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
      script.type = "text/javascript";
      script.async = true;
      script.innerHTML = `
        {
          "allow_symbol_change": true,
          "calendar": false,
          "details": false,
          "hide_side_toolbar": true,
          "hide_top_toolbar": false,
          "hide_legend": false,
          "hide_volume": false,
          "hotlist": false,
          "interval": "D",
          "locale": "en",
          "save_image": true,
          "style": "1",
          "symbol": "NASDAQ:AAPL",
          "theme": "dark",
          "timezone": "Etc/UTC",
          "backgroundColor": "#0F0F0F",
          "gridColor": "rgba(242, 242, 242, 0.06)",
          "watchlist": [],
          "withdateranges": false,
          "compareSymbols": [],
          "studies": [],
          "autosize": true
        }`;
      container.current?.appendChild(script);
    }

    createScript();
    return () => {
      if (container.current) {
        container.current.innerHTML = "";
      }
    };
  }, []);

  return (
    <div
      className={cn("tradingview-widget-container", className)}
      ref={container}
      style={mergedStyle}
    >
      {children}
      <div
        className="tradingview-widget-container__widget"
        style={mergedWidgetStyle}
      ></div>
      {/* <div className="tradingview-widget-copyright"><a href="https://www.tradingview.com/symbols/NASDAQ-AAPL/?exchange=NASDAQ" rel="noopener nofollow" target="_blank"><span className="blue-text">AAPL chart by TradingView</span></a></div> */}
    </div>
  );
};

export default memo(TradingViewWidget);
