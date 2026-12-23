import { Header, Footer, Button, Input } from "@web/shared-ui";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header
        brand="Guildford Admin"
        links={[
          { label: "Dashboard", href: "#dashboard" },
          { label: "Users", href: "#users" },
        ]}
      />

      <main id="dashboard" className="flex-1 max-w-4xl w-full mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

        <section id="users">
          <Input label="Search Users" placeholder="Enter user name" />

          <Button>Search</Button>
        </section>
      </main>

      <Footer brand="Guildford" />
    </div>
  );
}
