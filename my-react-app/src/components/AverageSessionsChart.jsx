import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Rectangle,
} from "recharts";

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="customTooltip">
        <p className="tooltipText">{payload[0].value} min</p>
      </div>
    );
  }
  return null;
};

const CustomCursor = ({ points, width, height }) => {
  if (!points?.length) return null;

  const { x, y } = points[0];

  return (
    <Rectangle
      fill="#000000"
      x={x}
      y={y}
      opacity={0.1}
      width={width}
      height={height * 100}
    />
  );
};

const AverageSessionsChart = ({ sessions }) => {
  return (
    <section className="sessionContainer">
      <div className="titleApp">
        <h2>Durée moyenne des sessions</h2>
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={sessions} margin={{ top: 0, bottom: 10 }}>
          <defs>
            <linearGradient id="gradient">
              <stop offset="5%" stopColor="#ffffff" stopOpacity={0.45} />
              <stop offset="60%" stopColor="#ffffff" stopOpacity={0.6} />
              <stop offset="100%" stopColor="#ffffff" stopOpacity={0.9} />
            </linearGradient>
          </defs>

          <XAxis
            dataKey="day"
            tickFormatter={(day) =>
              ["L", "M", "M", "J", "V", "S", "D"][day - 1]
            }
            tickLine={false}
            axisLine={false}
            dy={10}
            padding={{ left: 0, right: 0 }}
            interval="preserveStartEnd"
            style={{
              fontSize: "12px",
              opacity: "0.66",
              fill: "#ffffff",
            }}
          />

          <YAxis hide domain={["dataMin - 5", "dataMax + 20"]} />

          <Tooltip content={<CustomTooltip />} cursor={<CustomCursor />} />

          <Line
            type="natural"
            dataKey="sessionLength"
            stroke="url(#gradient)"
            strokeWidth={2}
            strokeOpacity={1}
            dot={false}
            activeDot={({ cx, cy }) => (
              <>
                <circle
                  cx={cx}
                  cy={cy}
                  r={5}
                  fill="#FFFFFF"
                  stroke="#FFF"
                  strokeWidth={2}
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r={8}
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.3)"
                  strokeWidth={8}
                />
              </>
            )}
          />
        </LineChart>
      </ResponsiveContainer>
    </section>
  );
};

export default AverageSessionsChart;
