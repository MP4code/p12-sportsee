import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const ActivityTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;

  const { kilogram, calories } = payload[0].payload;

  return (
    <div className="activity-tooltip">
      <p>{kilogram} kg</p>
      <p>{calories} kCal</p>
    </div>
  );
};

const ActivityChart = ({ sessions }) => {
  const chartData = sessions.map((session, index) => ({
    ...session,
    dayNumber: index + 1,
  }));

  return (
    <section className="activity">
      <div className="activity-headerContainer">
        <p>Activité quotidienne</p>
        <div className="activity-header">
          <div className="PoidsColor"></div>
          <p>Poids (kg)</p>
          <div className="CaloriesColor"></div>
          <p>Calories brûlées (kCal)</p>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={chartData} barGap={8}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />

          <XAxis dataKey="dayNumber" tickLine={false} />

          <YAxis
            yAxisId="weight"
            orientation="right"
            domain={["dataMin - 1", "dataMax + 1"]}
            tickLine={false}
            axisLine={false}
            tickFormatter={Math.round}
          />

          <YAxis yAxisId="calories" domain={[0, "dataMax + 100"]} hide />

          <Tooltip content={<ActivityTooltip />} />
          <Bar
            yAxisId="weight"
            dataKey="kilogram"
            name="Kg"
            fill="#282D30"
            barSize={7}
            radius={[3, 3, 0, 0]}
          />

          <Bar
            yAxisId="calories"
            dataKey="calories"
            name="kCal"
            fill="#E60000"
            barSize={7}
            radius={[3, 3, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </section>
  );
};

export default ActivityChart;
