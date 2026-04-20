import ProfileCard from "./ProfileCard";

const ProfileContainer = () => {
    const userProfiles = [
        {id: 1, name: 'Isabella W', age: 14, bio: "Freshman in high school and multi sport athlete."},
        {id: 2, name: 'Abigail W', age: 12, bio: "Middle schooler with a love for plants and animals."},
        {id: 3, name: 'Olivia W', age: 10, bio: "Elementary schooler who is quirky and hilarious."},
        {id: 4, name: 'Kallie K', age: 0, bio: "Infant who is adorable and hilarious"},
        {id: 5, name: 'Tony K', age: 73, bio: "Grandpa who loves sitting around"},
    ];
   return (
    <div className="profile-container">
      <h1>User Profiles</h1>
      {userProfiles.map((user) => (
        <ProfileCard 
          key={user.id} // Keys help React track changes efficiently
          name={user.name} 
          age={user.age} 
          bio={user.bio} 
        />
      ))}
    </div>
  );
}

export default ProfileContainer;