
export default function BannerTop({children}){
  return (
    <>
      <section className="Pot">
        <h1>Banners</h1>
        <section className="banner_Sec">{children}</section>
      </section>
    </>
  );
}