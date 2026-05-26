import { Outlet } from 'react-router'
import Header from './layout/header/Header';

function App() {

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
    </>
  )
}

export default App
