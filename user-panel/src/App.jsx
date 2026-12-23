import { Header, Footer, Button, Input } from "@web/shared-ui";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header
        brand="Guildford User Panel"
        links={[
          { label: "Dashboard", href: "#dashboard" },
          { label: "Profile", href: "#profile" },
        ]}
      />

      <main id="dashboard" className="flex-1 max-w-4xl w-full mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">User Dashboard</h1>

        <section id="profile">
          <Input label="Username" placeholder="Enter username" />

          <Button>Update Profile</Button>
        </section>
      </main>

      <Footer brand="Guildford" />
    </div>
  );
}
