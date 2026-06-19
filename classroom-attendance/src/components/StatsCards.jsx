import React from "react";
import { Card, Metric, Text, BadgeDelta, Flex, ProgressBar } from "@tremor/react";

const StatsCards = ({ students, todayAttendance, allAttendance }) => {
  const totalStudents = students.length;
  const presentToday = Object.values(todayAttendance).filter(
    (v) => v === "present"
  ).length;
  const absentToday = Object.values(todayAttendance).filter(
    (v) => v === "absent"
  ).length;
  const todayMarked = Object.keys(todayAttendance).length;
  const attendancePercent =
    totalStudents > 0 ? Math.round((presentToday / totalStudents) * 100) : 0;

  // Overall attendance across all days
  let totalRecords = 0;
  let totalPresent = 0;
  Object.values(allAttendance).forEach((dayRecord) => {
    Object.values(dayRecord).forEach((status) => {
      totalRecords++;
      if (status === "present") totalPresent++;
    });
  });
  const overallPercent =
    totalRecords > 0 ? Math.round((totalPresent / totalRecords) * 100) : 0;

  const cards = [
    {
      title: "Total Students",
      value: totalStudents,
      subtitle: "Enrolled students",
      color: "blue",
      delta: null,
    },
    {
      title: "Present Today",
      value: presentToday,
      subtitle: `${attendancePercent}% attendance`,
      color: "emerald",
      delta: todayMarked === 0 ? null : "increase",
      progress: attendancePercent,
    },
    {
      title: "Absent Today",
      value: absentToday,
      subtitle: `${totalStudents - todayMarked} not marked yet`,
      color: "rose",
      delta: todayMarked === 0 ? null : absentToday > 3 ? "moderateDecrease" : "moderateIncrease",
    },
    {
      title: "Overall Rate",
      value: `${overallPercent}%`,
      subtitle: "Across all sessions",
      color: overallPercent >= 75 ? "emerald" : "amber",
      progress: overallPercent,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards.map((card) => (
        <Card key={card.title} decoration="top" decorationColor={card.color}>
          <Flex justifyContent="between" alignItems="start">
            <Text className="font-semibold text-gray-600">{card.title}</Text>
            {card.delta && (
              <BadgeDelta deltaType={card.delta} size="xs" />
            )}
          </Flex>
          <Metric className="mt-1">{card.value}</Metric>
          <Text className="mt-1 text-xs text-gray-500">{card.subtitle}</Text>
          {card.progress !== undefined && (
            <ProgressBar value={card.progress} color={card.color} className="mt-2" />
          )}
        </Card>
      ))}
    </div>
  );
};

export default StatsCards;
