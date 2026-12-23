
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "https://campusfind-api-yvq8.onrender.com/api/items";

function App() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Electronics",
    type: "Lost",
    location: "Main Building",
    contactName: "",
    contactEmail: ""
  });

  const fetchItems = async () => {
    try {
      const response = await axios.get(API);
      setItems(response.data);
    } catch (error) {
      setMessage("Could not load items. Please check the backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const submitItem = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API, form);
      setMessage("Your item has been reported successfully!");
      setShowForm(false);
      setForm({
        title: "",
        description: "",
        category: "Electronics",
        type: "Lost",
        location: "Main Building",
        contactName: "",
        contactEmail: ""
      });
      fetchItems();
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to submit item.");
    }
  };
  const markAsCompleted = async (item) => {
  const newStatus = item.type === "Lost" ? "Recovered" : "Returned";

  try {
    await axios.patch(`${API}/${item._id}/status`, {
      status: newStatus
    });

    setMessage("Item successfully marked as completed!");
    fetchItems();
  } catch (error) {
    setMessage("Could not update item status.");
  }
};

  const visibleItems = items.filter((item) => {
  const matchesSearch =
    `${item.title} ${item.description} ${item.location}`
      .toLowerCase()
      .includes(search.toLowerCase());

  const isActive =
    item.status !== "Recovered" && item.status !== "Returned";

  return matchesSearch &&
    isActive &&
    (filter === "All" || item.type === filter);
});

  const recovered = items.filter(
    (item) => item.status === "Recovered" || item.status === "Returned"
  ).length;

  return (
    <div className="app">
      <nav className="navbar">
        <a className="brand" href="#">campusfind<span>.</span></a>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#browse">Browse items</a>
          <a href="#about">About</a>
        </div>
        <button className="nav-button" onClick={() => setShowForm(true)}>
          + Report item
        </button>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow">YOUR CAMPUS, CONNECTED</p>
            <h1>Lost something?<br /><span>Let's help you find it.</span></h1>
            <p className="hero-text">
              A simple space to report, discover and recover belongings
              around campus.
            </p>
            <div className="hero-actions">
              <button className="primary-button" onClick={() => setShowForm(true)}>
                + Report an item
              </button>
              <a className="secondary-button" href="#browse">Explore listings ↗</a>
            </div>
          </div>
          <div className="hero-note">
            <span className="note-icon">⌕</span>
            <p>Lost on campus?</p>
            <strong>You're in the right place.</strong>
            <span className="note-small">One community. One place to reconnect.</span>
          </div>
        </section>

        <section className="stats">
          <div><strong>{items.length}</strong><span>Items reported</span></div>
          <div><strong>{items.filter(i => i.type === "Lost").length}</strong><span>Lost items</span></div>
          <div><strong>{items.filter(i => i.type === "Found").length}</strong><span>Found items</span></div>
          <div><strong>{recovered}</strong><span>Recovered</span></div>
        </section>

        <section className="browse-section" id="browse">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE COMMUNITY BOARD</p>
              <h2>Recently reported</h2>
              <p className="muted">Browse items reported by your campus community.</p>
            </div>
            <button className="outline-button" onClick={() => setShowForm(true)}>
              + Add listing
            </button>
          </div>

          <div className="toolbar">
            <input
              className="search-input"
              placeholder="⌕  Search by item or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div className="filters">
              {["All", "Lost", "Found"].map((type) => (
                <button
                  key={type}
                  className={filter === type ? "filter active" : "filter"}
                  onClick={() => setFilter(type)}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {message && <p className="message">{message}</p>}

          {loading ? (
            <p className="empty">Loading campus listings...</p>
          ) : visibleItems.length === 0 ? (
            <div className="empty">
              <span>⌕</span>
              <h3>No items found</h3>
              <p>Try another search or report an item to get started.</p>
              <button className="primary-button" onClick={() => setShowForm(true)}>
                Report an item
              </button>
            </div>
          ) : (
            <div className="item-grid">
              {visibleItems.map((item) => (
                <article className="item-card" key={item._id}>
                  <div className="item-top">
                    <span className="item-symbol">◇</span>
                    <span className={item.type === "Lost" ? "tag lost" : "tag found"}>
                      {item.type}
                    </span>
                  </div>
                  <p className="category">{item.category}</p>
                  <h3>{item.title}</h3>
                  <p className="description">{item.description}</p>
                  <div className="item-footer">
                    <span>⌖ {item.location}</span>
                    <span>{item.status}</span>
                  </div>
                  <a className="contact-link" href={`mailto:${item.contactEmail}`}>
  Contact reporter ↗
</a>

<button
  className="primary-button"
  onClick={() => markAsCompleted(item)}
>
  {item.type === "Lost" ? "Mark as Recovered" : "Mark as Returned"}
</button>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="about" id="about">
          <p className="eyebrow">WHY CAMPUSFIND?</p>
          <h2>Small things matter.</h2>
          <p>CampusFind brings lost and found reporting into one organised,
          searchable space, making it easier for students to reconnect
          with their belongings.</p>
        </section>
      </main>

      <footer>
        <a className="brand" href="#">campusfind<span>.</span></a>
        <p>Made for campus communities.</p>
      </footer>

      {showForm && (
        <div className="modal-backdrop" onClick={() => setShowForm(false)}>
          <form className="report-form" onSubmit={submitItem}
            onClick={(e) => e.stopPropagation()}>
            <button type="button" className="close-button"
              onClick={() => setShowForm(false)}>×</button>
            <p className="eyebrow">CAMPUS COMMUNITY</p>
            <h2>Report an item</h2>
            <p className="muted">Share a few details to help reconnect an item.</p>

            <label>Item name</label>
            <input required maxLength="80" value={form.title}
              onChange={e => setForm({...form, title: e.target.value})}
              placeholder="e.g. Black water bottle" />

            <label>Description</label>
            <textarea required maxLength="500" value={form.description}
              onChange={e => setForm({...form, description: e.target.value})}
              placeholder="Describe the item..." />

            <div className="form-row">
              <div><label>Report type</label>
                <select value={form.type}
                  onChange={e => setForm({...form, type: e.target.value})}>
                  <option>Lost</option><option>Found</option>
                </select>
              </div>
              <div><label>Category</label>
                <select value={form.category}
                  onChange={e => setForm({...form, category: e.target.value})}>
                  <option>Electronics</option><option>Accessories</option>
                  <option>Stationery</option><option>Clothing</option>
                  <option>Documents</option><option>Other</option>
                </select>
              </div>
            </div>

            <label>Campus location</label>
            <select value={form.location}
              onChange={e => setForm({...form, location: e.target.value})}>
              {["Main Building", "Library", "Computer Labs", "Canteen",
                "Auditorium", "Sports Ground", "Parking Area", "College Bus",
                "Other"].map(place => <option key={place}>{place}</option>)}
            </select>

            <label>Your name</label>
            <input required value={form.contactName}
              onChange={e => setForm({...form, contactName: e.target.value})}
              placeholder="Your name" />

            <label>Email address</label>
            <input required type="email" value={form.contactEmail}
              onChange={e => setForm({...form, contactEmail: e.target.value})}
              placeholder="you@example.com" />

            <button className="primary-button submit-button" type="submit">
              Submit report →
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;
