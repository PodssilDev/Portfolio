import {Navbar} from "@/layout/Navbar";
import {Profile} from "@/sections/Profile";
import {About} from "@/sections/About";
import {Experience} from "@/sections/Experience";
import {Projects} from "@/sections/Projects";
import {Certifications} from "@/sections/Certifications";
import {Contact} from "@/sections/Contact";

function App() {
    return (
        <div className ="min-h-screen overflow-x-hidden">
            <Navbar />
            <main>
                <Profile />
                <About />
                <Experience />
                <Projects />
                <Certifications />
                <Contact />
            </main>
        </div>
    )
}

export default App;
