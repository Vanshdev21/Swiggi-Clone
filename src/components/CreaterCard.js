import React from "react";

class CreaterCard extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      user: null,
      loading: true,
      error: null,
    };
  }

  async componentDidMount() {
    try {
      const response = await fetch("https://api.github.com/users/Vanshdev21");

      if (!response.ok) {
        throw new Error("Failed to fetch GitHub profile");
      }

      const data = await response.json();

      this.setState({
        user: data,
        loading: false,
      });
    } catch (error) {
      this.setState({
        error: error.message,
        loading: false,
      });
    }
  }

  render() {
    const { user, loading, error } = this.state;

    if (loading) {
      return <h2>Loading profile...</h2>;
    }

    if (error) {
      return <h2>{error}</h2>;
    }

    return (
      <div className="creator-card">
        <img src={user.avatar_url} alt={user.login} width="100" />

        <h2>{user.name}</h2>

        <p>@{user.login}</p>

        <p>{user.bio}</p>

        <p>📍 {user.location}</p>

        <p>👥 {user.followers} Followers</p>

        <p>📦 {user.public_repos} Public Repositories</p>

        <a href={user.html_url} target="_blank" rel="noreferrer">
          View GitHub Profile
        </a>
      </div>
    );
  }
}

export default CreaterCard;
