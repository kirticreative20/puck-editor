import { PreviewCanvas } from './components/PreviewCanvas';
import { Button, Card, TextBlock, Hero, Container } from './components';

// Example usage of PreviewCanvas with your components
export function PreviewPage() {
    return (
        <PreviewCanvas>
            <div style={{ padding: '2rem' }}>
                <Hero
                    title="Welcome to Our Site"
                    subtitle="This is a preview canvas demonstration"
                    backgroundColor="#007bff"
                    textColor="light"
                    ctaText="Get Started"
                    ctaLink="#"
                />

                <Container maxWidth="large" padding={true}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
                        <Card
                            title="Card 1"
                            content="This is a card component in the preview canvas"
                            shadow={true}
                        />
                        <Card
                            title="Card 2"
                            content="You can see how components render at different viewport sizes"
                            shadow={true}
                        />
                    </div>

                    <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                        <TextBlock
                            text="Use the viewport controls above to see how your components look on different devices!"
                            alignment="center"
                            fontSize="large"
                            color="primary"
                        />
                    </div>

                    <div style={{ marginTop: '2rem', textAlign: 'center', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <Button text="Primary Button" variant="primary" size="large" />
                        <Button text="Secondary Button" variant="secondary" size="large" />
                    </div>
                </Container>
            </div>
        </PreviewCanvas>
    );
}

