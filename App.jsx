import React from 'react';
import BadgeMain from './Components/Badges/BadgeMain';
import BannerMain from './Components/Banners/BannerMain';
import Card from './Components/Card/Card';
import CardHeader from './Components/Card/CardHeader';
import Icon from './Public/IMG/Brand icon.png';
import Testimonial from './Components/Testimonials/Testimonial';
import TestimonialHeader from './Components/Testimonials/TestimonialHeader';
import CTO_IMG from './Public/IMG/Image.png'

export default function App() {
  return (
    <>
      <BadgeMain />

      <BannerMain />

      <CardHeader>
        <Card icon={Icon}>
          <h3>Easy Deployment</h3>
          <p>
            Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus. Et
            magna sit morbi lobortis.
          </p>
        </Card>
        <Card icon={Icon}>
          <h3>Easy Deployment</h3>
          <p>
            Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus. Et
            magna sit morbi lobortis.
          </p>
        </Card>
      </CardHeader>

      <TestimonialHeader>
        <Testimonial IMG={CTO_IMG}>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed urna
            nulla vitae laoreet augue. Amet feugiat est integer dolor auctor
            adipiscing nunc urna, sit.{' '}
          </p>
          <h6>May Andersons</h6>
          <p>Workcation, CTO</p>
        </Testimonial>
      </TestimonialHeader>
    </>
  );
}
