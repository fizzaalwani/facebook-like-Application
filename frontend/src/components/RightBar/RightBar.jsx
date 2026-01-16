import React, { useContext, useEffect, useState } from 'react';
import { PostContext } from '../../context/PostContext'; // Adjust path based on your file structure
import './RightBar.css';
import { Link } from 'react-router-dom';

const RightBar = () => {
  const { fetchUsers, users, loading, error, fetchOnlineFriends, onlineFriends } = useContext(PostContext);
  const [visibleUsers, setVisibleUsers] = useState(5); // Initially display 5 users

  useEffect(() => {
    fetchUsers(); // Fetch users when the component mounts
    fetchOnlineFriends();
  }, []);


  const handleLoadMore = () => {
    setVisibleUsers((prev) => prev + 5); 
  };

  return (
    <div className="rightbar">
      {/* Friend Suggestions */}
      <div className="rightbar-section" style={{ minHeight: '70vh', overflowY: 'auto' }}>
        <h3 className="section-title">People You May Know</h3>
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <div className="suggestions">
            {users.length === 0 ? (
              <p>No users found</p>
            ) : (
              users.slice(0, visibleUsers).map((user) => (
                <div className="suggestion" key={user.userId}>
                 <img 
  src={user.userProfilePic ? `http://localhost:4000/uploads/${user.userProfilePic}` : "https://via.placeholder.com/50"} 
  alt="Online" 
/>


                  <div>
                  <Link to={`/profile/${user.userId}`}  style={{textDecoration:"none"}}>
                    <p className="friend-name">{user.userName}</p>
                   
                    <button className="add-btn">View Profile</button>
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
        {users.length > visibleUsers && (
          <button className="load-more-btn" onClick={handleLoadMore}>
            <span className="arrow">↓</span> Load More
          </button>
        )}
      </div>


      {/* Online Friends */}
      <div className="rightbar-section">
    <h3 className="section-title">Online Friends</h3>
    {loading ? (
        <p>Loading online friends...</p>
    ) : error ? (
        <p>{error}</p>
    ) : (
        <div className="online-friends-list">
            {onlineFriends.length === 0 ? (
                <p>You don't have any online friends right now.</p>
            ) : (
                onlineFriends.map((friend) => (
                    <Link to={`/profile/${friend.FriendID}`} style={{ textDecoration: "none" }} key={friend.FriendID}>
                        <div className="online-friend">
                            <img
                                src={friend.FriendProfilePic ? `http://localhost:4000/uploads/${friend.FriendProfilePic}` : "https://via.placeholder.com/50"}
                                alt="Online"
                            />
                            <span className="online-status"></span>
                            <p>{friend.FriendName}</p>
                        </div>
                    </Link>
                ))
            )}
        </div>
    )}
</div>

 {/* Latest Activities */}
 <div className="rightbar-section">
        <h3 className="section-title">Latest Activities</h3>
        <ul className="activity-list">
          <li><b>John</b> liked your photo</li>
          <li><b>Sarah</b> commented on your post</li>
          <li><b>Mike</b> started following you</li>
        </ul>
      </div>

    </div>
  );
};

export default RightBar;
