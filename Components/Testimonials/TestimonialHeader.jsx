
export default function TestimonialHeader({children}){
  return (
    <>
      <main className="Pot">
        <h1>Testimonials</h1>
        <section className="testi_pot">
          {/* <h1>testimonials</h1> */}
          {children}
        </section>
      </main>
    </>
  );
}