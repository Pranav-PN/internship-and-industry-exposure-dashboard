import { useState } from "react";

export default function DepthBars({ items }) {
  const [active, setActive] = useState(items[0]?.label || "");

  return (
    <div className="depth-graph">
      {items.map((item, index) => {
        const isActive = active === item.label;
        return (
          <button
            type="button"
            key={item.label}
            className={`depth-bar ${isActive ? "active" : ""}`}
            onMouseEnter={() => setActive(item.label)}
            onFocus={() => setActive(item.label)}
            style={{
              "--bar-height": `${item.value}%`,
              "--bar-delay": `${index * 80}ms`,
            }}
          >
            <span className="depth-top" />
            <span className="depth-face" />
            <span className="depth-side" />
            <span className="depth-label">{item.label}</span>
            <span className="depth-value">{item.value}%</span>
            <span className="depth-detail">{item.detail}</span>
          </button>
        );
      })}
    </div>
  );
}
