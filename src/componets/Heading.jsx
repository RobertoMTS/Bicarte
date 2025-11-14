
const Heading = ({children, pesoFonte, tamanhoFonte}) => {

const style = `

  ${pesoFonte}
  ${tamanhoFonte}

`;

  return (
    <>
      <h1 className={style}>{children}</h1>
    </>
  );
}

export default Heading;
