import React, { useState, useCallback } from "react";
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@tremor/react";
import StatsCards from "./components/StatsCards";
import AttendanceTable from "./components/AttendanceTable";
import DailySummary from "./components/DailySummary";
import AnalyticsChart from "./components/AnalyticsChart";
import { initialStudents, generateInitialAttendance, getTodayStr } from "./data";

const App = () => {
  const [students] = useState(initialStudents);
  const [allAttendance, setAllAttendance] = useState(generateInitialAttendance);
  const [selectedDate, setSelectedDate] = useState(getTodayStr());
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSection, setSelectedSection] = useState("All");
  const [activeTab, setActiveTab] = useState(0);

  const todayAttendance = allAttendance[selectedDate] || {};

  const markAttendance = useCallback((studentId, status) => {
    setAllAttendance((prev) => ({
      ...prev,
      [selectedDate]: {
        ...(prev[selectedDate] || {}),
        [studentId]: status,
      },
    }));
  }, [selectedDate]);

  const handleDateChange = (date) => {
    setSelectedDate(date);
  };

  const todayFormatted = new Date(selectedDate).toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const presentCount = Object.values(todayAttendance).filter(
    (v) => v === "present"
  ).length;
  const markedCount = Object.keys(todayAttendance).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 leading-tight">
                  Attendance Dashboard
                </h1>
                <p className="text-xs text-gray-400">Computer Science · Academic Year 2026</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-gray-700">{todayFormatted}</p>
                <p className="text-xs text-gray-400">
                  {markedCount > 0
                    ? `${presentCount} present · ${markedCount - presentCount} absent`
                    : "No attendance marked yet"}
                </p>
              </div>
              <div
                className={`w-3 h-3 rounded-full ${
                  selectedDate === getTodayStr() ? "bg-emerald-400 animate-pulse" : "bg-gray-300"
                }`}
                title={selectedDate === getTodayStr() ? "Today" : "Past date"}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Stats Cards */}
        <StatsCards
          students={students}
          todayAttendance={todayAttendance}
          allAttendance={allAttendance}
        />

        {/* Tabs */}
        <TabGroup index={activeTab} onIndexChange={setActiveTab}>
          <TabList className="mb-6" variant="solid">
            <Tab>
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Mark Attendance
              </span>
            </Tab>
            <Tab>
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Daily Summary
              </span>
            </Tab>
            <Tab>
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                Analytics
              </span>
            </Tab>
          </TabList>

          <TabPanels>
            {/* Mark Attendance Panel */}
            <TabPanel>
              <AttendanceTable
                students={students}
                todayAttendance={todayAttendance}
                onMarkAttendance={markAttendance}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                selectedSection={selectedSection}
                onSectionChange={setSelectedSection}
                selectedDate={selectedDate}
                onDateChange={handleDateChange}
              />
            </TabPanel>

            {/* Daily Summary Panel */}
            <TabPanel>
              <DailySummary
                students={students}
                allAttendance={allAttendance}
              />
            </TabPanel>

            {/* Analytics Panel */}
            <TabPanel>
              <AnalyticsChart
                students={students}
                allAttendance={allAttendance}
              />
            </TabPanel>
          </TabPanels>
        </TabGroup>
      </main>

      {/* Footer */}
      <footer className="text-center py-4 text-xs text-gray-400 mt-4">
        Classroom Attendance Dashboard · Built with React + Tremor
      </footer>
    </div>
  );
};

export default App;
