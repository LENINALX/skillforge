import { RankingList } from '../components/RankingCard'

export default function RankingPage({ ranking, user }) {
  return (
    <div className="page narrow">
      <h2 className="page-title">🏆 Ranking Global <small className="live">● en vivo</small></h2>
      <section className="card"><RankingList ranking={ranking} userId={user.id} /></section>
    </div>
  )
}
