
import TrendsChart from "./TrendsChart"
import { TopProducts } from "./TopProducts"
import { CustomerLoyalty } from "./CustomerLoyalty"

const DetailedAnalytics = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <TrendsChart />
      <div className="space-y-4">
        <TopProducts />
        <CustomerLoyalty />
      </div>
    </div>
  )
}

export default DetailedAnalytics
