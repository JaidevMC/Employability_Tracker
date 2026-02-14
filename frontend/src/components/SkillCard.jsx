function SkillCard({ skill, level }) {
  return (
    <div className="card">
      <h4>{skill}</h4>
      <p>Level: {level}</p>
    </div>
  );
}

export default SkillCard;
