import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';



function App() {
  return (
    <div className="card">
      <Avatar
        img="Ehsan0078.jpg" className="Avatar"
        alt="Ehsan Ashourzadeh's Avatar"
      />
      <div className="data">
      <Intro
      firstname_and_Lastname="Ehsan Ashourzadeh"
      introduce="I'm a software engineer with a passion for building web applications.I hold a Bachelor's degree in Computer Engineering from Bozorgmehr University of Qaen, and I have a strong passion for coding."/>
      <SkillList/>
      </div>
    </div>
  );
}

function Avatar(props) {
  return (
    <div className="Avatar">
      <img  src={props.img} alt="avatar"/>
      
    </div>
  );
}

function Intro(props) {
  return (
    <div className="Intro">
      <h1>{props.firstname_and_Lastname}</h1>
      <p>{props.introduce}</p>
    </div>
  );
}
function SkillList() {
  return (
    <div className="skill-list">
      <Skills style={{backgroundColor:"#E34C26"}}className="SkillList"  s1="HTML" emoji="💪"/>
      <Skills style={{backgroundColor:"#2965F1"}}className="SkillList"  s1="CSS" emoji="💪"/>
      <Skills style={{backgroundColor:"#7952B3"}}className="SkillList"  s1="Bootstrap" emoji="💪"/>
      <Skills style={{backgroundColor:"#F7DF1E"}}className="SkillList"  s1="JavaScript" emoji="✌"/>
      <Skills style={{backgroundColor:"#61DAFB"}}className="SkillList"  s1="React.js" emoji="✌"/>
      <Skills style={{backgroundColor:"#3572A5"}}className="SkillList"  s1="Python" emoji="✌"/>
    </div>
  );
}
function Skills(props) {
  return (
    <div className="skill" style={props.style}>
      <span>{props.s1}</span>
      <span> {props.emoji}</span>
    </div>
  );
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
