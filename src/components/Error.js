import { Link, useRouteError } from 'react-router-dom'

const Error = () => {
    const error = useRouteError();
    console.log(error);

    return (
        <div className="container">
            <h1>Opps Something went wrong...</h1>
            <h3>{error.status} : {error.statusText}</h3>
            <p>{error.error.message}</p>
            <Link to="/"><button className="btn btn-primary">GO BACK</button></Link>
        </div>
    )
}

export default Error;