

export default function Card({icon,children}){
  return (
    <>
        <section className="cardBody">
        <img src={icon} alt="" className="iconI"/>
          {children}
        </section>
    </>
  );
}