import './TextBlock.css';

export function TextBlock({
    text,
    alignment = 'left',
    fontSize = 'medium',
    color = 'dark',
    bold = false
}) {
    const className = `text-block text-${alignment} text-${fontSize} text-${color} ${bold ? 'text-bold' : ''}`;

    return (
        <div className={className}>
            {text}
        </div>
    );
}

