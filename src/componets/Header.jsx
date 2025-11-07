
export default function Header ({
    
    children, 
    corFundo,
    cortexto,
    espacamento,
    
}){
    
    const style = `
        ${corFundo}
        ${cortexto}
        ${espacamento}
        

    `;

    
    return <header className={style}>{children}</header>; 

}