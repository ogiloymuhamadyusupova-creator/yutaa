import { useState } from 'react'
import './App.css'
import { Routes, Route } from "react-router-dom"


import You from './You'
import Second from './Second'
import Cake from './Cake'
import Pap from './Pap'
import Mochi from './Mochi'
import Video from './Video'
import San from './San'
import Svd from './Svd'
import Aps from './Aps'
import Bir from './Bir'
import Biri from './Biri'
import Birin from './Birin'
import Domla from './Domla'
import Ozi from './Ozi'
import Qilgan from './Qilgan'
import Yangi from './Yangi'
import Youtube from './Youtube'
import Menu from './Menu'
import Short from './Short'
import Music from './Music'
import Fase from './Fase'
import Nature from './Nature'
import House from './House'
import Imtixon from './Imtixon'
import Profil from './Profil'
import Job from './Job'
import Anya from './Anya'
import Artel from './Artel'
import Panda from './Panda'
import Beline from './Beline'



















function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Routes>
     <Route path='/you' element={<You/>} />

     <Route path='/second' element={<Second />} />

     <Route path='/cake' element={<Cake />} />

     <Route path='/pap' element={<Pap />} />

     <Route path='/mochi' element={<Mochi />} />

     <Route path='/video' element={<Video />} />

     <Route path='/san' element={<San />} />

     <Route path='/svd' element={<Svd />} />

     <Route path='/aps' element={<Aps />} />

     <Route path='/bir' element={<Bir />} />

     <Route path='/biri' element={<Biri />} />

     <Route path='/birin' element={<Birin />} />

     <Route path='/domla' element={<Domla />} />

     <Route path='/ozi' element={<Ozi />} />

     <Route path='/qilgan' element={<Qilgan />} />

     <Route path='/yangi' element={<Yangi />} />

     <Route path='/youtube' element={<Youtube />} />

     <Route path='/menu' element={<Menu />} />

     <Route path='/music' element={<Music />} />

     <Route path='/short' element={<Short />} />

     <Route path='/fase' element={<Fase />} />

     <Route path='/house' element={<House />} />

     <Route path='/nature' element={<Nature />} />

     <Route path='/imtixon' element={<Imtixon/>} />

     <Route path='/profil' element={<Profil/>} />

     <Route path='/job' element={<Job/>} />

     <Route path='/anya' element={<Anya/>} />

     <Route path='/artel' element={<Artel/>} />

     <Route path='/panda' element={<Panda/>} />

     <Route path='/beline' element={<Beline/>} />











     






     





    </Routes>
    </>
  )
}

export default App
