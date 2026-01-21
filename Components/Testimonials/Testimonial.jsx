
export default function Testimonial({children,IMG}){
  return (
    <>
      <main className="testimonial_Container">
        <img src={IMG} alt="" className="testi_Image" />
        <section className="testimonial_Text">{children}</section>
      </main>
    </>
  );
}