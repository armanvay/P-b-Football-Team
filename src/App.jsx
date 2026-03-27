import { Suspense, useState } from 'react'
import './App.css'
import Card from './Component/Card/Card'
import Hero from './Component/Hero/Hero'
import Navbar from './Component/Navbar/Navbar'
import Show from './Component/Card/Show'
import Footer from './Component/Footer/Footer'
import HeroFooter from './Component/Footer/HeroFooter'
import { ToastContainer } from 'react-toastify'



const promis =async()=>{
  const res =await fetch("/football.json")
  return res.json()
  
}




function App() {

  const player = promis()


  const [coine,setCoine]=useState(10000)

  return (
    <>
      <Navbar></Navbar>
      <Hero></Hero>

      <Suspense
        fallback={
          <div className="flex justify-center mt-40">
            <span className=" loading loading-spinner loading-xl"></span>
          </div>
        }
      >
        <Card coine={coine} setCoine={setCoine} player={player}></Card>
      </Suspense>
      <HeroFooter></HeroFooter>
      <Footer></Footer>
      <ToastContainer />
    </>
  );
}

export default App
