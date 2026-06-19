import React from "react";
import {
  Card,
  Table,
  TableHead,
  TableRow,
  TableHeaderCell,
  TableBody,
  TableCell,
  Badge,
  Button,
  TextInput,
  Select,
  SelectItem,
  Flex,
  Text,
} from "@tremor/react";

const AttendanceTable = ({
  students,
  todayAttendance,
  onMarkAttendance,
  searchQuery,
  onSearchChange,
  selectedSection,
  onSectionChange,
  selectedDate,
  onDateChange,
}) => {
  const sections = ["All", "A", "B"];

  const filteredStudents = students.filter((s) => {
    const matchSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.rollNo.toLowerCase().includes(searchQuery.toLowerCase());
    const matchSection =
      selectedSection === "All" || s.section === selectedSection;
    return matchSearch && matchSection;
  });

  const allMarked = filteredStudents.every((s) => todayAttendance[s.id]);
  const markAll = (status) => {
    filteredStudents.forEach((s) => {
      if (!todayAttendance[s.id]) {
        onMarkAttendance(s.id, status);
      }
    });
  };

  return (
    <Card>
      <Flex justifyContent="between" alignItems="center" className="mb-4 flex-wrap gap-3">
        <div>
          <Text className="text-lg font-bold text-gray-800">Mark Attendance</Text>
          <Text className="text-xs text-gray-500 mt-0.5">
            {filteredStudents.filter((s) => todayAttendance[s.id]).length} of{" "}
            {filteredStudents.length} students marked
          </Text>
        </div>
        <Flex className="gap-2 flex-wrap" justifyContent="end">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => onDateChange(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
          <Button
            size="xs"
            color="emerald"
            variant="secondary"
            onClick={() => markAll("present")}
          >
            Mark All Present
          </Button>
          <Button
            size="xs"
            color="rose"
            variant="secondary"
            onClick={() => markAll("absent")}
          >
            Mark All Absent
          </Button>
        </Flex>
      </Flex>

      {/* Search + Filter */}
      <Flex className="gap-3 mb-4 flex-wrap" justifyContent="start">
        <div className="flex-1 min-w-[200px]">
          <TextInput
            placeholder="Search by name or roll number..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        <div className="w-36">
          <Select value={selectedSection} onValueChange={onSectionChange}>
            {sections.map((sec) => (
              <SelectItem key={sec} value={sec}>
                {sec === "All" ? "All Sections" : `Section ${sec}`}
              </SelectItem>
            ))}
          </Select>
        </div>
      </Flex>

      <div className="overflow-x-auto">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell>Roll No.</TableHeaderCell>
              <TableHeaderCell>Student Name</TableHeaderCell>
              <TableHeaderCell>Section</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
              <TableHeaderCell>Action</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredStudents.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5}>
                  <Text className="text-center text-gray-400 py-4">
                    No students found
                  </Text>
                </TableCell>
              </TableRow>
            ) : (
              filteredStudents.map((student) => {
                const status = todayAttendance[student.id];
                return (
                  <TableRow key={student.id} className="hover:bg-gray-50 transition-colors">
                    <TableCell>
                      <Text className="font-mono text-sm text-gray-500">
                        {student.rollNo}
                      </Text>
                    </TableCell>
                    <TableCell>
                      <Flex alignItems="center" className="gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                          {student.name.charAt(0)}
                        </div>
                        <Text className="font-medium text-gray-800">
                          {student.name}
                        </Text>
                      </Flex>
                    </TableCell>
                    <TableCell>
                      <Badge color="blue" size="xs">
                        Sec {student.section}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {status ? (
                        <Badge
                          color={status === "present" ? "emerald" : "rose"}
                          size="sm"
                        >
                          {status === "present" ? "✓ Present" : "✗ Absent"}
                        </Badge>
                      ) : (
                        <Badge color="gray" size="sm">
                          — Not Marked
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      <Flex className="gap-2">
                        <button
                          onClick={() => onMarkAttendance(student.id, "present")}
                          className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                            status === "present"
                              ? "bg-emerald-500 text-white shadow-sm"
                              : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200"
                          }`}
                        >
                          Present
                        </button>
                        <button
                          onClick={() => onMarkAttendance(student.id, "absent")}
                          className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                            status === "absent"
                              ? "bg-rose-500 text-white shadow-sm"
                              : "bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200"
                          }`}
                        >
                          Absent
                        </button>
                      </Flex>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
};

export default AttendanceTable;
