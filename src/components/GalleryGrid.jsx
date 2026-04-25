const GalleryGrid = () => {
    const items = [
        "Arce Japonés",
        "Pino Negro",
        "Ficus Retusa",
        "Olmo Chino",
        "Enebro",
        "Azalea"
    ];

    return (
        <div className="gallery-grid">
            {items.map((item, index) => (
                <div key={index} className="gallery-item">{item}</div>
            ))}
        </div>
    );
};

export default GalleryGrid;
