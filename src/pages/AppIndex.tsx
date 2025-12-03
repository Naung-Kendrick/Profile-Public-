import { useSelector } from "react-redux"
import type { AppState } from "../store"
import MenuCard from "../components.tsx/MenuCard"


function AppIndex() {
  const { filterList } = useSelector((state: AppState) => state.menu)

  return (
    <div className="w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4">
      {filterList.length ? (
        filterList.map(i => (
          <MenuCard key={i.id} menu={i} />
        ))
      ) : (
        <h1 className="text-lg font-semibold">No Menu Found</h1>
      )}
    </div>
  )
}

export default AppIndex