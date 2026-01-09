import InsightsBox from '@/components/InsightsBox'
import Overview from '@/components/Overview'
import TopNav from '@/components/TopNav'
import Vulnerabilities from '@/components/Vulnerabilities'

const EcosystemPage = () => {
  return (
    <div className=''>
      <TopNav />

      <main className="space-y-14 mt-8">

      <InsightsBox />

      {/* <Overview /> */}
      <Vulnerabilities />

      </main>
    </div>
  )
}

export default EcosystemPage
