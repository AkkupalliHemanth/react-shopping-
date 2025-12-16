import React,{useState} from 'react'
import Banner from '../components/Banner'
import Footer from '../components/Footer'
import Collections from '../components/Collections'
import Header from '../components/Header'
import { Gents ,Ladies} from '../data'
import WomenCollection from '../components/WomenCollection'


export const MainPage = () => {

  const [gentsFashion, setGentsFashion]=useState(Gents)
   const [ladiesFashion, setLadiesFashion]=useState(Ladies)
  console.log(Gents)
  return (
    <div>
      <Header/>
      <Banner/>
      <Collections gentsFashion = {gentsFashion}/>
      <WomenCollection ladiesFashion={ladiesFashion}/>
      <Footer/>
      
    </div>
  )
}
