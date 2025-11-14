
const Section = ({
  
  children,
  corTexto, 
  corFundo,
  altura,
  espacamento,
  modeloCaixa
}) => {

const style = `
  ${corFundo}
  ${altura}
  ${espacamento}
  ${modeloCaixa}
  ${corTexto}
';

`;

  return (
    <>
      <section className={style}>{children}</section>

    </>
  );
}

export default Section;
