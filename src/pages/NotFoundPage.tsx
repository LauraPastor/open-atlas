import Layout from '../components/layout/Layout'

export default function NotFoundPage() {
  return (
    <Layout>
      <section className="not-found">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p>The page you requested does not exist in Knowledge Atlas.</p>
        <a href="#/">Return to subjects</a>
      </section>
    </Layout>
  )
}
