export const employeeLoginUrl = new URL("/login", process.env.NEXT_PUBLIC_EMPLOYEE_URL ?? "http://localhost:3002").toString();
export const customerLoginUrl = new URL("/login", process.env.NEXT_PUBLIC_CUSTOMER_URL ?? "http://localhost:3004").toString();
