import TopNav from '@/components/TopNav'
import InsightsBox from '@/components/InsightsBox'
import Hub from '@/components/Hub'

export type Param = {
    ecosystem: string;
    name: string;
    version: string;
  };

type ParamType = {
  params: Param;
}

const EcosystemPage = ({ params }: ParamType) => {
  return (
    <div className=''>
      <TopNav />

      <main className="space-y-6 mt-8">

      <InsightsBox param={params} />

      <Hub param={params} />
      </main>
    </div>
  )
}

export default EcosystemPage
