import type { Meta, StoryObj } from "@storybook/react";
import { DataTable } from "./DataTable";
import type { DataTableProps, Column } from "./DataTable.types";

interface User {
  id: number;
  name: string;
  age: number;
  email: string;
}

const sampleData: User[] = [
  { id: 1, name: "Alice", age: 25, email: "alice@example.com" },
  { id: 2, name: "Bob", age: 30, email: "bob@example.com" },
  { id: 3, name: "Charlie", age: 28, email: "charlie@example.com" },
];

const columns: Column<User>[] = [
  { key: "name", header: "Name", sortable: true },
  { key: "age", header: "Age", sortable: true },
  { key: "email", header: "Email" },
];

const meta: Meta<DataTableProps<User>> = {
  title: "Components/DataTable",
  component: DataTable,
};
export default meta;

type Story = StoryObj<DataTableProps<User>>;

export const Default: Story = {
  args: { data: sampleData, columns },
};

export const WithSelection: Story = {
  args: { data: sampleData, columns, selectable: true },
};

export const Loading: Story = {
  args: { data: [], columns, loading: true },
};

export const Empty: Story = {
  args: { data: [], columns },
};


export const DarkMode: Story = {
  render: () => (
    <div className="dark bg-gray-900 p-6 min-h-screen">
      <DataTable data={sampleData} columns={columns} selectable />
    </div>
  ),
};
