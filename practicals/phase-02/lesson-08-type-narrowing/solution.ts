type UserStatus = "Active" | "Inactive" | "Suspended";
type Admin = { id: number; name: string; email: string; permissions: string[]; status: UserStatus; };
type Customer = { id: number; name: string; email: string; shippingAddress: string; status: UserStatus; };
type User = Admin | Customer;
function displayUser(user: User): void {
    console.log(`User ID: ${user.id}`);
    console.log(`Name: ${user.name}`);
    console.log(`Email: ${user.email}`);
    if ("permissions" in user) console.log(`Permissions: ${user.permissions.join(", ")}`);
    else console.log(`Shipping Address: ${user.shippingAddress}`);
    console.log(`Status: ${user.status}`);
}
function isAdmin(user: User): user is Admin { return "permissions" in user; }
const users: User[] = [
    { id: 1, name: "Pawan", email: "pawan@example.com", permissions: ["read", "write"], status: "Active" },
    { id: 2, name: "Kamal", email: "kamal@example.com", shippingAddress: "123 Main St, Colombo", status: "Active" },
    { id: 3, name: "Nimal", email: "nimal@example.com", permissions: ["read"], status: "Suspended" }
];
users.forEach(u => {
    displayUser(u);
    console.log(`Role: ${isAdmin(u) ? "Admin" : "Customer"}`);
    console.log("-------------------------");
});
export {};
