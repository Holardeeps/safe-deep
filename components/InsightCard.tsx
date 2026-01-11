import { Book, BookA, Bug, Earth, FileBadge, FileBadge2, Home, InfoIcon } from "lucide-react"
import { Card, CardContent, CardHeader } from "./ui/card"
import { constType } from "./InsightsBox"


const InsightCard = ({ constant }: { constant: constType}) => {
  return (
    <Card className="w-full max-w-md">
      <CardContent>
        <div className=" space-y-6">
            <div className="flex items-center gap-2">
              {
                constant.name === "Version" ? <InfoIcon className="size-7 border p-1 rounded-sm text-[#148677c7]" /> : 
                  constant.name === "Vulnerabilities" ? <Bug className="size-7 border p-1 rounded-sm text-red-500" /> : 
                    constant.name === "License" ? <FileBadge className="size-7 border p-1 rounded-sm text-[#148677c7]" /> : 
                      constant.name === "Ecosystem" ? <Earth className="size-7 border p-1 rounded-sm text-[#148677c7]" /> : 
                        <BookA className="size-7 border p-1 rounded-sm text-[#148677c7]" />
              }
                <span className="text-lg">{constant.name}</span>
            </div>
            <div 
              className={`text-3xl font-semibold ${constant.name === 'OpenSSF Scorecard' && 'text-[#148677c7]'}`}
            >
              {constant.value}{constant.name === "OpenSSF Scorecard" && "/10"}
            </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default InsightCard
