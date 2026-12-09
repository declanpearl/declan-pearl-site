import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'

export default function NotFound() {
  return (
    <>
      <PageHeader eyebrow="404" title="Page not found">That page doesn’t exist or has moved.</PageHeader>
      <div className="wrap" style={{ paddingBottom: 96 }}>
        <Link to="/" className="btn primary">Back to home</Link>
      </div>
    </>
  )
}
