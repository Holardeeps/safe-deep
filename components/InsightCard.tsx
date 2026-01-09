import { Home } from "lucide-react"
import { Card, CardContent, CardHeader } from "./ui/card"

type constType = {
    name: string,
    icon: string,
    value: string | number,
}

const InsightCard = ({ constant }: { constant: constType}) => {
  return (
    <Card className="w-full max-w-md">
      <CardContent>
        <div className=" space-y-6">
            <div className="flex items-center gap-2">
                <Home className={`w-7 h-7 border p-1 rounded-sm ${constant.name === 'Vulnerabilities' ? 'text-red-500' : 'text-[#148677c7]'}`} />
                <span className="text-lg">{constant.name}</span>
            </div>
            <div className={`text-3xl font-semibold ${constant.name === 'OpenSSF Scorecard' && 'text-[#148677c7]'}`}>{constant.value}</div>
        </div>
      </CardContent>
    </Card>
  )
}

export default InsightCard
