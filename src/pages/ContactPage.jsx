function ContactPage() {
  return (
    <section className="container py-5">
      <div className="row g-4">
        <div className="col-lg-7">
          <div className="bg-white rounded-4 shadow-sm p-4">
            <h2 className="fw-bold mb-4">Contact Us</h2>
            <form>
              <div className="mb-3"><label className="form-label">Name</label><input type="text" className="form-control" /></div>
              <div className="mb-3"><label className="form-label">Email</label><input type="email" className="form-control" /></div>
              <div className="mb-3"><label className="form-label">Message</label><textarea className="form-control" rows="4" /></div>
              <button type="button" className="btn btn-danger">Send Message</button>
            </form>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="bg-white rounded-4 shadow-sm p-4 h-100">
            <h4 className="fw-bold mb-3">Restaurant Info</h4>
            <p><i className="bi bi-geo-alt me-2 text-danger" />221B Food Street, New York</p>
            <p><i className="bi bi-telephone me-2 text-danger" />+1 987 654 3210</p>
            <p><i className="bi bi-envelope me-2 text-danger" />hello@spicegarden.com</p>
            <p className="mb-0"><i className="bi bi-clock me-2 text-danger" />Mon - Sun: 10:00 AM - 11:00 PM</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactPage
