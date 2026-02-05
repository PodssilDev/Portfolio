import {Navbar} from "@/layout/Navbar";
import {Profile} from "@/sections/Profile";
import {About} from "@/sections/About";
import {Experience} from "@/sections/Experience";
import {Projects} from "@/sections/Projects";
import {Contact} from "@/sections/Contact";
import { Footer } from "./layout/Footer";

function App() {
    return (
        <div className ="min-h-screen overflow-x-hidden">
            <Navbar />
            <main>
                <Profile />
                <About />
                <Projects />
                <Experience />
                <Contact />
            </main>
            <Footer/>
        </div>
    )
}

export default App;
