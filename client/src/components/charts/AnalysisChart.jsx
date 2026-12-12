import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";

const AnalysisChart = ({ chart }) => {
  if (!chart || !Array.isArray(chart.data) || chart.data.length === 0) {
    return null;
  }

  const series = chart.series || [];
  const xKey = chart.xKey || "name";

  return (
    <div className="mt-4 w-full rounded-xl border border-gray-200 bg-white p-3 sm:p-5">
      <h3 className="mb-4 font-semibold text-gray-800">
        {chart.title || "Analysis Chart"}
      </h3>

      <div className="h-64 w-full sm:h-80">
        <ResponsiveContainer width="100%" height="100%">
          {chart.chartType === "line" ? (
            <LineChart data={chart.data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={xKey} />
              <YAxis />
              <Tooltip />
              <Legend />

              {series.map((item) => (
                <Line
                  key={item.dataKey}
                  type="monotone"
                  dataKey={item.dataKey}
                  name={item.label || item.dataKey}
                  strokeWidth={2}
                />
              ))}
            </LineChart>
          ) : chart.chartType === "pie" ? (
            <PieChart>
              <Pie
                data={chart.data}
                dataKey={chart.valueKey || series[0]?.dataKey || "value"}
                nameKey={chart.nameKey || xKey}
                outerRadius="75%"
                label
              >
                {chart.data.map((item, index) => (
                  <Cell key={index} />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          ) : (
            <BarChart data={chart.data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={xKey} />
              <YAxis />
              <Tooltip />
              <Legend />

              {series.map((item) => (
                <Bar
                  key={item.dataKey}
                  dataKey={item.dataKey}
                  name={item.label || item.dataKey}
                />
              ))}
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AnalysisChart;