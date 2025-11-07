
export default function Nav ({
    
    children,
    modeloCaixa,
    justificacao,
    alinhamento,
    altura
}){

    const style = `

    ${modeloCaixa}
    ${justificacao}
    ${alinhamento}
    ${altura}
    
    `;

    return <nav className={style}>{children}</nav>;
};