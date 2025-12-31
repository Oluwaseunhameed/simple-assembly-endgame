export default function TechBadges({ techBadges }) {
  return (
    <section className="tech-row">
      {techBadges.map((tech) => (
        <span
          key={tech.id}
          className="tech"
          style={{
            backgroundColor: tech.backgroundColor,
            color: tech.color,
          }}
        >
          {tech.label}
        </span>
      ))}
    </section>
  );
}
