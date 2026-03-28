export default function PageWrapper({ children, hero = false }) {
  return (
    <div className={hero ? "" : "page-shell"}>
      {children}
    </div>
  );
}
