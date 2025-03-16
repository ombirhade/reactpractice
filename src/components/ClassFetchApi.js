import { Component } from "react";

export default class ClassFetchApi extends Component {
  constructor(props) {
    super(props);
    console.log("Constructor")
    this.state = {
      userData: {
        name: "IDK",
        type: "IDK",
        bio: "IDK",
      },
    };
  }


  async componentDidMount(){
    console.log("componentDidMount")
    const api = await fetch("https://api.github.com/users/roshanbachhav")
    const json = await api.json();
    this.setState({
        userData : json
    })
  }


  render() {
    console.log("Render")
    const { name , bio , type , avatar_url } = this.state.userData;
    return (
      <div className="container mt-5 mb-5">
        <div className="row g-2 d-flex justify-content-center text-center">
          <div className="col-md-4">
            <div className="card p-3 text-center px-4">
              <div className="user-image">
                <img
                  src={avatar_url}
                  className="rounded-circle"
                  width="200"
                />
              </div>

              <div className="user-content">
                <h5 className="mb-0">Name : {name}</h5>
                <span>Type : {type}</span>
                <p>
                  {bio}
                </p>
              </div>

              <div className="ratings">
                <i className="fa fa-star"></i>
                <i className="fa fa-star"></i>
                <i className="fa fa-star"></i>
                <i className="fa fa-star"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
