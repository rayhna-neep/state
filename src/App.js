import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Person: {
        fullName: "rayhan youssef",
        bio: "A passionate web developer who loves React.",
        imgSrc: "/pro.jpg",
        profession: "Frontend Developer",
      },
      shows: true,
      timeSinceMount: 0, // to track how long component has been mounted
    };
  }

  // Method to toggle the show state
  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }));
  };

  // Lifecycle method: runs once when the component mounts
  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMount: prevState.timeSinceMount + 1,
      }));
    }, 1000); // updates every second
  }

  // Lifecycle method: cleanup when component unmounts
  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    const { Person, shows, timeSinceMount } = this.state;

    return (
      <div className="App">
        <header className="App-header">

          {shows && (
            <div className="profile">
              <img
                 src={Person.imgSrc}
                 alt="profile"
                 style={{ width: "300px", height: "300px", borderRadius: "50%" }}
              />
              <h1>{Person.fullName}</h1>
              <p>{Person.bio}</p>
              <h3>{Person.profession}</h3>
            </div>
          )}

                    <button onClick={this.toggleShow}>
            {shows ? "Hide Profile" : "Show Profile"}
          </button>

          <p>⏱ Time since component mounted: {timeSinceMount} seconds</p>
        </header>
      </div>
    );
  }
}

export default App;
