import React from "react";

export type ButtonColor =
    | "primary"
    | "secondary"
    | "success"
    | "danger"
    | "warning"
    | "info"
    | "light"
    | "dark"
    | "link";

export type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
    color?: ButtonColor;
    size?: ButtonSize;
    outline?: boolean;
    enabled?: boolean;
    loading?: boolean;
    text: string;
    icon?: React.ReactNode;
    onClick?: () => void;
}

const BButton: React.FC<ButtonProps> = ({
    color = "primary",
    size = "md",
    outline = false,
    enabled = true,
    loading = false,
    text,
    icon,
    onClick,
}) => {
    const className = [
        "btn",
        outline ? `btn-outline-${color}` : `btn-${color}`,
        size === "sm" ? "btn-sm" : "",
        size === "lg" ? "btn-lg" : "",
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <button
            type="button"
            className={className}
            disabled={!enabled || loading}
            onClick={onClick}
        >
            {loading ? (
                <>
                    <span
                        className="spinner-border spinner-border-sm me-2"
                        aria-hidden="true"
                    />
                    {text}
                </>
            ) : (
                <>
                    {icon && <span className="me-2">{icon}</span>}
                    {text}
                </>
            )}
        </button>
    );
};

export default BButton;