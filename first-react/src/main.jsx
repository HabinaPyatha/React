import {createRoot} from "react-dom/client"
import './index.css'
import Header from "./Components/Header.jsx"
import MainContent from "./Components/MainContent.jsx"
import Footer from "./Components/Footer.jsx"
const root = createRoot(document.getElementById("root"))

function Page(){
  return(
    <>
      <Header />
      <MainContent />
      <Footer />
      </>
  )
}


root.render(
       <Page />
)
