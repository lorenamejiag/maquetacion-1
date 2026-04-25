import GalleryGrid from '../components/GalleryGrid';

const Galeria = () => {
    return (
        <main className="content-section">
            <div style={{ width: '100%' }}>
                <h1 style={{ textAlign: 'center' }}>Nuestra Colección</h1>
                <p style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto var(--spacing-lg)' }}>
                    Un vistazo a algunos de los ejemplares en los que hemos trabajado. Cada árbol cuenta una historia de tiempo y paciencia.
                </p>
                <GalleryGrid />
            </div>
        </main>
    );
};

export default Galeria;
