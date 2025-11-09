import './Flex.css';

export function Flex({
    direction = 'row',
    gap = 24,
    justifyContent = 'start',
    wrap = 'wrap',
    items: Items
}) {
    if (!Items) return null;

    return (
        <Items
            disallow={["Hero", "Stats"]}
            className="flex-container"
            style={{
                display: "flex",
                flexDirection: direction,
                gap: gap,
                justifyContent: justifyContent,
                flexWrap: wrap,
            }}
        />
    );
}

