import { Button, Container, Flex, HStack,Text } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import { CiCirclePlus } from "react-icons/ci";
import { useColorMode } from '../components/ui/color-mode';
import {IoMoon} from "react-icons/io5";
import {LuSun} from "react-icons/lu"

const NavBar = () => {
    const{colorMode, toggleColorMode}= useColorMode();
  return (<Container maxW={"1140px"} px ={"4"} >     
    <Flex
     h = {16}
     alignItems={"center"}
     justifyContent={"space-between"}
     flexDir={{
        base: "column",
        sm: "row"
     }}
    >
<Text
  fontSize={{ base: "22px", sm: "28px" }}
  fontWeight="bold"
  textTransform="uppercase"
  textAlign="center"
  bgGradient="to-r"
  gradientFrom="cyan.400"
  gradientTo="blue.600"
  bgClip="text"
  color="transparent" // Force the text to be transparent so the gradient shows through
>
  <Link to={"/"}>Product Store 🛒</Link>
</Text>

        <HStack spacing = {2} alignItems = {"center"} >
            <Link to = {"/create"}>
            <Button>
                <CiCirclePlus fontSize={20}/>
            </Button>
            </Link>
            <Button onClick = {toggleColorMode}>
                {colorMode === "light" ? <IoMoon/> : <LuSun size = "20"/>}
            </Button>
        </HStack>
    </Flex>
  </Container>
  );
};

export default NavBar;