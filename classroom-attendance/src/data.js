// Initial student roster
export const initialStudents = [
  { id: 1, name: "Aarav Sharma", rollNo: "CS001", section: "A" },
  { id: 2, name: "Priya Patel", rollNo: "CS002", section: "A" },
  { id: 3, name: "Rohan Mehta", rollNo: "CS003", section: "A" },
  { id: 4, name: "Ananya Singh", rollNo: "CS004", section: "A" },
  { id: 5, name: "Karan Verma", rollNo: "CS005", section: "A" },
  { id: 6, name: "Sneha Gupta", rollNo: "CS006", section: "A" },
  { id: 7, name: "Vikram Rao", rollNo: "CS007", section: "A" },
  { id: 8, name: "Diya Nair", rollNo: "CS008", section: "A" },
  { id: 9, name: "Arjun Kumar", rollNo: "CS009", section: "A" },
  { id: 10, name: "Meera Joshi", rollNo: "CS010", section: "A" },
  { id: 11, name: "Rahul Das", rollNo: "CS011", section: "B" },
  { id: 12, name: "Kavya Reddy", rollNo: "CS012", section: "B" },
  { id: 13, name: "Aditya Bose", rollNo: "CS013", section: "B" },
  { id: 14, name: "Tanvi Iyer", rollNo: "CS014", section: "B" },
  { id: 15, name: "Ishaan Malik", rollNo: "CS015", section: "B" },
  { id: 16, name: "Pooja Chatterjee", rollNo: "CS016", section: "B" },
  { id: 17, name: "Nikhil Tiwari", rollNo: "CS017", section: "B" },
  { id: 18, name: "Riya Sen", rollNo: "CS018", section: "B" },
  { id: 19, name: "Siddharth Yadav", rollNo: "CS019", section: "B" },
  { id: 20, name: "Nandini Kulkarni", rollNo: "CS020", section: "B" },
];

// Generate past 7 days of attendance data
export const generateInitialAttendance = () => {
  const attendance = {};
  const today = new Date();

  for (let i = 6; i >= 1; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const dateStr = date.toISOString().split("T")[0];
    attendance[dateStr] = {};

    initialStudents.forEach((student) => {
      // Random past attendance
      attendance[dateStr][student.id] = Math.random() > 0.2 ? "present" : "absent";
    });
  }

  return attendance;
};

export const getTodayStr = () => new Date().toISOString().split("T")[0];
