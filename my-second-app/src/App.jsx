import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import HomeClass from "./ClassComponent/HomeClass";
import AboutClass from "./ClassComponent/AboutClass";
import ContactClass from "./ClassComponent/ContactClass";

function App() {
  return (
    <div>
      <h1>Hello Everyone!</h1>
      <h3>Welcome to React</h3>
      <Home />
      <HomeClass />
      <About />
      <AboutClass />
      <Contact />
      <ContactClass />
    </div>
  )
}
export default App;