const basePath = import.meta.env.BASE_URL || "/";
const dashboardUrl = `${basePath.replace(/\/$/, "")}/Dashboard.html`;

export default function Dashboard() {
  return (
    <iframe
      src={dashboardUrl}
      title="Marketing Dashboard"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        border: 0,
      }}
    />
  );
}
