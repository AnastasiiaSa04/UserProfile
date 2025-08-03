import React, {useState, useEffect} from "react";
import axios from "axios";
import styles from "./userProfile.module.css";

const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    setLoading(true);
    try {
      const response = await axios.get('https://randomuser.me/api');
      console.log('Answer: ', response.data);
      setUser(response.data.results[0]);
    } catch (error) {
      console.error('Error loading user data:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchUser();
  }, []);

  if (loading || !user) return <p className={styles.loading}>Loading...</p>;

  return (
    <div className={styles.cards}>
      <img src={user.picture.large} className={styles.avatar} alt="User" />
      <h2>{user.name.first} {user.name.last}</h2>
      <p>{user.email}</p>
      <p>{user.location.city}, {user.location.country}</p>
      <button onClick={fetchUser} className={styles.btn}>New user</button>
    </div>
  );
};

export default UserProfile;

