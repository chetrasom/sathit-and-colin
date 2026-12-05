import "./test-cover-style.css";
import "./test-transition-style.css";
import "./test-maincontent-style.css";

// Stages
// import CoverTest from "./stages/CoverTest";
// import TransitionTest from "./stages/TransitionTest";
import MainContentTest from "./stages/MainContentTest";

export default function TestPage() {
    return (
        <>
            {/* <CoverTest /> */}
            {/* <TransitionTest /> */}
            <MainContentTest />
        </>
    )
}