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
        <p className="mt-2">A ReactJS system with:</p>

        <a
          href="https://beni-three.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary mt-2"
        >
          Open My System
        </a>
      </div>

      <div className="card shadow p-4">
        <h3>Mobile App</h3>
        <p className="mt-2">Mobilea.</p>

        <a
          href="https://appetize.io/embed/b_clf3yzcnyyg5af25nlkyh7d7ty?device=pixel9pro&launchUrl=exp%3A%2F%2Fu.expo.dev%2F933fd9c0-1666-11e7-afca-d980795c5824%3Fruntime-version%3Dexposdk%253A54.0.0%26channel-name%3Dproduction%26snack%3D%2540beniqty%252Fbeniii%26snack-channel%3DzzkpVNdcpC&params=%7B%22EXDevMenuDisableAutoLaunch%22%3Atrue%2C%22EXKernelDisableNuxDefaultsKey%22%3Atrue%7D&appearance=dark&deviceColor=white&scale=auto&orientation=portrait&centered=both"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary mt-3"
        >
          Open my apps
        </a>
      </div>

      {/* FOOTER */}
      <div className="text-center mt-5 text-muted">
        © {new Date().getFullYear()} Your Name. All rights reserved.
      </div>

    </div>
  );
}
