import './Button.css';

export function Button({ text, variant = 'primary', size = 'medium', onClick, href, style }) {
    const className = `btn btn-${variant} btn-${size}`;
    const buttonStyle = style || {};

    if (href) {
        return (
            <a href={href} className={className} style={buttonStyle}>
                {text}
            </a>
        );
    }

    return (
        <button className={className} onClick={onClick} style={buttonStyle}>
            {text}
        </button>
    );
}

