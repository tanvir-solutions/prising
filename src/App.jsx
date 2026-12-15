import { Suspense } from "react";
import "./App.css";
// import DaisyNav from "./componants/Daisynav/DaisyNav";
import Navbar from "./componants/NavBar/Navbar";
import Prising from "./componants/PrisingOption/Prising";

const prisingPromise = fetch("./prisingData.json").then((response) =>
  response.json(),
);

function App() {
  return (
    <>
      <header id="center">
        <Navbar></Navbar>

        {/* <DaisyNav ></DaisyNav> */}
      </header>
      <main>
        <Suspense
          fallback={
            <div className="flex justify-center items-center min-h-screen">
              <span className="loading loading-spinner loading-xl"></span>
            </div>
          }
        >
          <Prising prisingPromise={prisingPromise}></Prising>
        </Suspense>
      </main>
    </>
  );
}

export default App;
