import './Image.css';

export function Image({
    src,
    alt = 'Image',
    width = '100%',
    height = 'auto',
    rounded = false,
    caption,
    backgroundSize = 'cover',
    backgroundRepeat = 'no-repeat',
    objectFit = 'cover'
}) {
    const imageStyle = {
        width: width || '100%',
        height: height === 'auto' ? undefined : height,
        objectFit: objectFit || 'cover',
        backgroundSize: backgroundSize,
        backgroundRepeat: backgroundRepeat,
        backgroundPosition: 'center'
    };

    Object.keys(imageStyle).forEach(key => {
        if (imageStyle[key] === undefined) {
            delete imageStyle[key];
        }
    });

    return (
        <figure className={`image-wrapper ${rounded ? 'image-rounded' : ''}`} style={{ width: width || '100%' }}>
            <img
                src={src}
                alt={alt}
                style={imageStyle}
                className="image"
            />
            {caption && (
                <figcaption className="image-caption">{caption}</figcaption>
            )}
        </figure>
    );
}

