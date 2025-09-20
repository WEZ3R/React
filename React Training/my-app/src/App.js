import logo from './logo.svg';
import './App.css';

function App() {
  const user = {
    name: "Alice Dupont",
    age: 27,
    email: "alice@gmail.com",
    hobbies: ["jouer", "lire", "coder"],

  }

  const getAgeStyle = (age) => {
    if (age < 18){
      return {background:"red"}; //style mineur
    }
    else if (age < 25){
      return {background:"brown"}; //style -25ans
  }
  else {
      return {background:"gray"}; //style +25ans 
  }}

  return (
    <div className="App">
      <header className="App-header">
    <h1>Carte Utilisateur</h1>
      <div style={getAgeStyle(user.age)} className='user-card'>
        <div>{user.name}</div>
        <div>{user.age} ans</div>
        <div>{user.email}</div>
        {user.hobbies.map((hobby, index) => (
          <div key={index} className='hobby'>{hobby}</div>
        ))}
      </div>
      </header>
    </div>
  );
}

export default App;
