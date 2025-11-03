import './App.css'
import myphoto from "/girl.avif";
function App() {
  return (
    <>
      <div>
        <div className="profile-card">
          <h1>✨ My Cute Profile ✨</h1>
          <img class = "photo" src={myphoto} alt="girl" />
          <h1>Curious Learner</h1>
          <p>A curious learner and <br></br>React explorer🚀</p>
          <p class = "text">"Keep learning, keep building."</p>
        </div>
      </div>
    </>
  )
}

export default App
