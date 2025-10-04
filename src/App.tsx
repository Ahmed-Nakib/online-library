
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { FavoriteProvider } from '@/context/FavoriteContext'
import { Outlet } from 'react-router'

const App = () => {
  return (
    <>
    
    <FavoriteProvider>
         <Header />
         <Outlet />
         <Footer />
    </FavoriteProvider>
  
    </>
  )
}

export default App
