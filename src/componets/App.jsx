import Header from "./Header";
import Nav from './Nav.jsx';
import Link from './Link.jsx';
import Itens from './Itens.jsx';
import List from './List.jsx';
import Main from "./Main.jsx";
import Button from "./Button.jsx";
import Drawer from "./Drawer.jsx";
import Section from "./Section.jsx";
import Box from "./Box.jsx";
import Paragraph from "./Paragraph.jsx";
import Imag from "./Imag.jsx";
import Heading from "./Heading.jsx";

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
     <Main>
        <Section
        corFundo='bg-black'
        altura='h-[37.5rem]'
        espacamento='px-50'
        modeloCaixa='flex'
        corTexto='text-white'
        >
          <Box 
            largura='w-[50%]'
          >
            <Heading
              tamanhoFonte='text-[4rem]'
              pesoFonte='font-bold'
            >
             Biciclet1as Feitas Sobe Medidas <Drawer  texto='.' corTexto='text-yellow-500' />
            </Heading>
            <Paragraph />
            <Button />
          </Box>
          <Box 
           largura='w-[50%]'
           >
            <Imag 
            fonte='https://www.origamid.com/projetos/bikcraft/img/fotos/introducao.jpg'
            />
          </Box>
        </Section>
     </Main>
    </>
  )
}

export default App;
