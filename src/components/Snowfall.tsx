const snowflakePositions = [3, 7, 12, 18, 24, 30, 36, 42, 49, 55, 61, 68, 74, 80, 86, 91, 96];

export function Snowfall({ light = false }: { light?: boolean }) {
  return (
    <div className={light ? "home-snow home-snow--light" : "home-snow"} aria-hidden="true">
      {snowflakePositions.map((position, index) => (
        <span key={position} style={{ left: `${position}%`, animationDelay: `${index * -1.75}s` }}>
          ❄︎
        </span>
      ))}
    </div>
  );
}
