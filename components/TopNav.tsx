import { GitBranch } from "lucide-react"
import { Button } from "./ui/button"

const TopNav = () => {
  return (
    <div className="sticky bg-gray-50 inset-0 pt-0.5 z-50">
        <div className="container mx-auto flex flex-col pb-5 my-5">
            <h2 className="text-gray-400 uppercase">powered by</h2>
            <div className="flex justify-between items-center">
                <div className="font-extrabold text-3xl">
                    SafeDep
                </div>

                <Button className="bg-[#148677c7] rounded-sm">
                    <p className="text-white text-xl flex items-center gap-2"><GitBranch /> Install GitHub App</p>
                </Button>
            </div>
        </div>      
    </div>
  )
}

export default TopNav
