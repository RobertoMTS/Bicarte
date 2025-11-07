
export default function Link({

    texto, 
    tamanhoFonte,
    caixaalta,
    pesoFonte,
    entreLetras,
    efeitoSobre
}){

    const style = `

    ${texto}
    ${tamanhoFonte}
    ${caixaalta}
    ${pesoFonte}
    ${entreLetras}
    ${efeitoSobre}

    `;

    return <a className={style} href="">{texto}</a>; 
};