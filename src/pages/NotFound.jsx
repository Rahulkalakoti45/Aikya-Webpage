import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="container narrow center">
        <p className="eyebrow">404</p>
        <h1>We couldn't find that page</h1>
        <p className="lead">It may have moved. Try our full list of services instead.</p>
        <div className="btn-row center-row">
          <Link to="/" className="btn btn-primary">Go home</Link>
          <Link to="/catalog" className="btn btn-outline">All services</Link>
        </div>
      </div>
    </section>
  )
}
