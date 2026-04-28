import Rating from "./components/Rating";
import Counter  from "./components/Counter";
import Todo from './components/Todo';
import { useState } from "react";


const App = () => {
    const [nav, setNav] = useState(0);

    return <>
    <h2> Welcome Back Boss !!</h2>
    <div>
        <button onClick={ () => setNav(0)}>Counter</button>
        <button onClick={() => setNav(1)}>Todo</button>
    </div>
    <div className="container">
    { nav == '0' ? <Counter/> : <Todo/>}
    </div>
    </>;
}

export default App;
