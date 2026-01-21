import success from '../../Public/IMG/Check circle(1).png'
import warning from '../../Public/IMG/warning.png';
import neutral from '../../Public/IMG/alertblue.png';
import danger from '../../Public/IMG/X circle.png';

const iconMap = { success, warning, neutral, danger };

export default function Banner({ children, className }) {
  return (
    <>
      <section className={`banner ${className}`}>
        <img src={iconMap[className]} alt={className} className="iconImage"/>
        {children}
      </section>
    </>
  );
}