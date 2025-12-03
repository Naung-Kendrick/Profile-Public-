import { Outlet } from 'react-router-dom'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { setFilterList, setIsFetchingMenu, setMenuList } from '../store/menuSlice';
import Header from '../components.tsx/Header';

function AppStarter() {
  const dispatch = useDispatch();
  
  useEffect(() => {
    const startUp = async () => {
      dispatch(setIsFetchingMenu(true))
      try {
        const response = await fetch("/config/data.json")
        const data = await response.json();
        dispatch(setMenuList(data.menu));
        dispatch(setFilterList(data.menu));
      } catch (err) {
        console.log("Fetching json error >>>", err)
      } finally {
        dispatch(setIsFetchingMenu(false))
      }
    }

    startUp();
  }, [])

  return (
    <div className='w-full min-h-screen bg-gray-200 relative'>
      <Header/>
        

        <div className='w-full h-full p-2 md:px-10 md:py-4'>
            <Outlet />
        </div>
    </div>
  )
}

export default AppStarter