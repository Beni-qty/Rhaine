export default function Home() {
  return (
    <div className="container mt-5">

      <div className="text-center mb-5">
        <h1 className="fw-bold">Hi, I'm <span style={{color:'#007bff'}}>Rhaine Justin</span></h1>
        <p className="lead">Web Developer • App Developer • ReactJS Programmer</p>
      </div>

      {/* ABOUT SECTION */}
      <div className="card shadow p-4 mb-4">
        <h3>About Me</h3>
        <p>
          I am a student developer capable of creating modern web systems using 
          ReactJS, Bootstrap, and LocalStorage. Below is my final project which includes 
          Login, CRUD, Search, and Dashboard.
        </p>
      </div>

      {/* PROJECT SECTION */}
      <div className="card shadow p-4">
        <h3>My System (Final Output)</h3>
        <p className="mt-2">A ReactJS system with: Login, CRUD, Search, Table View, and Admin Dashboard.</p>

        <a
          href="https://beni-three.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary mt-3"
        >
          Open My System
        </a>
      </div>

      {/* FOOTER */}
      <div className="text-center mt-5 text-muted">
        © {new Date().getFullYear()} Your Name. All rights reserved.
      </div>

    </div>
  );
}
