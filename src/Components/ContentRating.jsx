
import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();
    this.state = {
      likes: 0,
      dislikes: 0,
      handleLike:() => {
        this.setState((prevState) => ({
          likes: prevState.likes + 1
        }));
      },
      handleDislike:() => {
        this.setState((prevState) => ({
          dislikes: prevState.dislikes + 1
        }));
      }
    }
    
  }
  render() {
    return (
     <>
     <div className='content-rating'>
      <p>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Soluta cum ipsum inventore suscipit? Repellat possimus porro fugiat ut quaerat quibusdam quia obcaecati voluptatibus? Sed eligendi voluptate, tenetur vel harum et? Lorem ipsum dolor sit amet, consectetur adipisicing elit. At amet mollitia voluptate illum facere vero accusantium, ullam, iusto dolores sunt eum quod repellat, nemo quia. Unde corrupti quod voluptatum ipsa. Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum, quas quae. Inventore voluptatem ducimus sequi fuga. Placeat, perferendis natus. Mollitia minima fuga quidem quis dicta vel cumque architecto, sit iste.
      </p>
      <div className='rating-buttons'>
        <button className="like-button" onClick={this.state.handleLike}>
          Like ({this.state.likes})
          </button>
          <button className="dislike-button" onClick={this.state.handleDislike}>
          Dislike ({this.state.dislikes})
          </button>
      </div>
     </div>
     </>
    );
  }
}

export default ContentRating;
