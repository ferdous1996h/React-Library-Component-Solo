import Banner from "./Banner";
import BannerTop from "./BannerTop";

export default function BannerMain() {
  return (
    <>
      <BannerTop>
        <Banner className="success">Congratulations</Banner>
        <Banner className="warning">Attention</Banner>
        <Banner className="neutral">
          There is a problem with your application
        </Banner>
        <Banner className="danger">Update available</Banner>
      </BannerTop>
    </>
  );
}
