import { FutariLoader } from "@/components/futari-loader"
import SearchBox from "./search-box"
export default function MapContainer() {
  return (
    <div className="flex h-screen w-screen items-center justify-center bg-white">
      <SearchBox />
      <FutariLoader />
    </div>
  )
}
