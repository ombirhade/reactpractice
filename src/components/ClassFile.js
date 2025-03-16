import { Component } from "react";
import UserContext from "../utilities/UserContext";

export default class ClassFile extends Component {
  constructor(props) {
    super(props);
    this.state = {
      counts: 0,
    };
  }
  render() {
    return (
      <div className="container">
        <UserContext.Consumer>
          {({ user }) => <h1>User : {user}</h1>}
        </UserContext.Consumer>
        <hr />
        <h1>Counts : {this.state.counts}</h1>
        <button
          className="btn btn-primary"
          onClick={() => {
            this.setState({
              counts: this.state.counts + 1,
            });
          }}
        >
          Increase + 1
        </button>
        <button
          className="btn btn-danger mx-2"
          onClick={() => {
            this.setState({
              counts: this.state.counts - 1,
            });
          }}
        >
          Increase - 1
        </button>
      </div>
    );
  }
}
