export default function Header({children}) {
  return (
    <>
      <main className="Pot">
        <h1>Badges</h1>
        <section className="BadgesBtn">
          <section className="square">{children}</section>
          <section className="pill">{children}</section>
        </section>
      </main>
    </>
  );
}
