function SiteFooter() {
  return (
    <footer className="site-footer text-white pt-5 pb-4 mt-auto">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-4">
            <h5 className="fw-bold">SpiceGarden</h5>
            <p className="mb-0">Fresh ingredients, quick delivery, and bold flavors for every craving.</p>
          </div>
          <div className="col-md-4">
            <h6 className="fw-bold">Contact</h6>
            <p className="mb-1"><i className="bi bi-geo-alt me-2" />221B Food Street, New York</p>
            <p className="mb-1"><i className="bi bi-telephone me-2" />+1 987 654 3210</p>
            <p className="mb-0"><i className="bi bi-envelope me-2" />hello@spicegarden.com</p>
          </div>
          <div className="col-md-4">
            <h6 className="fw-bold">Follow Us</h6>
            <div className="d-flex gap-3 fs-4">
              <a href="#" className="text-white"><i className="bi bi-facebook" /></a>
              <a href="#" className="text-white"><i className="bi bi-instagram" /></a>
              <a href="#" className="text-white"><i className="bi bi-twitter-x" /></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
