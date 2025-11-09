import './Grid.css';

export function Grid({
    numColumns = 4,
    gap = 24,
    items: Items
}) {
    // Ensure numColumns is a valid number
    const validColumns = typeof numColumns === 'number' && numColumns > 0 ? numColumns : 4;

    if (!Items) return null;

    return (
        <Items
            disallow={["Hero", "Stats"]}
            className="grid-container"
            style={{
                gap: gap,
                gridTemplateColumns: `repeat(${validColumns}, 1fr)`,
            }}
        />
    );
}

