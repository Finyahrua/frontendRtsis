export const fakeDb = {
  users: [
    {
      USER_ID: 1,
      FIRST_NAME: "John",
      MIDDLE_NAME: "Doe",
      LAST_NAME: "Smith",
      EMAIL: "john.doe@example.com",
      PHONE_NUMBER: "0701234567",
      INSTITUTION_NAME: "institution A",
      ROLE_ID: 1,
      STATUS: "A",
      DEPARTMENT: "IT",
      DIVISION: "Development",
    },
    {
      USER_ID: 2,
      FIRST_NAME: "Jane",
      MIDDLE_NAME: "Marie",
      LAST_NAME: "Doe",
      EMAIL: "jane.doe@example.com",
      PHONE_NUMBER: "0702345678",
      INSTITUTION_NAME: "institution B",
      ROLE_ID: 2,
      STATUS: "I",
      DEPARTMENT: "HR",
      DIVISION: "Recruitment",
    },
  ],
  roles: [
    { ROLE_ID: 1, ROLE_NAME: "Admin" },
    { ROLE_ID: 2, ROLE_NAME: "User" },
  ],
  institutions: [
    { id: 1, FspName: "Institution A" },
    { id: 2, FspName: "Institution B" },
  ],

  dashboard: {
    kpiData: [
      { label: "Total Transactions", value: 12543 },
      { label: "Avg Approval Time", value: "2.4h" },
      { label: "Uptime %", value: "99.98%" },
    ],
    timeseriesData: [
      { date: "2025-04-18", volume: 9800 },
      { date: "2025-04-19", volume: 11000 },
      { date: "2025-04-20", volume: 12500 },
      { date: "2025-04-21", volume: 13200 },
      { date: "2025-04-22", volume: 12800 },
      { date: "2025-04-23", volume: 14000 },
    ],
    feesByCategory: [
      { category: "Accounts", value: 320 },
      { category: "Loans", value: 210 },
      { category: "Transfers", value: 450 },
      { category: "Cards", value: 150 },
    ],
    marketShareData: [
      { name: "FSP A", value: 400 },
      { name: "FSP B", value: 300 },
      { name: "FSP C", value: 300 },
      { name: "FSP D", value: 200 },
    ],
    topEndpoints: [
      { endpoint: "/api/payments", errors: 23 },
      { endpoint: "/api/auth", errors: 18 },
      { endpoint: "/api/fees", errors: 15 },
      { endpoint: "/api/users", errors: 12 },
      { endpoint: "/api/reports", errors: 9 },
    ],
  },
};

export const createUser = (userData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newUser = { ...userData, USER_ID: fakeDb.users.length + 1 };
      fakeDb.users.push(newUser);
      resolve(newUser);
    }, 1000);
  });
};

export const updateUser = (userId, updatedData) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const userIndex = fakeDb.users.findIndex(
        (user) => user.USER_ID === userId
      );
      if (userIndex === -1) {
        reject("User not found");
      } else {
        const updatedUser = { ...fakeDb.users[userIndex], ...updatedData };
        fakeDb.users[userIndex] = updatedUser;
        resolve(updatedUser);
      }
    }, 1000);
  });
};
