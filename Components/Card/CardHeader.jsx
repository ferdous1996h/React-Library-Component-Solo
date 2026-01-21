import Card from "./Card"

export default function CardHeader({children}){
  return (
    <>
      <section className="CardContainer Pot">
        <h1>Cards</h1>
        {children}
      </section>
    </>
  );
}