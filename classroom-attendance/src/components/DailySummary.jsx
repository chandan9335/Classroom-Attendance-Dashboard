import React from "react";
import {
  Card,
  Title,
  BarChart,
  Text,
  Table,
  TableHead,
  TableHeaderCell,
  TableRow,
  TableBody,
  TableCell,
  Badge,
  Flex,
} from "@tremor/react";

const DailySummary = ({ students, allAttendance }) => {
  const sortedDates = Object.keys(allAttendance).sort();

  const chartData = sortedDates.map((date) => {
    const dayRecord = allAttendance[date];
    const present = Object.values(dayRecord).filter((v) => v === "present").length;
    const absent = Object.values(dayRecord).filter((v) => v === "absent").length;
    const label = new Date(date).toLocaleDateString("en-IN", {
      month: "short",
      day: "numeric",
    });
    return {
      date: label,
      Present: present,
      Absent: absent,
    };
  });

  // Per-student summary across all days
  const studentSummary = students.map((student) => {
    let present = 0;
    let absent = 0;
    let total = 0;
    sortedDates.forEach((date) => {
      const status = allAttendance[date]?.[student.id];
      if (status) {
        total++;
        if (status === "present") present++;
        else absent++;
      }
    });
    const percent = total > 0 ? Math.round((present / total) * 100) : 0;
    return { ...student, present, absent, total, percent };
  });

  const getPercentColor = (pct) => {
    if (pct >= 80) return "emerald";
    if (pct >= 60) return "amber";
    return "rose";
  };

  return (
    <div className="space-y-6">
      {/* Bar Chart */}
      <Card>
        <Title>Daily Attendance Overview</Title>
        <Text className="text-xs text-gray-400 mt-0.5">Past sessions</Text>
        {chartData.length > 0 ? (
          <BarChart
            className="mt-4"
            data={chartData}
            index="date"
            categories={["Present", "Absent"]}
            colors={["emerald", "rose"]}
            yAxisWidth={32}
            showLegend
          />
        ) : (
          <Text className="text-center text-gray-400 py-8">
            No attendance data available yet.
          </Text>
        )}
      </Card>

      {/* Per Student Summary */}
      <Card>
        <Flex justifyContent="between" alignItems="center" className="mb-4">
          <div>
            <Title>Student-wise Summary</Title>
            <Text className="text-xs text-gray-400 mt-0.5">
              Across {sortedDates.length} session{sortedDates.length !== 1 ? "s" : ""}
            </Text>
          </div>
        </Flex>
        <div className="overflow-x-auto">
          <Table>
            <TableHead>
              <TableRow>
                <TableHeaderCell>Roll No.</TableHeaderCell>
                <TableHeaderCell>Name</TableHeaderCell>
                <TableHeaderCell>Section</TableHeaderCell>
                <TableHeaderCell>Present</TableHeaderCell>
                <TableHeaderCell>Absent</TableHeaderCell>
                <TableHeaderCell>Attendance %</TableHeaderCell>
                <TableHeaderCell>Status</TableHeaderCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {studentSummary.map((s) => (
                <TableRow key={s.id} className="hover:bg-gray-50">
                  <TableCell>
                    <Text className="font-mono text-sm text-gray-500">
                      {s.rollNo}
                    </Text>
                  </TableCell>
                  <TableCell>
                    <Flex alignItems="center" className="gap-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {s.name.charAt(0)}
                      </div>
                      <Text className="font-medium">{s.name}</Text>
                    </Flex>
                  </TableCell>
                  <TableCell>
                    <Badge color="indigo" size="xs">
                      {s.section}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Text className="text-emerald-600 font-semibold">
                      {s.present}
                    </Text>
                  </TableCell>
                  <TableCell>
                    <Text className="text-rose-600 font-semibold">
                      {s.absent}
                    </Text>
                  </TableCell>
                  <TableCell>
                    <Text className="font-bold">{s.percent}%</Text>
                  </TableCell>
                  <TableCell>
                    <Badge color={getPercentColor(s.percent)} size="sm">
                      {s.percent >= 80
                        ? "Good"
                        : s.percent >= 60
                        ? "Average"
                        : "Low"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
};

export default DailySummary;
