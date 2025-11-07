import Header from "./Header";
import Nav from './Nav.jsx';
import Link from './Link.jsx';
import Itens from './Itens.jsx';
import List from './List.jsx';

function App() {
  return (
    <>
     <Header 
      corFundo='bg-black'
      cortexto='text-white'
      espacamento='px-[12.5rem]'
      
    >
        <Nav 
        modeloCaixa='flex'
        justificacao='justify-between'
        alinhamento='items-center'
        altura='h-[6rem]'
        
        >
          <Link 
            texto='bicarte' 
            tamanhoFonte='text-4xl'
            caixaalta='uppercase'
            pesoFonte='font-black'
            entreLetras='traking-[0.25rem]'
           />
            <List 
              modeloCaixa='flex'
              distanciamento='gap-[2.5rem]'
              caixaalta='uppercase'
              efeitoSobre='hover:bg-sky-700'
              
            >
              <Itens>
                <Link 
                texto= 'modelos'
                tamanhoFonte='text-1xl'
                caixaalta='uppercase'
                pesoFonte='font-semibolt'
                efeitoSobre='hover:text-yellow-500'
                />
            </Itens>
             <Itens>
                <Link 
                texto='contato'
                tamanhoFonte='text-1xl'
                caixaalta='uppercase'
                pesoFonte='font-semibolt'
                efeitoSobre='hover:text-yellow-500'
                 />
            </Itens>
             <Itens>
                <Link 
                texto='sobre'
                tamanhoFonte='text-1xl'
                caixaalta='uppercase'
                pesoFonte='font-semibolt'
                efeitoSobre='hover:text-yellow-500'
                />
            </Itens>
          </List>
        </Nav>
     </Header>
    </>
  )
}

export default App;
