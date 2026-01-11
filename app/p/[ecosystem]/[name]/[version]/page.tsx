import TopNav from '@/components/TopNav'
import InsightsBox from '@/components/InsightsBox'
import Hub from '@/components/Hub'
import { getPackageInsights } from '@/app/actions/getPackageInsights';
import { getMalwareAnalysis } from '@/app/actions/getMalysis';

export type Param = {
    ecosystem: string;
    name: string;
    version: string;
  };

type ParamType = {
  params: Param;
}

const EcosystemPage = async ({ params }: ParamType) => {

  const { ecosystem, name, version } = await params

  const insights = await getPackageInsights(ecosystem, name, version)
  const malysis = await getMalwareAnalysis(ecosystem, name, version)
  
  return (
    <div className=''>
      <TopNav />

      <main className="space-y-6 mt-8">

      <InsightsBox param={params} />

      <Hub param={params} insights={insights} malysis={malysis} />
      </main>
    </div>
  )
}

export default EcosystemPage
