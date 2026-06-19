import React from "react";
import {
  Card,
  Title,
  DonutChart,
  AreaChart,
  Text,
  Legend,
  Flex,
  Metric,
} from "@tremor/react";

const AnalyticsChart = ({ students, allAttendance }) => {
  const sortedDates = Object.keys(allAttendance).sort();

  // Donut data: overall present vs absent
  let totalPresent = 0;
  let totalAbsent = 0;
  sortedDates.forEach((date) => {
    Object.values(allAttendance[date]).forEach((v) => {
      if (v === "present") totalPresent++;
      else totalAbsent++;
    });
  });

  const donutData = [
    { name: "Present", value: totalPresent },
    { name: "Absent", value: totalAbsent },
  ];

  // Trend data: attendance % per day
  const trendData = sortedDates.map((date) => {
    const dayRecord = allAttendance[date];
    const present = Object.values(dayRecord).filter((v) => v === "present").length;
    const total = Object.values(dayRecord).length;
    const label = new Date(date).toLocaleDateString("en-IN", {
      month: "short",
      day: "numeric",
    });
    return {
      date: label,
      "Attendance %": total > 0 ? Math.round((present / total) * 100) : 0,
    };
  });

  // Section breakdown
  const sectionBreakdown = ["A", "B"].map((sec) => {
    const secStudents = students.filter((s) => s.section === sec);
    let present = 0;
    let total = 0;
    sortedDates.forEach((date) => {
      secStudents.forEach((s) => {
        const status = allAttendance[date]?.[s.id];
        if (status) {
          total++;
          if (status === "present") present++;
        }
      });
    });
    const pct = total > 0 ? Math.round((present / total) * 100) : 0;
    return { section: `Section ${sec}`, percent: pct, students: secStudents.length };
  });

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Donut */}
        <Card>
          <Title>Overall Attendance Split</Title>
          <Text className="text-xs text-gray-400">All sessions combined</Text>
          <DonutChart
            className="mt-4"
            data={donutData}
            category="value"
            index="name"
            colors={["emerald", "rose"]}
            showLabel
          />
          <Legend
            className="mt-3"
            categories={["Present", "Absent"]}
            colors={["emerald", "rose"]}
          />
        </Card>

        {/* Section Breakdown */}
        <Card>
          <Title>Section Breakdown</Title>
          <Text className="text-xs text-gray-400">Average attendance per section</Text>
          <div className="mt-6 space-y-6">
            {sectionBreakdown.map((sec) => (
              <div key={sec.section}>
                <Flex justifyContent="between" className="mb-1">
                  <Text className="font-semibold text-gray-700">{sec.section}</Text>
                  <Text className="text-gray-500">
                    {sec.students} students · {sec.percent}%
                  </Text>
                </Flex>
                <div className="w-full bg-gray-100 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full transition-all ${
                      sec.percent >= 75 ? "bg-emerald-500" : "bg-amber-400"
                    }`}
                    style={{ width: `${sec.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4">
            {sectionBreakdown.map((sec) => (
              <div
                key={sec.section}
                className="bg-gray-50 rounded-xl p-4 text-center border border-gray-100"
              >
                <Text className="text-xs text-gray-500">{sec.section}</Text>
                <Metric className={sec.percent >= 75 ? "text-emerald-600" : "text-amber-500"}>
                  {sec.percent}%
                </Metric>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Trend Line */}
      <Card>
        <Title>Attendance Trend</Title>
        <Text className="text-xs text-gray-400">Daily attendance percentage over time</Text>
        {trendData.length > 0 ? (
          <AreaChart
            className="mt-4"
            data={trendData}
            index="date"
            categories={["Attendance %"]}
            colors={["blue"]}
            yAxisWidth={40}
            showLegend={false}
            minValue={0}
            maxValue={100}
          />
        ) : (
          <Text className="text-center text-gray-400 py-8">
            No trend data available yet.
          </Text>
        )}
      </Card>
    </div>
  );
};

export default AnalyticsChart;
