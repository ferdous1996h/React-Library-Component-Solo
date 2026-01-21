import Badges from './Badges';
import Header from './Header';
export default function BadgeMain() {
  return (
    <>
      <Header>
        <Badges>Click ME</Badges>
        <Badges style={{ color: '#92400E', background: '#FEF3C7' }}>
          Click ME
        </Badges>
        <Badges style={{ color: '#991B1B', background: '#FEE2E2' }}>
          Click ME
        </Badges>
        <Badges style={{ color: '#065F46', background: '#D1FAE5' }}>
          Click ME
        </Badges>
        <Badges style={{ color: '#1E40AF', background: '#DBEAFE' }}>
          Click ME
        </Badges>
        <Badges style={{ color: '#3730A3', background: '#E0E7FF' }}>
          Click ME
        </Badges>
        <Badges style={{ color: '#5B21B6', background: '#EDE9FE' }}>
          Click ME
        </Badges>
        <Badges style={{ color: '#9D174D', background: '#FCE7F3' }}>
          Click ME
        </Badges>
      </Header>
    </>
  );
}
