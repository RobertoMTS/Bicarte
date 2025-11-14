
const Drawer= ({corTexto, texto,}) => {

const style = `

${corTexto}
${texto}




`;

  return (
    <>
      <span className={style}>{texto}</span>
    </>
  );
}

export default Drawer;
