import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Welcome from './components/Welcome/Welcome'
import ProfileCard from './components/ProfileCard/ProfileCard'
import ImageCard from './components/ImageCard/ImageCard'
import ImageData from './data/images.json'


function App() {
  const name = "olykoeks";
  const fact = "There are two main types: yeast-raised and cake donuts";

  const [images, setImages] = useState(ImageData);
  const moveImageToFront = (index) => {
    //stores the new image array in memory with the selected image at the front
    const newImages = [...images]; 
    const [selected] = newImages.splice(index, 1);
    newImages.unshift(selected);
    setImages(newImages);
  };


  return (

  //define image data

    <>
      {/* render our image card */}

    <div class="ProfileCards">
      <ProfileCard img='/src/assets/Fritter.png' donutName="Apple fritter" fact="Apple fritters are an ancient food, with modern ancestors like the Roman scriblita and medieval cryspeys."/>

      <ProfileCard img='/src/assets/Glaze.png' donutName="Glazed Donut" fact="Salvation Army volunteers served glazed donuts to soldiers during World War I to boost morale. "/>

      <ProfileCard img='/src/assets/Maple.png' donutName="Maple Bar" fact="They are often called a Long John in the midwest, but are called Maple Bars on the West coast."/>
    </div>
    
    <h1>Sort the donuts from best to less best flavor!</h1>

    <div className="gallery"> 
      {images.map((image, i) => (
        <ImageCard  
          title={image.title} 
          key={image.id}
          image={image}
          onMoveToFront={() => {moveImageToFront(i)}}
        /> 
      ))}
    </div>
    <button 
      onClick={() => setImages([...images].sort(() => Math.random() - 0.5))
      }
    >
      Shuffle Images
    </button>

      <Welcome name="Apple fritter" />
      <h2> {name} </h2>
      <p> {fact} </p>

    </>
  )
}

export default App;