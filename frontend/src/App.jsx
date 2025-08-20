
import Add from './components/Add'
import Navbar from './components/Navbar'
import Login from './components/Login'
import Product from './components/Product'
import{Routes,Route} from 'react-router-dom'
import PrivateRoutes from './components/PrivateRoute'
const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/' element={<Product/>}></Route>
        <Route element={<PrivateRoutes/>}>
        <Route path='/add' element={<Add/>}></Route>
        </Route>
      </Routes>
      
    </div>
  )
}

export default App

