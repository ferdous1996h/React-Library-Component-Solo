export default function Badges({ children, ...rest }) {
  return (
    <>
      <button {...rest}>{children}</button>
    </>
  );
}
