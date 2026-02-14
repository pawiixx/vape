import Header from './Components/Header'
import GifBanner from './Components/GifBanner'
import ProductSlider from './Components/ProductSlider'
import Footer from './Components/Footer'
function App() {

  // primary: #3B4DCC (niebiesko-fioletowy)
  // secondary: #6B5BFF (neonowy fiolet)
  // accent: #00AEEF (cyjan)
  // bg: #0B0E1A (ciemne tło)

  return (
    <div>
      <Header />
      <GifBanner />
      <ProductSlider />
      <Footer />
    </div>

  )
}

export default App
