import { useState } from "react";

const FunctionalFile = ( props ) => {

    const [ count , setCount ] = useState(0);

    return (
        <div className="container">
            <h1>Hello React : {props.name} & Counts : {count}</h1>
            <button className="btn btn-primary mx-2" onClick={() => {
                setCount(count + 1)
            }}>Count Increase + 1</button>
            <button className="btn btn-danger" onClick={() => {
                setCount(count - 1)
            }}>Count Increase - 1</button>
        </div>
    )
}

export default FunctionalFile;

/**
 * We can pass props 2 method.
 * 1st : pass props in the fileName like FunctionalFile = (props) &
 * 2nd : pass the props-name in curly brases in fileName like const FunctionalFile = ({name})
 * if 1st method use then access like <h1> {props.name} </h1>
 * if 2nd method use then access like <h1> {name} </h1>
 */