function ImageCard({image, onMoveToFront}) {
    return (
            <div className="image-card">
                <img src={image.url} alt={image.title} width="150" />
                <p>{image.title}</p>
                <button onClick={onMoveToFront}>Move to Front</button>            
            </div>
    );
}

export default ImageCard;